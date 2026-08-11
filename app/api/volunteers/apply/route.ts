import { NextResponse } from "next/server";
import { createAdminClient } from "@/utils/supabase/admin";
import { clientIp, rateLimit } from "@/lib/rateLimit";
import { cleanName, cleanText } from "@/lib/sanitize";
import { passwordTooShort } from "@/lib/password";
import { isPwnedPassword } from "@/lib/passwordBreach";
import { sendVolunteerApplicationEmail } from "@/lib/email";

// Public volunteer self-signup. The applicant chooses their OWN password here; we create a
// pre-confirmed auth user with NO role (so the account exists but has zero access — is_staff()
// is false until an admin grants the role) and store an application row for admin review.
// Access is then granted by an admin Approve (insert the role) — no email needed, the person
// already knows their password (CLAUDE.md §9/§14).
//
// SECURITY: this uses the service_role (server-only) on a PUBLIC route — a deliberate, narrow
// extension of the §12 service_role exception. It is heavily constrained: rate-limited per IP,
// validates input, and the accounts it creates have ZERO privileges until an admin approves.
// It writes the request row with the REAL user_id it just created, so the approval can never be
// pointed at someone else's account.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RATE_LIMIT = 3; // signups per minute per IP
const RATE_WINDOW_MS = 60_000;
const HOURLY_LIMIT = 6; // signups per hour per IP — this route creates auth accounts
const HOURLY_WINDOW_MS = 3_600_000;
const MIN_DWELL_MS = 3_000; // a human takes seconds to fill the form; faster = a script

const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

export async function POST(request: Request) {
  const ip = clientIp(request);
  const rl = rateLimit(`vol-apply:${ip}`, RATE_LIMIT, RATE_WINDOW_MS);
  const rlHr = rateLimit(`vol-apply-hr:${ip}`, HOURLY_LIMIT, HOURLY_WINDOW_MS);
  if (!rl.ok || !rlHr.ok) {
    const worst = !rl.ok ? rl : rlHr;
    return NextResponse.json({ error: "rate_limited" }, { status: 429, headers: { "Retry-After": String(worst.retryAfter) } });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "bad_json" }, { status: 400 });
  }

  // Anti-bot: honeypot must be empty; the form must have been open a moment. Either
  // trip → pretend success (200) so the bot doesn't adapt, but create NOTHING. This
  // matters most here: without it a script can mint zero-access auth users at 3/min.
  if (typeof body.hp === "string" && body.hp.trim() !== "") {
    console.warn(`[volunteers/apply] honeypot triggered (ip=${ip}) — dropped`);
    return NextResponse.json({ ok: true });
  }
  if (typeof body.elapsed === "number" && body.elapsed >= 0 && body.elapsed < MIN_DWELL_MS) {
    console.warn(`[volunteers/apply] too-fast submit (${body.elapsed}ms, ip=${ip}) — dropped`);
    return NextResponse.json({ ok: true });
  }

  const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const email = str(body.email, 200).toLowerCase();
  const password = typeof body.password === "string" ? body.password : "";
  // Sanitize what we STORE + later echo in the admin panel / audit feed. `nombre` is a
  // real name (cleanName strips URLs/markup/digits so it can't carry a scam link, cf. the
  // "<script>…" junk seen in the feed); perfil/fuentes/telefono are free text (cleanText
  // strips angle brackets so no "<script>" is ever stored — sources/URLs in fuentes stay).
  const nombre = cleanName(str(body.nombre, 120));
  const perfil = cleanText(body.perfil, 60);
  const fuentes = cleanText(body.fuentes, 1000);
  const telefono = cleanText(body.telefono, 40);

  if (!isEmail(email)) return NextResponse.json({ error: "invalid_email" }, { status: 422 });
  if (!nombre) return NextResponse.json({ error: "missing_name" }, { status: 422 });
  // Terms §5: a volunteer account grants live-publish over other people's records, so it is
  // 18+. Checked here as well as in the form because the checkbox is trivially bypassed. The
  // declaration is required, not stored — adding a column would need a migration, and the
  // approval step is a human who knows the applicant's role either way.
  if (body.mayor_edad !== true) return NextResponse.json({ error: "age_required" }, { status: 422 });
  // Authoritative check: the client-side one is UX only and is trivially bypassed.
  if (passwordTooShort(password)) return NextResponse.json({ error: "weak_password" }, { status: 422 });
  // A long password that already appears in a public breach corpus is still a bad
  // password. Checked server-side only, k-anonymously, and fails open (lib/passwordBreach).
  if (await isPwnedPassword(password)) {
    return NextResponse.json({ error: "pwned_password" }, { status: 422 });
  }

  const admin = createAdminClient();

  // Create the auth user, pre-confirmed (so they can sign in immediately once approved),
  // with NO role → zero access until an admin grants it.
  const { data: created, error: createErr } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });
  if (createErr || !created.user) {
    // Most common case: the email is already registered.
    const dup = /already|registered|exists/i.test(createErr?.message || "");
    return NextResponse.json({ error: dup ? "email_taken" : "create_failed" }, { status: dup ? 409 : 400 });
  }

  // Store the application for admin review, linked to the real user_id. If this fails,
  // roll back the auth user so we never leave an orphan account with no application.
  const { error: insErr } = await admin.from("volunteer_requests").insert({
    user_id: created.user.id,
    email,
    nombre,
    perfil: perfil || null,
    fuentes: fuentes || null,
    telefono: telefono || null,
  });
  if (insErr) {
    // Surface the real cause: missing table / missing user_id column → run db/volunteer_requests.sql.
    console.error("[volunteers/apply] insert failed:", insErr.message, insErr.details ?? "");
    await admin.auth.admin.deleteUser(created.user.id);
    return NextResponse.json({ error: "insert_failed", detail: insErr.message }, { status: 502 });
  }

  // Notify the team by mail. The dashboard badge alone isn't enough — nobody watches the
  // panel all day, so an application could sit unseen for hours. Best-effort: the request
  // is already safely queued, so a mail failure must NEVER fail the signup. Awaited (not
  // fire-and-forget) because on serverless the function is frozen once we respond.
  let emailed = false;
  try {
    emailed = await sendVolunteerApplicationEmail({ nombre, email, perfil, fuentes, telefono });
    if (!emailed) console.warn("[volunteers/apply] team notification not sent (SMTP unconfigured or failed)");
  } catch (e) {
    console.error("[volunteers/apply] team notification error:", e);
  }

  return NextResponse.json({ ok: true, emailed });
}
