import type { Metadata } from "next";
import Link from "next/link";
import { fetchCoverage } from "./coverage";

// QR landing gate. People arrive here from the printed QR (helpmapvzla.net/inicio).
//
// The page states the proposition in both directions — "¿Necesitas ayuda? Usa HelpMap.
// ¿Quieres ayudar? Usa HelpMap." — and then shows where the project actually IS today:
// live counts of acopios, comedores and refugios already mapped, plus the open campaign
// to register civic initiatives.
//
// Server component: the only client JS is whatever the app itself loads after a tap.
// ISR (see `revalidate`) keeps the counts fresh without a DB hit per visitor.

export const revalidate = 1800; // 30 min — the registry changes daily, not per-minute

export const metadata: Metadata = {
  title: "HelpMap Venezuela · ¿Necesitas ayuda? ¿Quieres ayudar?",
  description:
    "El lugar donde quien necesita ayuda y quien quiere ayudar se encuentran. Centros de acopio, comedores, refugios e iniciativas civiles en toda Venezuela.",
  alternates: { canonical: "/inicio" },
};

export default async function InicioPage() {
  const cov = await fetchCoverage();

  // Only surface a figure we actually have. A "0" on a landing page reads as failure,
  // and civic initiatives start at zero by definition — that is the campaign, not a
  // statistic, so it is deliberately absent from this strip and framed as the ask below.
  const stats = [
    { n: cov?.donation_centre, label: "centros de acopio" },
    { n: cov?.comedor, label: "comedores" },
    { n: cov?.shelter, label: "refugios" },
    { n: cov?.hospital, label: "hospitales" },
  ].filter((s): s is { n: number; label: string } => typeof s.n === "number" && s.n > 0);

  return (
    <main style={S.wrap}>
      <div style={S.card}>
        <header style={S.head}>
          <span style={S.logo}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/ico.png" alt="HelpMap Venezuela" style={S.logoImg} />
          </span>
          <div style={S.brand}>helpmapvzla.net</div>
          <h1 style={S.h1}>
            ¿Necesitas ayuda?
            <br />
            ¿Quieres <span style={S.accent}>ayudar</span>?
          </h1>
          <p style={S.sub}>
            HelpMap es el lugar donde tanto quien necesita ayuda como quien quiere ayudar puede
            participar y encontrar una mano amiga.
          </p>
        </header>

        <nav style={S.opts}>
          {/* Priority path: a family searching for someone, or anyone looking for a help point. */}
          <Link href="/" style={{ ...S.opt, ...S.optSearch }}>
            <span style={S.optIco} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="26" height="26">
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </span>
            <span style={S.optText}>
              <span style={S.optTitle}>Necesito ayuda</span>
              <span style={S.optDesc}>
                Busca a un familiar y encuentra refugios, comedores y centros de acopio cerca
              </span>
            </span>
            <span style={S.optArrow} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </Link>

          {/* Help path: ?ayuda=1 opens the volunteer registration form inside the app. */}
          <Link href="/?ayuda=1" style={{ ...S.opt, ...S.optHelp }}>
            <span style={{ ...S.optIco, ...S.optIcoHelp }} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor" width="26" height="26">
                <path d="M12 21s-7.5-4.6-10-9.3C.5 8.4 2 5 5.3 5c2 0 3.4 1.2 4.2 2.4C10.3 6.2 11.7 5 13.7 5 17 5 18.5 8.4 17 11.7 14.5 16.4 12 21 12 21z" />
              </svg>
            </span>
            <span style={S.optText}>
              <span style={S.optTitle}>Quiero ayudar</span>
              <span style={S.optDesc}>
                Registra tu iniciativa, aporta datos, lleva lo que hace falta o súmate al equipo
              </span>
            </span>
            <span style={S.optArrow} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </Link>
        </nav>

        {/* Where the project actually is today. Live from the DB — see coverage.ts. */}
        {stats.length > 0 && (
          <section style={S.cov} aria-label="Cobertura actual">
            <div style={S.covTitle}>Hoy en el mapa</div>
            <ul style={S.covList}>
              {stats.map((s) => (
                <li key={s.label} style={S.covItem}>
                  <b style={S.covN}>{s.n.toLocaleString("es-VE")}</b>
                  <span style={S.covLabel}>{s.label}</span>
                </li>
              ))}
            </ul>
            <p style={S.covNote}>
              Con lo que cada punto recibe, lo que necesita ahora y si sigue abierto.
            </p>
          </section>
        )}

        {/* The open campaign: register civic initiatives. This is the ask, not a stat —
            there are none on the map yet, and that is precisely why it is here. */}
        <section style={S.camp} aria-labelledby="camp-t">
          <span style={S.campTag}>Campaña abierta</span>
          <h2 id="camp-t" style={S.campH}>
            ¿Tu iniciativa está ayudando? Ponla en el mapa
          </h2>
          <p style={S.campP}>
            Queremos registrar las iniciativas civiles que hoy están ayudando a la gente afectada
            por el terremoto, por los desastres naturales y por la situación del país: brigadas, comedores, puntos de agua, apoyo psicológico, rescate animal, reconstrucción.
          </p>
          <p style={S.campP}>
            Llevar una mano solidaria a cada hogar, <b style={S.campB}>sin distinción política,
            social ni racial</b>.
          </p>
          <Link href="/?iniciativa=1" style={S.campBtn}>
            Registrar mi iniciativa
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="17" height="17" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
          <p style={S.campFine}>
            Es gratis y siempre lo será. Verificamos cada punto antes de publicarlo.
          </p>
        </section>

        <footer style={S.foot}>
          <span style={S.footText}>Un esfuerzo ciudadano · tropicalsadness × imagenesnacionales</span>
          {/* Legal notices must be reachable from the product, not only from /docs. */}
          <span style={S.footLinks}>
            <Link href="/docs/politica-privacidad" style={S.footLink}>
              Privacidad
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/docs/terminos" style={S.footLink}>
              Términos de uso
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/docs" style={S.footLink}>
              Documentación
            </Link>
          </span>
        </footer>
      </div>
    </main>
  );
}

