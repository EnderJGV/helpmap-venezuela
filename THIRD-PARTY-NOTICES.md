# Third-Party Notices

HelpMap VE is distributed under the MIT License (see [`LICENSE`](./LICENSE)).
Copyright (c) 2026 Jorge Luis Márquez Monsalve and Fernando Virgilio Marquina Benítez.

This file inventories every third-party component the project depends on or displays,
with its license and the evidence for our right to use and redistribute it. It exists so
that anyone — auditor, funder, reviewer, or a team redeploying HelpMap in another country —
can verify the provenance of everything in and around this repository.

Last verified: **2026-08-06**.

---

## 1. Third-party code inside this repository

**None.** No third-party source code, vendored library, icon set, or dataset is copied into
this repository. Every dependency is resolved at build time from the npm registry or loaded
at runtime from a public CDN, and is listed below.

One third-party **text** is included, and it is not code:

| File | Source | License | Notes |
|---|---|---|---|
| `CODE_OF_CONDUCT.md` | [Contributor Covenant](https://www.contributor-covenant.org) v2.1 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Adapted. Attribution is carried in the document itself, as the license requires. The section "Our Responsibilities in a Disaster Context" and the closing paragraph of the Permanent Ban guideline are original additions by this project. |

With that exception, the only copyrightable material committed here is original work by the
project authors and contributors, licensed under the MIT License.

---

## 2. Data and datasets in this repository

**No dataset is included or distributed with this repository.**

The repository contains database *schema* definitions only — `db.sql` and `db/volunteers.sql`
contain table, view, policy, and trigger definitions and **zero `INSERT` statements**. They
carry no records.

The operational database (hospital admissions, shelter occupants, rescued persons, volunteer
accounts, contributions and missing-person reports) contains **personal data about people
affected by a disaster**. It is not owned by the project, is not licensed as an open dataset,
and is never published, sold, or transferred in bulk. It is processed under the project's
privacy policy, behind a privacy-filtering database view that strips sensitive fields, with
mandatory additional protections for minors. See the privacy documentation at
<https://www.helpmapvzla.net/docs/privacidad>.

---

## 3. npm dependencies (resolved at build time)

### Direct dependencies

| Package | Version | License |
| --- | --- | --- |
| `next` | 16.2.9 | MIT |
| `react` | 19.2.4 | MIT |
| `react-dom` | 19.2.4 | MIT |
| `@supabase/supabase-js` | 2.108.2 | MIT |
| `@supabase/ssr` | 0.12.0 | MIT |
| `nodemailer` | 9.0.1 | MIT-0 |
| `@types/nodemailer` | — | MIT |
| `@vercel/analytics` | 2.0.1 | MIT |

### Direct development dependencies

| Package | Version | License |
| --- | --- | --- |
| `typescript` | 5.9.3 | Apache-2.0 |
| `tailwindcss` | 4.3.1 | MIT |
| `@tailwindcss/postcss` | 4.3.1 | MIT |
| `eslint` | 9.39.4 | MIT |
| `eslint-config-next` | 16.2.9 | MIT |
| `@types/node`, `@types/react`, `@types/react-dom` | — | MIT (DefinitelyTyped) |

### Full dependency tree

Across all **351** packages installed by `npm install` (direct and transitive):

| License | Packages |
| --- | --- |
| MIT | 301 |
| Apache-2.0 | 19 |
| ISC | 13 |
| BSD-2-Clause | 7 |
| MPL-2.0 | 3 |
| BSD-3-Clause | 2 |
| Apache-2.0 AND LGPL-3.0-or-later | 1 |
| Python-2.0 | 1 |
| CC-BY-4.0 | 1 |
| CC0-1.0 | 1 |
| MIT-0 | 1 |
| 0BSD | 1 |

Every package declares a license; there are no unlicensed, proprietary, or
strong-copyleft (GPL/AGPL) dependencies.

**Non-MIT packages worth naming explicitly**, for transparency:

- `axe-core` — MPL-2.0 (accessibility linting, development only)
- `lightningcss`, `lightningcss-win32-x64-msvc` — MPL-2.0 (CSS toolchain used by Tailwind)
- `caniuse-lite` — CC-BY-4.0 (browser-support data used by the build's target resolution)
- `@img/sharp-win32-x64` — Apache-2.0 AND LGPL-3.0-or-later (prebuilt image-processing binary
  pulled in by Next.js image optimization; the LGPL portion is libvips). Installed unmodified
  from npm as a prebuilt binary and dynamically linked; it is neither modified nor redistributed
  by this repository, so the LGPL's source-availability obligations rest with the upstream
  publisher and are satisfied by its public repository.
- `argparse` — Python-2.0 · `language-subtag-registry` — CC0-1.0 · `damerau-levenshtein`,
  `eslint-scope`, `espree`, `esrecurse`, `estraverse`, `esutils`, `uri-js` — BSD-2-Clause ·
  `esquery`, `source-map-js` — BSD-3-Clause

### Reproducing this inventory

```bash
npm install
node -e "
const fs=require('fs'),path=require('path'),tally={};
(function walk(d,depth){ if(depth>2)return;
  let e; try{e=fs.readdirSync(d,{withFileTypes:true})}catch(x){return}
  for(const f of e){ if(!f.isDirectory()||f.name==='.bin')continue;
    const p=path.join(d,f.name);
    if(f.name.startsWith('@')){walk(p,depth+1);continue}
    try{const j=JSON.parse(fs.readFileSync(path.join(p,'package.json'),'utf8'));
      let l=j.license||'UNKNOWN'; if(typeof l==='object')l=l.type||'UNKNOWN';
      tally[l]=(tally[l]||0)+1;}catch(x){}
  }})('node_modules',0);
Object.entries(tally).sort((a,b)=>b[1]-a[1]).forEach(([k,v])=>console.log(String(v).padStart(4),k));
"
```

---

## 4. Libraries loaded at runtime from a CDN

These are fetched by the browser from `unpkg.com` and are **not** redistributed in this
repository. Loader: [`components/helpmap/leaflet-loader.ts`](./components/helpmap/leaflet-loader.ts).

| Library | Version | License | Copyright |
| --- | --- | --- | --- |
| [Leaflet](https://leafletjs.com) | 1.9.4 | BSD-2-Clause | Vladimir Agafonkin, CloudMade |
| [Leaflet.markercluster](https://github.com/Leaflet/Leaflet.markercluster) | 1.5.3 | MIT | Dave Leaver |
| [Leaflet.heat](https://github.com/Leaflet/Leaflet.heat) | 0.2.0 | BSD-2-Clause | Vladimir Agafonkin |

`leaflet.heat@0.2.0` omits the `license` field from its `package.json`; its license is
established by the `LICENSE` file in the published package, which contains the 2-clause BSD
text (verified 2026-08-06).

---

## 5. Fonts

| Font | License | Source |
| --- | --- | --- |
| Geist | SIL Open Font License 1.1 | Vercel — <https://github.com/vercel/geist-font> |
| Geist Mono | SIL Open Font License 1.1 | Vercel — <https://github.com/vercel/geist-font> |

Loaded via `next/font/google`, which downloads and self-hosts the font files at build time.
The OFL permits bundling, redistribution and modification, with the reserved-font-name
restriction; we use the fonts unmodified.

The application's map and interface CSS otherwise uses system font stacks
(`-apple-system`, `Segoe UI`, `Roboto`, `Helvetica`, `Arial`), which are not redistributed.

---

## 6. External data sources displayed by the application

None of the following is redistributed inside this repository. Each is retrieved live from
its publisher and displayed with the attribution its license requires.

### AcopioVE — shelters and donation points

- **Source:** <https://acopiove.org> · API `https://api.acopiove.org/v1`
- **License:** **CC-BY-4.0** — <https://creativecommons.org/licenses/by/4.0/>
- **Evidence:** the publisher's own API declares it. `GET https://api.acopiove.org/v1/meta`
  returns:
  ```json
  "meta": {
    "license": "CC-BY-4.0",
    "license_url": "https://creativecommons.org/licenses/by/4.0/",
    "attribution": "Datos: AcopioVE (acopiove.org), CC-BY-4.0"
  }
  ```
- **How we comply:** the required credit — *"Datos: AcopioVE (acopiove.org) · CC-BY 4.0"* —
  is rendered on every record sourced from AcopioVE: the shelter/collection-point card, the
  needs list, the server-rendered `/c/[id]` page, and the generated share image. The credit is
  shown only on rows that actually originate there (rows carrying an `external_id`), so
  hand-curated centres are not misattributed.
- **Reciprocal contribution:** when HelpMap staff improve a record, the change can be pushed
  back to AcopioVE as a moderated suggestion tagged `source: "HelpMap VE"`. This is disabled
  by default (`ACOPIOVE_PUSH_ENABLED`).

### USGS — earthquake catalog

- **Source:** USGS FDSN Event Web Service, <https://earthquake.usgs.gov/fdsnws/event/1/>
- **Status:** **Public domain.** A work of the United States Government, free of copyright
  restriction under 17 U.S.C. §105.
- **Evidence:** <https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits>
- **How we comply:** the USGS is credited in the map legend when live catalog data is in use.

### OpenStreetMap — base map and geocoding

- **Sources:** CARTO basemap tiles (`basemaps.cartocdn.com`) and the Nominatim geocoder
  (`nominatim.openstreetmap.org`), both derived from OpenStreetMap data.
- **License:** map data under the **Open Database License (ODbL) 1.0**; cartography under
  CC-BY-4.0.
- **Evidence:** <https://www.openstreetmap.org/copyright> · <https://carto.com/legal/>
- **How we comply:** the attribution **"© OpenStreetMap © CARTO"** is rendered permanently in
  the Leaflet attribution control and is never hidden. Geocoding is an occasional,
  human-initiated lookup in the staff panel, within Nominatim's usage policy; no OSM data is
  stored beyond the coordinates an operator explicitly saves for a centre.

---

## 7. Original works

The following are original creations of the HelpMap VE team, authored in-house and covered by
this repository's MIT License:

- All application source code (Next.js app, React components, API routes, hooks, utilities).
- The complete inline SVG icon set (`components/helpmap/icons.tsx`) — hand-authored, not
  derived from any icon library.
- The project logo and app icon (`public/ico.png`, `public/icon.svg`).
- All user-facing copy and documentation in Spanish, English and Portuguese
  (`components/helpmap/docs-content.ts` and the `/docs` routes).
- The database schema, row-level-security policies and audit triggers.

The project's n8n automation workflows are also original works of the team, but they are
operational configuration and are **not** part of this repository.

---

## 8. Reporting a licensing concern

If you believe any material in this repository is used without adequate rights, write to
**info@helpmapvzla.net**. We will investigate and, where warranted, remove or relicense the
material promptly.
