# Contributing to HelpMap VE

HelpMap VE is a non-profit civic platform that helps people find loved ones and locate help
during a disaster. It is open source so that it can be audited by anyone and redeployed by
anyone, in any country.

Contributions are welcome — code, translations, documentation, bug reports. Because this
application handles data about people in an emergency, a few of the rules below are stricter
than in an ordinary open-source project. Please read them before opening a pull request.

---

## 0. Code of Conduct

Participation in this project is governed by our
**[Code of Conduct](./CODE_OF_CONDUCT.md)** ([versión en español](./CODE_OF_CONDUCT.es.md)).
It applies to issues, pull requests, reviews and any other project space.

Beyond the usual expectations of respect, it carries rules written for what this project actually
holds: never publish real personal data in an issue, pull request or screenshot; never weaken a
privacy protection for convenience; treat records of deceased people with dignity. Using the
project or its data to contact, profile or investigate the people listed in it results in
immediate and permanent exclusion.

**Report unacceptable behaviour to info@helpmapvzla.net.** Reports are handled promptly, and the
privacy of whoever reports an incident is protected.

---

## 1. Licensing of contributions

**This project is licensed under the [MIT License](./LICENSE). All contributions are accepted
under that same license — inbound equals outbound.**

By submitting a pull request, patch, commit or any other contribution to this repository, you
agree that your contribution is licensed to the project and to all downstream recipients under
the MIT License, and you confirm that you have the right to grant that license.

