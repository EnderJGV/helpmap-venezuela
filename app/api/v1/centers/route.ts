import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { ESTADO_ORDER, STATE_LABEL, TYPE_META } from "@/components/helpmap/data";
import { ACOPIOVE_ATTRIBUTION } from "@/lib/acopiove";
import { clientIp, rateLimit, rateLimitHeaders } from "@/lib/rateLimit";

// Public, READ-ONLY API for the AID-POINT REGISTRY — hospitals, refugios, morgues, puntos
// de acopio, comedores and civic initiatives, together with what each one currently
// receives, needs and whether it is open. Sibling of /api/v1/patients, but a completely
// different privacy class: this endpoint carries NO personal data, so it is the surface we
// point other responders, mapping tools and researchers at (DPG Standard indicator 6 —
// extracting non-PII data in non-proprietary formats).
//
// Three output formats from one dataset (?format=):
//   json     — envelope { data, count, limit, offset, next, … } (default)
//   csv      — RFC 4180, flat columns, arrays joined with "; "
//   geojson  — FeatureCollection of Point features, drops straight into QGIS / Leaflet /
//              Mapbox / another responder's map without a conversion step.
//
// PRIVACY (this is a BULK surface — same reasoning as the patients API):
//   • `responsable` is EXCLUDED by default. In-app it is one contact shown on one card, but
//     in bulk those 100+ rows are a list of named individuals with phone numbers attached
//     ("Luisana Hernández 04141756852") — i.e. personal data, which would make this endpoint
//     something other than the non-PII export it claims to be. Flip INCLUDE_CONTACT_NAMES
//     only if the team decides to (CLAUDE.md §2).
//   • Institutional contact numbers (contact_phone / contact_whatsapp) ARE included: they are
//     the point of an aid-point directory, are already published in-app for tap-to-call, and
//     are published upstream by AcopioVE under CC-BY.
//   • `aliases` is excluded — internal dedup vocabulary, not information for a consumer.
//   • Only `active = true` points, matching what the app itself shows.
//
// LICENSING: part of this registry is derived from AcopioVE (acopiove.org) under CC-BY-4.0,
// which obliges us to pass attribution ON to downstream consumers. Every row carries a
// `source` field, the envelope carries `attribution`, and the response carries a
// `Link: …; rel="license"` header — so the credit survives the export, not just the UI.
//
// Versioned (/api/v1) so the contract is stable. CORS-open GET. CDN-cacheable. Open (no API
// key) but per-IP rate-limited (lib/rateLimit) so a scraper can't melt the server.

export const runtime = "nodejs";
export const dynamic = "force-dynamic"; // query params drive the response

// --- Team-tunable privacy switch (see header) ---
const INCLUDE_CONTACT_NAMES = false;

const MAX_LIMIT = 500;
const DEFAULT_LIMIT = 100;
const RATE_LIMIT = 60; // requests
const RATE_WINDOW_MS = 60_000; // per minute

// `state` and `type` are Postgres enums — an unknown value makes the query ERROR (502)
// instead of returning empty, so validate against the known values and ignore anything else.
const VALID_STATES = new Set(Object.keys(STATE_LABEL));
const VALID_TYPES = new Set(Object.keys(TYPE_META));
const VALID_ESTADOS = new Set<string>(ESTADO_ORDER);

// Explicit column contract — never `select("*")`, so the public shape can't drift and a new
// column added to the table is never published by accident.
const LOCATION_COLUMNS = [
  "location_id",
  "canonical_name",
  "type",
  "municipality",
  "state",
  "lat",
  "lng",
  "contact_phone",
  "contact_whatsapp",
];
const REFUGIO_COLUMNS = [
  "estado",
  "recibe",
  "necesita",
  "horario",
  "address",
  "es_animal",
  "categoria",
  "descripcion",
  "ayuda",
  "social_url",
  "fuente",
  "external_id",
  "last_confirmed_at",
  "updated_at",
  ...(INCLUDE_CONTACT_NAMES ? ["responsable"] : []),
];

