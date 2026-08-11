// Staff password policy — single source of truth.
//
// Client-safe on purpose: this module is imported by the signup form as well as by the
// API routes, so it must stay free of node-only imports. The breach check, which needs
// node:crypto and an outbound request, lives in `lib/passwordBreach.ts` (server only).
//
// Before this existed the three entry points disagreed: self-signup and admin-created
// accounts accepted 6 characters while the reset flow demanded 8. A policy that varies
// by which door you came through is not a policy.
//
// 12, not 8, because these are not ordinary user accounts: a staff account can publish a
// photograph and a FALLECIDO status to a real person's record, live, with no review queue
// (CLAUDE.md §14). Length is also the ONLY composition rule we impose — no forced symbols
// or digits, per NIST SP 800-63B, which found such rules push people toward predictable
// patterns. The UI asks for a passphrase instead, which is easier to type on a phone in
// the field than a short scrambled string.
export const MIN_PASSWORD = 12;

export const passwordTooShort = (p: unknown): boolean =>
  typeof p !== "string" || p.length < MIN_PASSWORD;