There is no separate Contributor License Agreement to sign. This mirrors
[GitHub Terms of Service §D.6, "Contributions Under Repository License"](https://docs.github.com/en/site-policy/github-terms-of-service#6-contributions-under-repository-license):

> Whenever you make a contribution to a repository containing notice of a license, you license
> your contribution under the same terms, and you agree that you have the right to license your
> contribution under those terms.

Copyright in the project as a whole is held by the authors named in [`LICENSE`](./LICENSE).
Contributors retain copyright in their own contributions and license them as described above.

### Developer Certificate of Origin

Every commit must be signed off, certifying the Developer Certificate of Origin 1.1. Add the
sign-off automatically with:

```bash
git commit -s -m "your message"
```

which appends a line to your commit message:

```
Signed-off-by: Your Name <your.email@example.com>
```

Use your real name and a real email address. The full text you are certifying:

```
Developer Certificate of Origin
Version 1.1

Copyright (C) 2004, 2006 The Linux Foundation and its contributors.

Everyone is permitted to copy and distribute verbatim copies of this
license document, but changing it is not allowed.


Developer's Certificate of Origin 1.1

By making a contribution to this project, I certify that:

(a) The contribution was created in whole or in part by me and I
    have the right to submit it under the open source license
    indicated in the file; or

(b) The contribution is based upon previous work that, to the best
    of my knowledge, is covered under an appropriate open source
    license and I have the right under that license to submit that
    work with modifications, whether created in whole or in part
    by me, under the same open source license (unless I am
    permitted to submit under a different license), as indicated
    in the file; or

(c) The contribution was provided directly to me by some other
    person who certified (a), (b) or (c) and I have not modified
    it.

(d) I understand and agree that this project and the contribution
    are public and that a record of the contribution (including all
    personal information I submit with it, including my sign-off) is
    maintained indefinitely and may be redistributed consistent with
    this project or the open source license(s) involved.
```

See <https://developercertificate.org>.

---

## 2. Third-party code and dependencies

Provenance matters here: the project must be able to demonstrate its right to redistribute
everything it ships.

- **Do not paste code from Stack Overflow, blog posts, other repositories, or AI-generated
  suggestions whose provenance you cannot state.** If a contribution adapts existing work, say
  so in the pull request and name the source and its license.
- **New dependencies must be under a permissive OSI-approved license** — MIT, BSD, Apache-2.0,
  ISC, or equivalent. GPL/AGPL dependencies cannot be accepted, as they are incompatible with
  redistribution under MIT.
- **Any new dependency, CDN-loaded library, font, icon set or external data source must be
  added to [`THIRD-PARTY-NOTICES.md`](./THIRD-PARTY-NOTICES.md)** in the same pull request,
  with its license and an evidence link.
- **External data sources with attribution requirements** (e.g. CC-BY, ODbL) must have their
  credit rendered in the user interface wherever that data is displayed — including on shared
  pages and generated share images, which circulate on their own.

---

## 3. Privacy rules that are not negotiable

This repository is public and its database holds identified people during a disaster: names,
ages, ID numbers, photographs, locations, health status. Names plus a home address plus a photo
is a targeting vector. These rules are enforced in the database itself; do not weaken them in
application code.

- **Never commit real data.** No patient records, no volunteer contact details, no exports, no
  screenshots containing real names, ID numbers or faces — not in code, fixtures, tests,
  migrations, issues or pull-request descriptions. Use invented data.
- **Never commit secrets.** No API keys, service-role keys, SMTP passwords or webhook URLs.
  Environment variables belong in `.env.local`, which is git-ignored. The `SUPABASE_SERVICE_ROLE_KEY`
  must never be imported into client-side code.
- **Never widen what is publicly visible without team review.** The public application reads a
  privacy-filtering database view. Home neighbourhood (`procedencia`) and medical service
  (`servicio`) are admin-only and must never be rendered in the public app or returned by a
  public API.
- **Minors are protected absolutely.** A minor never has a visible ID number and never has a
  photograph displayed, anywhere — including link previews and share images. This is enforced
  by a database trigger and re-enforced in application code at every point where data enters
  the app. Do not add a code path that reintroduces them.
- **Do not add analytics, trackers or logging that could reveal who is searching for whom.**
  Search terms are among the most sensitive data this application touches.
- **Deceased status is sensitive.** It is published only for verified records, and must never
  be styled in a way that turns a map into a casualty count.

If a change you want to make appears to conflict with any of the above, open an issue and ask
before writing the code. The more restrictive option is always the correct default.

---

## 4. Reporting security or privacy issues

**Do not open a public issue for a security or privacy vulnerability.** Write to
**info@helpmapvzla.net** with the details. If the issue exposes personal data, say so in the
subject line so it is triaged first.

---

## 5. Practical guidelines

- Setup instructions, environment variables and database migrations are in the
  [README](./README.md).
- All user-facing text is in Spanish (Venezuelan), with English and Portuguese translations.
  Code and comments are in English. New strings go in all three languages.
- Mobile-first and low-bandwidth: assume a slow, intermittent 3G connection. Keep payloads
  small, lazy-load images, and do not break the offline cache.
- Run `npx tsc --noEmit` and `npm run lint` before opening a pull request.
- Keep the tone of the interface calm and respectful. People using this application are
  frightened and looking for their family.

---

## Resumen en español

- **Código de Conducta.** Participar en este proyecto implica aceptar el
  [Código de Conducta](./CODE_OF_CONDUCT.es.md), que aplica a issues, pull requests y cualquier
  otro espacio del proyecto. Incluye reglas escritas para lo que este proyecto realmente maneja:
  nunca publiques datos personales reales en un issue, un pull request o una captura de pantalla,
  y nunca debilites una protección de privacidad por comodidad. Usar el proyecto o sus datos para
  contactar o perseguir a las personas listadas implica exclusión inmediata y permanente. Para
  reportar una conducta inaceptable, escribe a **info@helpmapvzla.net**.
- **Licencia.** Todo aporte a este repositorio se licencia bajo la misma **Licencia MIT** del
  proyecto. No hay que firmar un acuerdo aparte: al enviar un pull request aceptas esos términos
  y declaras que tienes derecho a otorgar esa licencia.
- **Firma tus commits.** Usa `git commit -s`, que agrega la línea `Signed-off-by:` con tu nombre
  y correo reales. Con eso certificas el *Developer Certificate of Origin* (sección 1): que el
  código es tuyo o que tienes derecho a aportarlo.
- **Código de terceros.** No copies código cuyo origen no puedas indicar. Las dependencias nuevas
  deben tener licencia permisiva (MIT, BSD, Apache-2.0, ISC) y hay que agregarlas a
  [`THIRD-PARTY-NOTICES.md`](./THIRD-PARTY-NOTICES.md) en el mismo pull request. Las fuentes de
  datos externas con atribución obligatoria (CC-BY, ODbL) deben mostrar su crédito en la interfaz.
- **Privacidad (sección 3).** Nunca subas datos reales de personas ni credenciales al repositorio.
  Nunca amplíes lo que se muestra públicamente sin consultar al equipo: `procedencia` y `servicio`
  son solo para administración. Los menores nunca muestran cédula ni foto, en ningún lugar. No
  agregues analítica que revele quién busca a quién.
- **Vulnerabilidades.** No abras un issue público: escribe a **info@helpmapvzla.net**.

Gracias por colaborar. Esta herramienta existe para que una familia asustada encuentre a los
suyos más rápido.