const ATTRIBUTION = {
  helpmap: "HelpMap VE (helpmapvzla.net) — CC-BY-4.0",
  acopiove: ACOPIOVE_ATTRIBUTION,
  note:
    "Rows with source=acopiove derive from AcopioVE (acopiove.org) and are licensed CC-BY-4.0; " +
    "attribution must be preserved when redistributing.",
};
const LICENSE_URL = "https://creativecommons.org/licenses/by/4.0/";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}

// Shape of a row as it comes back from PostgREST (embedded 1:1 companion may be null).
interface RefugioRow {
  estado?: string | null;
  recibe?: string[] | null;
  necesita?: string | null;
  horario?: string | null;
  responsable?: string | null;
  address?: string | null;
  es_animal?: boolean | null;
  categoria?: string | null;
  descripcion?: string | null;
  ayuda?: string[] | null;
  social_url?: string | null;
  fuente?: string | null;
  external_id?: string | null;
  last_confirmed_at?: string | null;
  updated_at?: string | null;
}
interface LocationRow {
  location_id: string;
  canonical_name: string;
  type: string;
  municipality: string | null;
  state: string;
  lat: number;
  lng: number;
  contact_phone: string | null;
  contact_whatsapp: string | null;
  // PostgREST returns an embedded 1:1 as an object, or an array on some relationship
  // shapes — normalize both (and null) rather than assuming one.
  refugios?: RefugioRow | RefugioRow[] | null;
}

// The public per-row shape. `needs` is null for points with no companion record (most
// hospitals): a consumer can then tell "no needs reported" from "reported nothing needed".
interface CenterOut {
  location_id: string;
  name: string;
  type: string;
  state: string;
  municipality: string | null;
  lat: number;
  lng: number;
  contact_phone: string | null;
  contact_whatsapp: string | null;
  source: "acopiove" | "helpmap";
  needs: {
    estado: string | null;
    recibe: string[];
    necesita: string | null;
    ayuda: string[];
    categoria: string | null;
    descripcion: string | null;
    horario: string | null;
    address: string | null;
    social_url: string | null;
    es_animal: boolean;
    source_note: string | null;
    last_confirmed_at: string | null;
    updated_at: string | null;
    responsable?: string | null;
  } | null;
}

function firstRefugio(r: LocationRow["refugios"]): RefugioRow | null {
  if (!r) return null;
  return Array.isArray(r) ? r[0] ?? null : r;
}

function toOut(row: LocationRow): CenterOut {
  const ref = firstRefugio(row.refugios);
  return {
    location_id: row.location_id,
    name: row.canonical_name,
    type: row.type,
    state: row.state,
    municipality: row.municipality,
    lat: row.lat,
    lng: row.lng,
    contact_phone: row.contact_phone,
    contact_whatsapp: row.contact_whatsapp,
    // `external_id` is AcopioVE's own UUID — its presence is what marks a row as
    // theirs, and therefore what triggers the CC-BY credit (never credit our own rows
    // to them, never drop the credit on theirs).
    source: ref?.external_id ? "acopiove" : "helpmap",
    needs: ref
      ? {
          estado: ref.estado ?? null,
          recibe: ref.recibe ?? [],
          necesita: ref.necesita ?? null,
          ayuda: ref.ayuda ?? [],
          categoria: ref.categoria ?? null,
          descripcion: ref.descripcion ?? null,
          horario: ref.horario ?? null,
          address: ref.address ?? null,
          social_url: ref.social_url ?? null,
          es_animal: ref.es_animal ?? false,
          source_note: ref.fuente ?? null,
          last_confirmed_at: ref.last_confirmed_at ?? null,
          updated_at: ref.updated_at ?? null,
          ...(INCLUDE_CONTACT_NAMES ? { responsable: ref.responsable ?? null } : {}),
        }
      : null,
  };
}

