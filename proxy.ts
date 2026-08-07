import { NextResponse, type NextRequest } from "next/server";

// First-visit gate: someone opening helpmapvzla.net for the first time lands on
// /inicio, which asks the one question that routes them ("¿necesitas ayuda o quieres
// ayudar?"), and continues into the map from there.
//
// It runs ONCE per browser, on purpose. The primary user is a frightened family
// searching for a relative; making them clear a landing page on every reload — mid
// search, on bad 3G — would cost them time exactly when they have none. After the
// first pass we drop a cookie and the root serves the map directly, forever.
//
// The matcher is "/" only, so shared record links (/p/<id>, /c/<id>) — the whole
// distribution model of this project — are never intercepted. Nor are /docs or /api.
//
// File convention: `proxy.ts`, not `middleware.ts` — the latter is deprecated in
// Next 16 and warns at build time.

const SEEN_COOKIE = "hm_inicio";
const SIX_MONTHS = 60 * 60 * 24 * 180;

export function proxy(req: NextRequest) {
  // Deep links that originate ON /inicio ("Quiero ayudar", "Registrar mi iniciativa")
  // point back at "/". Without this they would bounce straight to /inicio again.
  const q = req.nextUrl.searchParams;
  if (q.has("ayuda") || q.has("iniciativa")) return NextResponse.next();

  // Already oriented → straight to the map.
  if (req.cookies.has(SEEN_COOKIE)) return NextResponse.next();

  // A router prefetch must not burn the one-time gate before the user clicks.
  if (req.headers.get("next-router-prefetch") || req.headers.get("purpose") === "prefetch") {
    return NextResponse.next();
  }

  const url = req.nextUrl.clone();
  url.pathname = "/inicio";
  // 307, not 308: "/" is still the app's real home, and we don't want crawlers or
  // browsers caching this as a permanent move.
  const res = NextResponse.redirect(url, 307);
  res.cookies.set(SEEN_COOKIE, "1", {
    path: "/",
    maxAge: SIX_MONTHS,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  return res;
}

export const config = { matcher: "/" };