const S: Record<string, React.CSSProperties> = {
  wrap: {
    minHeight: "100dvh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    background: "radial-gradient(120% 90% at 50% 0%, #232a3a 0%, #171b24 55%, #12151c 100%)",
    fontFamily: "var(--font-geist-sans),'Helvetica Neue',Helvetica,Arial,sans-serif",
  },
  card: { width: "100%", maxWidth: 440, paddingTop: 24, paddingBottom: 24 },
  head: { textAlign: "center", marginBottom: 26 },
  logo: {
    display: "inline-flex",
    width: 76,
    height: 76,
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 16,
    boxShadow: "0 12px 34px rgba(0,0,0,.4)",
    outline: "1px solid rgba(255,255,255,.08)",
    outlineOffset: -1,
  },
  logoImg: { width: "100%", height: "100%", objectFit: "cover", display: "block" },
  brand: {
    fontSize: 12.5,
    fontWeight: 600,
    letterSpacing: ".4px",
    color: "#8b93a7",
    marginBottom: 16,
  },
  h1: {
    fontSize: 30,
    lineHeight: 1.15,
    fontWeight: 800,
    letterSpacing: "-.5px",
    color: "#fff",
    margin: "0 0 12px",
  },
  accent: { color: "#ffce33" },
  sub: { fontSize: 14.5, lineHeight: 1.5, color: "#b7bED0", margin: 0 },
  opts: { display: "flex", flexDirection: "column", gap: 14 },
  opt: {
    display: "flex",
    alignItems: "center",
    gap: 15,
    padding: "18px 18px",
    borderRadius: 18,
    textDecoration: "none",
    transition: "transform .12s ease",
    boxShadow: "0 10px 30px rgba(0,0,0,.28)",
  },
  optSearch: { background: "#ffffff", color: "#16191f", border: "1px solid #ffffff" },
  optHelp: {
    background: "rgba(255,255,255,.04)",
    color: "#fff",
    border: "1px solid rgba(255,206,51,.55)",
  },
  optIco: {
    flex: "0 0 auto",
    width: 48,
    height: 48,
    borderRadius: 14,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#eef1f6",
    color: "#16191f",
  },
  optIcoHelp: { background: "rgba(255,206,51,.16)", color: "#ffce33" },
  optText: { display: "flex", flexDirection: "column", gap: 3, minWidth: 0, flex: "1 1 auto" },
  optTitle: { fontSize: 17, fontWeight: 700, letterSpacing: "-.2px" },
  optDesc: { fontSize: 12.5, lineHeight: 1.35, opacity: 0.72 },
  optArrow: { flex: "0 0 auto", opacity: 0.55 },

  // ---- Coverage strip -------------------------------------------------------
  cov: { marginTop: 24, textAlign: "center" },
  covTitle: {
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: ".8px",
    textTransform: "uppercase",
    color: "#7b8398",
    marginBottom: 12,
  },
  covList: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 10,
  },
  covItem: {
    display: "flex",
    flexDirection: "column",
    gap: 1,
    padding: "11px 8px",
    borderRadius: 13,
    background: "rgba(255,255,255,.045)",
    border: "1px solid rgba(255,255,255,.07)",
  },
  covN: { fontSize: 20, fontWeight: 800, color: "#fff", letterSpacing: "-.4px", lineHeight: 1.1 },
  covLabel: { fontSize: 11.5, color: "#98a0b3", lineHeight: 1.3 },
  covNote: { fontSize: 11.5, lineHeight: 1.45, color: "#6f7789", margin: "12px 0 0" },

  // ---- Campaign block -------------------------------------------------------
  camp: {
    marginTop: 24,
    padding: "18px 18px 20px",
    borderRadius: 18,
    background: "rgba(255,206,51,.055)",
    border: "1px solid rgba(255,206,51,.28)",
  },
  campTag: {
    display: "inline-block",
    fontSize: 10,
    fontWeight: 800,
    letterSpacing: ".7px",
    textTransform: "uppercase",
    color: "#ffce33",
    background: "rgba(255,206,51,.14)",
    padding: "4px 9px",
    borderRadius: 999,
    marginBottom: 11,
  },
  campH: {
    fontSize: 18,
    lineHeight: 1.25,
    fontWeight: 800,
    letterSpacing: "-.3px",
    color: "#fff",
    margin: "0 0 9px",
  },
  campP: { fontSize: 13, lineHeight: 1.5, color: "#b7bED0", margin: "0 0 9px" },
  campB: { color: "#e7ebf4", fontWeight: 700 },
  campBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    marginTop: 4,
    padding: "12px 17px",
    borderRadius: 13,
    background: "#ffce33",
    color: "#16191f",
    fontSize: 14.5,
    fontWeight: 700,
    letterSpacing: "-.1px",
    textDecoration: "none",
  },
  campFine: { fontSize: 11, lineHeight: 1.45, color: "#7b8398", margin: "11px 0 0" },

  foot: {
    marginTop: 28,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 10,
  },
  footText: { fontSize: 11.5, color: "#7b8398", textAlign: "center", letterSpacing: ".2px" },
  footLinks: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    fontSize: 11.5,
    color: "#5f6779",
  },
  footLink: { color: "#8b93a7", textDecoration: "none", borderBottom: "1px solid rgba(139,147,167,.35)" },
};