// --- CSV (RFC 4180) ---------------------------------------------------------------
const CSV_COLUMNS: { key: string; get: (c: CenterOut) => unknown }[] = [
  { key: "location_id", get: (c) => c.location_id },
  { key: "name", get: (c) => c.name },
  { key: "type", get: (c) => c.type },
  { key: "state", get: (c) => c.state },
  { key: "municipality", get: (c) => c.municipality },
  { key: "lat", get: (c) => c.lat },
  { key: "lng", get: (c) => c.lng },
  { key: "contact_phone", get: (c) => c.contact_phone },
  { key: "contact_whatsapp", get: (c) => c.contact_whatsapp },
  { key: "estado", get: (c) => c.needs?.estado ?? null },
  { key: "necesita", get: (c) => c.needs?.necesita ?? null },
  { key: "recibe", get: (c) => c.needs?.recibe ?? null },
  { key: "ayuda", get: (c) => c.needs?.ayuda ?? null },
  { key: "categoria", get: (c) => c.needs?.categoria ?? null },
  { key: "descripcion", get: (c) => c.needs?.descripcion ?? null },
  { key: "horario", get: (c) => c.needs?.horario ?? null },
  { key: "address", get: (c) => c.needs?.address ?? null },
  { key: "social_url", get: (c) => c.needs?.social_url ?? null },
  { key: "es_animal", get: (c) => c.needs?.es_animal ?? null },
  { key: "source", get: (c) => c.source },
  { key: "source_note", get: (c) => c.needs?.source_note ?? null },
  { key: "last_confirmed_at", get: (c) => c.needs?.last_confirmed_at ?? null },
  { key: "updated_at", get: (c) => c.needs?.updated_at ?? null },
];

