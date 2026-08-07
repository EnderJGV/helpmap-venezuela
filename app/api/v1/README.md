# HelpMap public API — v1

Read-only, open (no API key), per-IP rate-limited. CORS is open for `GET`, so browser apps can
fetch directly. Two endpoints, with **deliberately different privacy classes** — read the
distinction before choosing one:

| Endpoint | Contains | Formats | Use it for |
|---|---|---|---|
| [`GET /api/v1/centers`](#get-apiv1centers) | Aid points + what each needs. **No personal data.** | JSON · CSV · GeoJSON | Maps, dashboards, research, logistics, other responders |
| [`GET /api/v1/patients`](#get-apiv1patients) | Verified person records. **Personal data — restricted use.** | JSON | Family reunification only |

Machine-readable specification: **`GET /api/v1/openapi.json`** (OpenAPI 3.1, served by
[`openapi.json/route.ts`](./openapi.json/route.ts)). Its enum values are generated from the same
constants the routes validate against, so the spec cannot drift from the implementation.

```bash
curl https://www.helpmapvzla.net/api/v1/openapi.json
```

---

## `GET /api/v1/centers`

The aid-point registry: hospitals, refugios, morgues, puntos de acopio, comedores and civic
initiatives — with what each one receives, what it needs right now, and whether it is still open.
Around 520 points at the time of writing.

**This endpoint carries no personal data**, which is what makes it the one we point other
responders, mapping tools and researchers at. It is the project's open non-PII export (DPG
Standard indicator 6).

### Formats

| `format=` | Content-Type | Notes |
|---|---|---|
| `json` (default) | `application/json` | Envelope with `data`, `count`, `limit`, `offset`, `next` |
| `csv` | `text/csv` | RFC 4180, flat columns, arrays joined with `; `, sent as an attachment |
| `geojson` | `application/geo+json` | RFC 7946 `FeatureCollection` of `Point` features — opens directly in QGIS, Leaflet, Mapbox, kepler.gl |

```bash
# Everything, as JSON
curl "https://www.helpmapvzla.net/api/v1/centers"

# Shelters in Miranda that are still open, as GeoJSON for a map
curl "https://www.helpmapvzla.net/api/v1/centers?type=shelter&state=miranda&estado=abierto&format=geojson"

# The whole registry as a spreadsheet
curl -o centers.csv "https://www.helpmapvzla.net/api/v1/centers?format=csv&limit=500"

# Which points have CLOSED — so nobody is sent to a shut door
curl "https://www.helpmapvzla.net/api/v1/centers?estado=cerrado"
```

### Query parameters

All optional. **Unknown values for `type`, `state`, `estado` and `format` are ignored rather than
rejected**, so a typo widens the result instead of returning an error.

| Param | Description |
|---|---|
| `format` | `json` \| `csv` \| `geojson`. Default `json`. |
| `type` | `hospital` \| `shelter` \| `morgue` \| `donation_centre` \| `comedor` \| `iniciativa`. |
| `state` | Any of the 24 Venezuelan states (`distrito_capital`, `miranda`, `carabobo`, …). |
| `estado` | Operating status: `abierto` \| `lleno` \| `cerrado`. Points with **no reported status are excluded** when this filter is used. |
| `municipality` | Case-insensitive partial match. |
| `q` | Case-insensitive partial match on the point's name. |
| `limit` | Page size, default 100, max 500. |
| `offset` | Pagination offset, default 0. |

Only `active = true` points are returned, matching what the app itself displays.

### Response (JSON)

```json
{
  "data": [
    {
      "location_id": "ref_campo_solo",
      "name": "Campo Solo",
      "type": "shelter",
      "state": "carabobo",
      "municipality": "San Diego",
      "lat": 10.2191505,
      "lng": -67.9551926,
      "contact_phone": "0412-1307975",
      "contact_whatsapp": "584121307975",
      "source": "acopiove",
      "needs": {
        "estado": "abierto",
        "recibe": ["alimentos", "pañales"],
        "necesita": "7 refugiados (3 meses–18 años). Necesitan comida, leche y pañales…",
        "ayuda": [],
        "categoria": null,
        "descripcion": null,
        "horario": null,
        "address": "Campo Solo, San Diego, Carabobo",
        "social_url": null,
        "es_animal": false,
        "source_note": "venezuelared.com (VenezuelaHelp)",
        "last_confirmed_at": null,
        "updated_at": "2026-07-05T17:43:46.095012+00:00"
      }
    }
  ],
  "count": 520,
  "limit": 100,
  "offset": 0,
  "next": "/api/v1/centers?limit=100&offset=100",
  "attribution": { "helpmap": "…", "acopiove": "…", "note": "…" },
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "generated_at": "2026-08-06T12:00:00.000Z"
}
```

Notes on the shape:

- **`needs` is `null`** when a point has no companion record (most hospitals). That is different
  from a point that reports *nothing needed* — don't collapse the two.
- **`estado: null` means unknown, never "open".** Some points in the upstream feed are already
  closed; assuming open is the one direction of this field that gets someone sent to a shut door.
- **`updated_at` is part of the data.** A three-week-old "necesita agua" is a guess, not
  information. Show the age to your users the way we do.
- **GeoJSON coordinates are `[longitude, latitude]`**, per RFC 7946 — the reverse of how they
  appear in the JSON envelope.

### Attribution — required

Part of this registry derives from **AcopioVE (acopiove.org)** under **CC-BY-4.0**, which obliges
us to pass the credit on to you, and you to pass it on downstream. So the credit travels with the
data rather than living only in our UI:

- every row carries **`source`** — `acopiove` or `helpmap`;
- the JSON and GeoJSON bodies carry an **`attribution`** object and a `license` URL;
- every response carries **`Link: <https://creativecommons.org/licenses/by/4.0/>; rel="license"`**
  and an `X-Attribution` header.

If you redistribute rows where `source = "acopiove"`, credit *"Datos: AcopioVE (acopiove.org),
CC-BY-4.0"*. Attribution for HelpMap's own rows: *"HelpMap VE (helpmapvzla.net) — CC-BY-4.0"*.

### What is deliberately NOT in this endpoint

`responsable` — the named individual coordinating a point — is **excluded**. In the app it is one
contact on one card; in a bulk export those 100+ rows become a list of named people with phone
numbers attached, which is personal data and would make this something other than the non-PII
export it claims to be. The switch is `INCLUDE_CONTACT_NAMES` in `centers/route.ts`; flipping it is
a team decision (CLAUDE.md §2). `aliases` is excluded too — internal dedup vocabulary, not
information for a consumer.

Institutional `contact_phone` / `contact_whatsapp` **are** included: they are the entire point of an
aid-point directory, are already published in-app for tap-to-call, and are published upstream by
AcopioVE under the same licence.

### Rate limit

60 requests/minute per IP. On `429` you get `Retry-After` plus `X-RateLimit-*` headers. Responses
are CDN-cacheable for 60s, so repeated identical queries mostly never reach the limiter.

---

## Person records

> **Privacy:** this is a BULK surface, handled more conservatively than the in-app one-at-a-time
> UI. Photos are excluded by default; minors are protected (no CI/photo); home origin (`procedencia`)
> and medical service (`servicio`) are never exposed. The **raw cédula is never emitted** — it is
> replaced by an opaque `person_hash` (see below). See `patients/route.ts` for the team-tunable
> switches (`INCLUDE_PHOTOS`, `EXCLUDE_DECEASED`). Widening any of these is a team decision (CLAUDE.md §2).

Read-only API over our **verified** records, so other humanitarian apps can consume and
help centralize confirmed data. Reads the privacy-filtered `patients_public` view; never the
base table. Only `verified = true` rows are returned.

### `person_hash` — cross-app identity matching without exposing the cédula

Instead of the cédula, each documented adult carries an opaque `person_hash`: a peppered HMAC of
the national ID. Two apps that hold the **same secret pepper** derive the **same hash** for the same
person, so they can dedup/centralize confirmed records across systems — **without** either app
publishing (or being able to reconstruct) the raw identity.

**Threat model:** the goal is to stop a scraper from harvesting the **bulk** dataset (name + cédula +
location, thousands of rows) to resell or abuse it. Single-person lookup is *deliberately kept*: a
user who already knows a cédula can still search it via `q` (see below) to find their relative — the
hash protects the aggregate, not the one-at-a-time humanitarian search.

- **Contract:** `HMAC-SHA256(IDENTITY_PEPPER, bare_ascii_digits_of_cedula)`, hex, first 16 chars.
- `null` for minors, undocumented people, and whenever `IDENTITY_PEPPER` is unset (the feature is
  off → no hash, and never a weak unsalted digest).
- **Why HMAC + a secret pepper, not a plain hash:** a Venezuelan cédula is low-entropy (≤~31M
  values) — a bare `sha256(cedula)` is brute-forceable in milliseconds. The secret pepper (shared
  only with trusted partner apps, out-of-band) makes the digest irreversible to anyone without it.
- To match against us, a partner must use the identical normalization + the shared pepper. Ask the
  team for the pepper; it is never transmitted in a payload.

## `GET /api/v1/patients`

Query params (all optional):

| Param | Description |
|---|---|
| `state` | Filter by state enum (`distrito_capital`, `la_guaira`, `miranda`, `yaracuy`, `falcon`, `carabobo`, `aragua`). |
| `location_id` | Filter by center id (e.g. `hosp_luciani`). |
| `estatus` | `INGRESADO` \| `ALTA` \| `FALLECIDO`. |
| `q` | Free-text search across first names, surnames and CI. |
| `limit` | Page size (default 100, max 500). |
| `offset` | Pagination offset (default 0). |

### Response

```json
{
  "data": [
    {
      "id": "uuid",
      "apellidos": "…",
      "nombres": "…",
      "person_hash": "a3f9c2b7e1d0486f",
      "is_minor": false,
      "edad": 34,
      "sexo": "M",
      "location_id": "hosp_luciani",
      "location_name": "Hospital Dr. Domingo Luciani",
      "location_type": "hospital",
      "municipality": "Sucre",
      "state": "distrito_capital",
      "lat": 10.49,
      "lng": -66.79,
      "estatus": "INGRESADO",
      "verified": true,
      "updated_at": "2026-06-29T12:00:00Z"
    }
  ],
  "count": 1234,
  "limit": 100,
  "offset": 0,
  "next": "/api/v1/patients?limit=100&offset=100",
  "generated_at": "2026-06-29T12:01:00Z"
}
```

- `count` is the total matching rows; page using `next` (or `offset`).
- `CORS` is open for `GET` (browser apps can fetch directly).
- `Cache-Control` allows ~60s shared caching; data syncs from source every ~5 min.

### Open, but rate-limited

Intentionally **open** (no API key) so it's trivial to consume and centralize. Guarded by a
per-IP rate limit (default **60 req/min**, `lib/rateLimit.ts`) so a scraper can't melt the
server. On `429` you get `Retry-After` + `X-RateLimit-*` headers. The limiter is in-memory —
fine for the single-container VPS deploy; move to a shared store (Upstash) if it ever runs on
serverless / multiple replicas.

## Terms (recommended, to finalize with the team)

Humanitarian / reunification use only. Attribute "HelpMap VE". Do **not** use the data to
re-identify, contact, profile, or target individuals, nor to publish casualty counts.

## Still pending
- Whether to expose photos / deceased in bulk (team switches `INCLUDE_PHOTOS` / `EXCLUDE_DECEASED`).
- Set `IDENTITY_PEPPER` (prod + share out-of-band with AcopioVE) to activate `person_hash` matching,
  and agree the normalization contract with partners.
- Finalize terms of use.

**Decided (do not "fix"):** `q` intentionally still matches the CI server-side so a user who knows a
cédula can find their relative (single-person lookup is a core humanitarian feature). The cédula is
no longer *returned* in bulk; `person_hash` defends the aggregate dataset against scraping/resale.
That single lookups stay possible is by design, not a leak.
