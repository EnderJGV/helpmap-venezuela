# Security Policy

HelpMap VE publishes records about identified people during a disaster — including minors,
hospitalised people, and people who have died. A vulnerability here does not leak an email list;
it can expose someone's location and health status to whoever wants to find them. We take
reports seriously and we would rather hear about a problem awkwardly than not at all.

Thank you for looking.

---

## Reporting a vulnerability

**Email: info@helpmapvzla.net** — please put `[SECURITY]` in the subject line.

**Do not open a public GitHub issue for a security problem.** A public report on a live system
holding personal data hands the exploit to everyone before we can close it. If you need an
encrypted channel, say so in a first message with no details and we will arrange one.

Please include:

- What you found, and the impact — what data or capability does it expose, and to whom?
- The steps to reproduce it. A description or a screenshot with real personal data redacted is
  enough; see "Do not collect real data" below.
- Anything you already know about a fix. Optional, and never expected.

**What to expect from us:**

| | |
|---|---|
| Acknowledgement | within 72 hours |
| Initial assessment | within 7 days |
| Fix for a high-severity issue | as fast as we can — this is a live emergency service, and we have shipped same-day |
| Credit | offered by name or handle in the release notes if you want it; anonymous if you prefer |

We are a small team of volunteers, unpaid, in a country with unreliable connectivity. If you have
not heard back in 72 hours, please send a reminder rather than assuming we are ignoring you.

---

## What we consider most serious

These are, in order, the failures that would cause real harm. If you find one of these, it is
worth waking us up about:

1. **Any exposure of a minor's photograph or national ID number.** Minors must never carry
   either, anywhere, under any circumstance.
2. **Any exposure of `procedencia` (home neighbourhood of origin) or `servicio` (medical ward).**
   These are collected for coordination and are admin-only. Home origin plus a name plus a
   photograph is a targeting vector — this is the single reason those fields exist nowhere in
   the public surface.
3. **Anonymous or unauthenticated read access to the base `patients` or `rescatados` tables**,
   or to anything other than the privacy-filtered public views. Row-level security is the
   enforcement boundary; a bypass defeats every other control.
4. **Reading or listing unreviewed contribution photographs**, which live in a private bucket
   precisely because they are uncorroborated until a human approves them.
5. **Privilege escalation** — an anonymous user gaining staff capability, or a volunteer gaining
   admin capability (notably delete, which cascades).
6. **Any unauthenticated write path to published data.** The public may only submit for review;
   nothing the public sends is published without human verification.
7. **Exposure of the service-role key, SMTP credentials, or any secret in the client bundle.**
8. Conventional web vulnerabilities with real impact: stored or reflected XSS, CSRF on a
   state-changing route, SQL injection, SSRF, authentication bypass, session fixation.

Also welcome, at lower severity: rate-limit bypass on a public write endpoint, an abuse vector
that could turn our domain into a spam or phishing relay, and any way to enumerate people in
bulk (individual records are shareable by design; a crawlable list of named victims is not).

## What is out of scope

- **The public data being public.** Names, ages, locations and verification status on the map are
  published intentionally — that is the product. If you believe a *specific* record should not be
  public, that is a takedown request, not a vulnerability: see the privacy policy at
  https://www.helpmapvzla.net/docs/politica-privacidad
- Missing hardening headers, cookie flags or TLS configuration with no demonstrated impact.
- Volumetric denial of service, load testing, or brute-force traffic. **Please do not run these
  against production** — families use this service to find relatives, and knocking it offline
  causes exactly the harm we exist to prevent.
- Social engineering of our volunteers, or physical access.
- Reports generated solely by an automated scanner, with no verified impact.
- Vulnerabilities in third-party services (Supabase, Vercel, OpenStreetMap) — please report those
  to the vendor, though we would appreciate a heads-up if it affects us.

## Testing rules — please read, this one matters

**Do not collect, download, retain or share real personal data.** If you find a way to read
records you should not be able to read, the proof we need is *that it is possible* — the endpoint,
the method, and a row count. We do not need, and ask you not to send, an export of real people's
records. Delete anything you incidentally retrieved.

Beyond that:

- Do not modify, delete or corrupt real records. Do not submit spam through the public forms.
- Do not contact, or attempt to contact, any person listed in the data.
- Stop as soon as you have confirmed a vulnerability exists. Do not pivot deeper to see how far
  it goes.
- Prefer a local deployment for anything intrusive. The repository is MIT-licensed and the setup
  is documented in `README.md`, so you can stand up your own instance with fabricated data.

## Safe harbour

If you follow this policy in good faith, we will not pursue or support legal action against you,
and we will treat your report as an authorised contribution to protecting the people in this
database. If a third party brings action against you for research conducted within this policy,
we will say so publicly.

Good faith means: within scope, no data exfiltration, no harm to availability, and reported to us
privately before disclosure.

## Coordinated disclosure

We will work with you on timing. Our default is to fix first, then publish what happened. If you
intend to write the finding up, please give us a reasonable window — 90 days is more than enough,
and for anything in the "most serious" list above we will normally be much faster than that.

## Supported versions

HelpMap VE is a continuously deployed service, not a versioned product. Only the current
production deployment at **https://www.helpmapvzla.net** and the current `master` branch are
supported. There are no backports to older commits.

## Our own security posture

For context on what is already in place — row-level security as the enforcement boundary,
privacy-filtered database views, defence-in-depth minor protection, per-IP rate limiting, input
sanitisation, private storage for unreviewed photographs, and an append-only audit log — see the
privacy policy at https://www.helpmapvzla.net/docs/politica-privacidad.

Parts of this are auditable in the repository today (`protectMinor()` in
`components/helpmap/data.ts`, `lib/rateLimit.ts`, `lib/sanitize.ts`, the API routes under
`app/api/`, and the table schema in `db.sql`). The database-layer definitions — the public views,
the minor-protection trigger and the row-level security policies — are not yet published here;
we will send them to a researcher who asks.
