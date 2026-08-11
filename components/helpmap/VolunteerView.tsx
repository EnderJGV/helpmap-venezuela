import { useEffect, useRef, useState } from "react";
import { ICON } from "./icons";
import { VOLUNTEER, VOLUNTEER_ROLES, VOL_PROFILES } from "./constants";
import type { Lang, Strings } from "./data";
import { PrivacyNotice } from "./PrivacyNotice";
import { MIN_PASSWORD, passwordTooShort } from "@/lib/password";

// "Súmate al voluntariado" panel: recruiting info + the self-signup form (→ pending queue,
// admin approves). Owns its own form/toggle state. Email CTA delegates to the caller.
export function VolunteerView({
  t,
  lang,
  showToast,
  autoOpen = false,
  onEmailContact,
  onRegisterInitiative,
  onContributeData,
  onSeeNeeds,
  onClose,
}: {
  t: Strings;
  lang: Lang;
  showToast: (m: string) => void;
  autoOpen?: boolean; // start on the signup form (deep-link from /inicio "Quiero ayudar")
  onEmailContact: () => void;
  // The three ungated paths. The staff role is vetted because it grants live-publish
  // over people's records; helping is not gated, so the panel must offer real actions
  // to everyone else instead of turning them away.
  onRegisterInitiative: () => void;
  onContributeData: () => void;
  onSeeNeeds: () => void;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [profile, setProfile] = useState("");
  const [sources, setSources] = useState("");
  const [phone, setPhone] = useState("");
  const [age18, setAge18] = useState(false); // Terms §5: a staff account is 18+
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [open, setOpen] = useState(autoOpen); // toggles the form open in the panel
  const [hp, setHp] = useState(""); // anti-spam honeypot
  const openedAt = useRef(0);

  // When we auto-open the form (deep-link), stamp the anti-spam timer so the
  // "too fast to be human" heuristic still works as if the user had tapped in.
  useEffect(() => {
    if (autoOpen) openedAt.current = Date.now();
  }, [autoOpen]);

  const submit = async () => {
    const mail = email.trim();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) {
      showToast(t.volSignupReq);
      return;
    }
    if (passwordTooShort(pass)) {
      showToast(t.volPassShort.replace("{n}", String(MIN_PASSWORD)));
      return;
    }
    // A volunteer account grants live-publish over other people's records, so it is 18+
    // (Terms §5). Re-checked server-side — this one is UX only.
    if (!age18) {
      showToast(t.volAge18Req);
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/volunteers/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: name.trim(),
          email: mail,
          password: pass,
          perfil: profile || null,
          fuentes: sources.trim() || null,
          telefono: phone.trim() || null,
          mayor_edad: age18,
          hp,
          elapsed: openedAt.current ? Date.now() - openedAt.current : undefined,
        }),
      });
      const j = await res.json().catch(() => ({}));
      if (res.ok) {
        setDone(true);
        setName("");
        setEmail("");
        setPass("");
        setProfile("");
        setSources("");
        setPhone("");
        setAge18(false);
      } else if (j.error === "email_taken") {
        showToast(t.volEmailTaken);
      } else if (j.error === "age_required") {
        showToast(t.volAge18Req);
      } else if (j.error === "pwned_password") {
        showToast(t.volPassPwned);
      } else if (j.error === "weak_password") {
        showToast(t.volPassShort.replace("{n}", String(MIN_PASSWORD)));
      } else {
        showToast(t.saveError);
      }
    } catch {
      showToast(t.saveError);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="overlay">
      <div className="ovhead">
        <button className="oicon" onClick={onClose}>
          {ICON.back}
        </button>
        <span className="ohtitle">{t.volunteerTitle}</span>
      </div>
      <div className="ovbody">
        {/* Hero. The old intro promised "two ways to join" without naming them, which
            left the reader to infer the structure from the rest of the screen. It now
            names both paths in one sentence, under a headline with actual weight. */}
        {!open && !done && (
          <div className="vol-hero">
            <h2 className="vol-hero-h">{t.volHeroH}</h2>
            <p className="vol-hero-p">{t.volunteerSub}</p>
          </div>
        )}
        {(open || done) && <p className="donate-sub">{t.volunteerSub}</p>}

        {/* Path 1 — open to anyone. Rendered FIRST and only when the signup form is
            closed: most people arriving here are not clinical staff, and the old panel
            sent them straight into a vetted-professionals pitch. */}
        {!open && !done && (
          <section className="vol-other">
            <div className="vol-sec">
              <span className="vol-sec-n" aria-hidden="true">1</span>
              <div className="vol-sec-tx">
                <h3 className="vol-sec-h">
                  {t.volOtherTitle}
                  <span className="vol-pill vol-pill-open">{t.volPillOpen}</span>
                </h3>
                <p className="vol-other-s">{t.volOtherSub}</p>
              </div>
            </div>
            <button className="vol-way" onClick={onRegisterInitiative}>
              <span className="vol-way-ic vol-way-ini" aria-hidden="true">{ICON.heart}</span>
              <span className="vol-way-tx">
                <span className="vol-way-h">{t.volOtherIniTitle}</span>
                <span className="vol-way-d">{t.volOtherIniDesc}</span>
              </span>
            </button>
            <button className="vol-way" onClick={onContributeData}>
              <span className="vol-way-ic vol-way-data" aria-hidden="true">{ICON.users}</span>
              <span className="vol-way-tx">
                <span className="vol-way-h">{t.volOtherDataTitle}</span>
                <span className="vol-way-d">{t.volOtherDataDesc}</span>
              </span>
            </button>
            <button className="vol-way" onClick={onSeeNeeds}>
              <span className="vol-way-ic vol-way-needs" aria-hidden="true">{ICON.box}</span>
              <span className="vol-way-tx">
                <span className="vol-way-h">{t.volOtherNeedsTitle}</span>
                <span className="vol-way-d">{t.volOtherNeedsDesc}</span>
              </span>
            </button>
          </section>
        )}

        {/* Path 2 — the vetted staff role. Gated on purpose: it grants live-publish
            over people's records (CLAUDE.md §14). The pill says so up front, so nobody
            fills the form expecting instant access. */}
        {!open && !done && (
          <div className="vol-sec vol-sec-gated">
            <span className="vol-sec-n" aria-hidden="true">2</span>
            <div className="vol-sec-tx">
              <h3 className="vol-sec-h">
                {t.volGatedTitle}
                <span className="vol-pill vol-pill-gated">{t.volPillGated}</span>
              </h3>
            </div>
          </div>
        )}
        <div className="vol-roles">
          {VOLUNTEER_ROLES.map((r) => (
            <div className="vol-role" key={r.es}>
              <span className="vol-check">{ICON.check}</span>
              <span>{r[lang]}</span>
            </div>
          ))}
        </div>

        {done ? (
          <div className="contact-ack">
            <div className="contact-ack-ico">{ICON.check}</div>
            <h3 className="contact-ack-title">{t.volSignupDoneTitle}</h3>
            <p className="contact-ack-body">{t.volSignupDoneBody}</p>
            <button className="btng" onClick={() => { setDone(false); setOpen(false); }}>
              {t.contribAckClose}
            </button>
          </div>
        ) : open ? (
          <div className="form">
            <p className="donate-sub">{t.volSignupSub}</p>
            {/* Honeypot: hidden from humans; bots that fill every field get dropped. */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={hp}
              onChange={(e) => setHp(e.target.value)}
              style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
            />
            <div className="fld">
              <span className="flabel">{t.f_volName}</span>
              <input className="finput" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.f_volName} />
            </div>
            <div className="fld">
              <span className="flabel">{t.email}</span>
              <input className="finput" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tu@correo.com" />
            </div>
            <div className="fld">
              <span className="flabel">{t.volSignupPass}</span>
              <input className="finput" type="password" autoComplete="new-password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="••••••" />
              <span className="fhint">{t.volSignupPassHint.replace("{n}", String(MIN_PASSWORD))}</span>
            </div>
            <div className="fld">
              <span className="flabel">{t.f_volProfile}</span>
              <select className="fselect" value={profile} onChange={(e) => setProfile(e.target.value)}>
                <option value="">{t.f_volProfilePh}</option>
                {VOL_PROFILES.map((pf) => (
                  <option key={pf.value} value={pf.value}>
                    {pf[lang]}
                  </option>
                ))}
              </select>
            </div>
            <div className="fld">
              <span className="flabel">{t.f_volSources}</span>
              <textarea className="finput" rows={3} value={sources} onChange={(e) => setSources(e.target.value)} placeholder={t.f_volSourcesPh} />
            </div>
            <div className="fld">
              <span className="flabel">{t.f_volPhone}</span>
              <input className="finput" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+58…" />
            </div>
            <label className="fcheck">
              <input type="checkbox" checked={age18} onChange={(e) => setAge18(e.target.checked)} />
              <span className="fcheck-tx">
                <span className="fcheck-l">{t.volAge18}</span>
                <span className="fhint">{t.volAge18Hint}</span>
              </span>
            </label>
            <div className="note">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 11v5M12 8h.01" />
              </svg>
              {t.volSignupNote}
            </div>
            <PrivacyNotice t={t} lang={lang} />
            <div className="ebtns">
              <button className="btng" onClick={() => setOpen(false)}>
                {t.cancel}
              </button>
              <button className="btnp" onClick={submit} disabled={busy}>
                {busy ? t.volSignupSending : t.volSignupSend}
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="vol-ask">{t.volunteerAsk}</p>
            <button className="btnp" onClick={() => { setHp(""); openedAt.current = Date.now(); setOpen(true); }} style={{ width: "100%" }}>
              {ICON.check}
              {t.volSignupCta}
            </button>
            <div className="dactions" style={{ marginTop: 10 }}>
              {VOLUNTEER.whatsapp && (
                <a
                  className="btng"
                  href={`https://wa.me/${VOLUNTEER.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(t.volunteerWaMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ICON.wa}
                  {t.volunteerWa}
                </a>
              )}
              <button className="btng" onClick={onEmailContact}>
                {ICON.mail}
                {t.volunteerEmail}
              </button>
            </div>
          </>
        )}
        <p className="donate-note">{t.volunteerNote}</p>
      </div>
    </div>
  );
}