// Quote per RFC 4180: wrap when the value contains a comma, quote, CR or LF (a `necesita`
// routinely contains all of them), and escape embedded quotes by doubling them.
function csvCell(v: unknown): string {
  if (v === null || v === undefined) return "";
  const s = Array.isArray(v) ? v.join("; ") : String(v);
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function toCsv(rows: CenterOut[]): string {
  const head = CSV_COLUMNS.map((c) => c.key).join(",");
  const body = rows.map((r) => CSV_COLUMNS.map((c) => csvCell(c.get(r))).join(","));
  // CRLF line endings, as RFC 4180 specifies.
  return [head, ...body].join("\r\n") + "\r\n";
}

// --- GeoJSON ----------------------------------------------------------------------
// RFC 7946 FeatureCollection. Coordinates are [lng, lat] — the order is the single most
// common mistake in hand-rolled GeoJSON and silently drops every pin in the ocean off
// West Africa. `attribution`/`license` are foreign members, which RFC 7946 permits.
function toGeoJson(rows: CenterOut[], count: number) {
  return {
    type: "FeatureCollection",
    attribution: ATTRIBUTION,
    license: LICENSE_URL,
    count,
    generated_at: new Date().toISOString(),
    features: rows.map((c) => {
      const { lat, lng, ...props } = c;
      return {
        type: "Feature",
        id: c.location_id,
        geometry: { type: "Point", coordinates: [lng, lat] },
        properties: props,
      };
    }),
  };
}

export async function GET(request: Request) {
  // Rate limit per client IP before doing any work (CLAUDE.md §11 — open but guarded).
  const rl = rateLimit(`v1:centers:${clientIp(request)}`, RATE_LIMIT, RATE_WINDOW_MS);
  if (!rl.ok) {
    return NextResponse.json(
      { error: "rate_limited", retry_after: rl.retryAfter },
      { status: 429, headers: { ...CORS, ...rateLimitHeaders(rl), "Retry-After": String(rl.retryAfter) } },
    );
  }

  const url = new URL(request.url);
  const p = url.searchParams;

  // Format. Unknown values fall back to json rather than erroring — a consumer that
  // typo'd still gets usable data.
  const fmtRaw = (p.get("format") || p.get("f") || "json").trim().toLowerCase();
  const format = fmtRaw === "csv" ? "csv" : fmtRaw === "geojson" || fmtRaw === "geo" ? "geojson" : "json";

  // Pagination
  const limit = Math.min(Math.max(parseInt(p.get("limit") || "") || DEFAULT_LIMIT, 1), MAX_LIMIT);
  const offset = Math.max(parseInt(p.get("offset") || "") || 0, 0);

  // Filters
  const stateRaw = p.get("state")?.trim() || null;
  const state = stateRaw && VALID_STATES.has(stateRaw) ? stateRaw : null;
  const typeRaw = p.get("type")?.trim() || null;
  const type = typeRaw && VALID_TYPES.has(typeRaw) ? typeRaw : null;
  const estadoRaw = p.get("estado")?.trim().toLowerCase() || null;
  const estado = estadoRaw && VALID_ESTADOS.has(estadoRaw) ? estadoRaw : null;
  // Free-text over the centre name. Sanitized to letters/digits/space to keep the
  // PostgREST filter injection-safe.
  const q = (p.get("q") || "").replace(/[^\p{L}\p{N}\s]/gu, "").trim().slice(0, 60);
  const municipality = (p.get("municipality") || "").replace(/[^\p{L}\p{N}\s]/gu, "").trim().slice(0, 60);

  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    // Filtering on `estado` lives on the embedded companion, so it needs an INNER join —
    // otherwise PostgREST returns every location with the embed simply nulled out.
    const refCols = REFUGIO_COLUMNS.join(",");
    const embed = estado ? `refugios!inner(${refCols})` : `refugios(${refCols})`;
    let query = supabase
      .from("locations")
      .select(`${LOCATION_COLUMNS.join(",")},${embed}`, { count: "exact" })
      .eq("active", true)
      .order("canonical_name", { ascending: true });

    if (state) query = query.eq("state", state);
    if (type) query = query.eq("type", type);
    if (estado) query = query.eq("refugios.estado", estado);
    if (q) query = query.ilike("canonical_name", `%${q}%`);
    if (municipality) query = query.ilike("municipality", `%${municipality}%`);

    query = query.range(offset, offset + limit - 1);

    const { data, error, count } = await query;
    if (error) {
      return NextResponse.json({ error: "query_failed" }, { status: 502, headers: CORS });
    }

    const rows = ((data ?? []) as unknown as LocationRow[]).map(toOut);
    const total = count ?? rows.length;
    const nextOffset = offset + rows.length;
    const next = nextOffset < total ? `${url.pathname}?${withOffset(p, nextOffset)}` : null;

    // Cache + attribution headers shared by all three formats. The Link header carries the
    // licence in a machine-readable way for consumers that never parse the body.
    const baseHeaders = {
      ...CORS,
      ...rateLimitHeaders(rl),
      "Cache-Control": "public, max-age=30, s-maxage=60, stale-while-revalidate=120",
      Link: `<${LICENSE_URL}>; rel="license"`,
      "X-Attribution": ATTRIBUTION.acopiove,
    };

    if (format === "csv") {
      return new NextResponse(toCsv(rows), {
        headers: {
          ...baseHeaders,
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": 'attachment; filename="helpmap-centers.csv"',
        },
      });
    }

    if (format === "geojson") {
      return NextResponse.json(toGeoJson(rows, total), {
        headers: {
          ...baseHeaders,
          // RFC 7946 media type; consumers that sniff it (QGIS, Mapbox) pick it up directly.
          "Content-Type": "application/geo+json; charset=utf-8",
        },
      });
    }

    return NextResponse.json(
      {
        data: rows,
        count: total,
        limit,
        offset,
        next,
        attribution: ATTRIBUTION,
        license: LICENSE_URL,
        generated_at: new Date().toISOString(),
      },
      { headers: baseHeaders },
    );
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503, headers: CORS });
  }
}

// Rebuild the query string with a new offset, preserving the caller's filters.
function withOffset(params: URLSearchParams, offset: number): string {
  const next = new URLSearchParams(params);
  next.set("offset", String(offset));
  return next.toString();
}
