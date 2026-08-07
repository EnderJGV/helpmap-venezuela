import type { Lang, Strings } from "./data";

// Notice at the point of collection. Rendered on every public form that takes
// personal data (intake, missing report, contribution, volunteer signup, contact).
//
// Deliberately plain text + a link, NOT a blocking consent checkbox: a consent gate
// in front of a frightened family reporting a missing relative is the wrong trade,
// and consent is not the lawful basis for the reunification data anyway (see the
// privacy policy §3). The point is that nobody hands us data without being told
// what happens to it and how to get it back out.
export function PrivacyNotice({ t, lang }: { t: Strings; lang: Lang }) {
  const href = `/docs/politica-privacidad${lang === "es" ? "" : `?lang=${lang}`}`;
  return (
    <div className="note note-privacy">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="10" width="16" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </svg>
      <span>
        {t.privacyNotice}{" "}
        <a className="note-link" href={href} target="_blank" rel="noopener noreferrer">
          {t.privacyLinkLabel}
        </a>
      </span>
    </div>
  );
}
