import "server-only";
import { createHash } from "node:crypto";

// Breach check for staff passwords — the other half of the policy in `lib/password.ts`,
// because length alone does not stop "contraseña123456".
//
// Supabase ships a leaked-password check, but only on paid plans, and this project runs
// on the free tier. So we do it ourselves against Have I Been Pwned's Pwned Passwords
// range API, which is free and needs no API key.
//
// PRIVACY — this is the whole reason it is safe to call an external service with
// something derived from a password. It uses k-anonymity: we SHA-1 the password locally
// and send only the FIRST FIVE hex characters of that hash. HIBP replies with every
// breached suffix sharing that prefix (hundreds of them) and we compare locally. The
// password never leaves this server, the full hash never leaves this server, and HIBP
// cannot tell which candidate was ours. We also send `Add-Padding`, so HIBP pads the
// response to a uniform size and an observer learns nothing from its length.
//
// SHA-1 here is not protecting anything — it is only the lookup key HIBP's corpus is
// indexed by. Actual password storage is Supabase Auth's (bcrypt), untouched by this.
//
// FAILS OPEN, deliberately. If HIBP is unreachable or slow we let the signup through and
// log it. This is an emergency platform: blocking a doctor from registering at 3am
// because a third-party API is down would cause more harm than the weak password it
// might have caught. The 12-character floor still applies either way.
//
// Server-only: never import this from a client component.

const HIBP_RANGE = "https://api.pwnedpasswords.com/range/";
const HIBP_TIMEOUT_MS = 2500;

export async function isPwnedPassword(password: string): Promise<boolean> {
  try {
    const sha1 = createHash("sha1").update(password, "utf8").digest("hex").toUpperCase();
    const prefix = sha1.slice(0, 5);
    const suffix = sha1.slice(5);

    const res = await fetch(HIBP_RANGE + prefix, {
      headers: { "Add-Padding": "true", "User-Agent": "HelpMapVE-password-check" },
      signal: AbortSignal.timeout(HIBP_TIMEOUT_MS),
      cache: "no-store",
    });
    if (!res.ok) {
      console.warn(`[password] HIBP returned ${res.status}; allowing signup`);
      return false;
    }

    for (const line of (await res.text()).split("\n")) {
      const [hash, countRaw] = line.trim().split(":");
      if (hash !== suffix) continue;
      // Padded entries are real-looking hashes with a count of 0 — decoys, not hits.
      return Number(countRaw ?? 0) > 0;
    }
    return false;
  } catch (e) {
    console.warn("[password] HIBP check unavailable; allowing signup", e);
    return false; // fail open — see the note above
  }
}
