import { NextResponse } from "next/server";
import { ESTADO_ORDER, STATE_LABEL, TYPE_META } from "@/components/helpmap/data";

// Machine-readable OpenAPI 3.1 description of the HelpMap public API, served at
// /api/v1/openapi.json — the same convention AcopioVE uses, so the two collaborating
// apps are discoverable the same way.
//
// Why a served route and not a checked-in static file: the enum values below are read
// from the SAME constants the routes validate against (STATE_LABEL, TYPE_META,
// ESTADO_ORDER), so the spec cannot drift out of sync with the implementation the way a
// hand-maintained JSON file inevitably does. Add a state or a location type and this
// document updates itself.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}

const STATES = Object.keys(STATE_LABEL);
const TYPES = Object.keys(TYPE_META);

const RATE_LIMIT_RESPONSE = {
  description: "Rate limit exceeded. Retry after the number of seconds in `Retry-After`.",
  headers: {
    "Retry-After": { schema: { type: "integer" }, description: "Seconds until the window resets." },
    "X-RateLimit-Limit": { schema: { type: "integer" } },
    "X-RateLimit-Remaining": { schema: { type: "integer" } },
    "X-RateLimit-Reset": { schema: { type: "integer" }, description: "Epoch seconds when the window resets." },
  },
  content: {
    "application/json": {
      schema: {
        type: "object",
        properties: { error: { const: "rate_limited" }, retry_after: { type: "integer" } },
      },
    },
  },
};

function spec(origin: string) {
  return {
    openapi: "3.1.0",
    info: {
      title: "HelpMap VE public API",
      version: "1.0.0",
      summary: "Aid points and verified person records from the HelpMap VE humanitarian platform.",
      description:
        "Read-only, open (no API key), per-IP rate-limited API over HelpMap VE data.\n\n" +
        "Two endpoints with deliberately different privacy classes:\n\n" +
        "- `/api/v1/centers` — the aid-point registry (hospitals, refugios, morgues, puntos de acopio, " +
        "comedores, civic initiatives) with what each receives, needs and whether it is open. " +
        "**Contains no personal data.** Available as JSON, CSV and GeoJSON. This is the endpoint for " +
        "mapping tools, researchers and other responders.\n" +
        "- `/api/v1/patients` — verified records of people located in hospitals and shelters, for " +
        "family-reunification use. **Contains personal data** and is governed by strict conditions: " +
        "verified rows only, no raw national ID (an opaque `person_hash` instead), no photographs, no " +
        "home address, and additional protections for minors. Use is limited to humanitarian " +
        "reunification; re-identifying, contacting, profiling or targeting individuals, and publishing " +
        "casualty counts, are not permitted.\n\n" +
        "Part of the aid-point registry derives from AcopioVE (acopiove.org) under CC-BY-4.0. Rows " +
        "carry a `source` field; attribution must be preserved when redistributing.",
      contact: { name: "HelpMap VE", email: "info@helpmapvzla.net", url: "https://www.helpmapvzla.net" },
      license: { name: "CC-BY-4.0", identifier: "CC-BY-4.0" },
    },
    // Derived from the request, so the spec is correct on production, a preview URL or a
    // self-hosted replica — hence "current deployment", not a hardcoded "production".
    servers: [{ url: `${origin}/api/v1`, description: "Current deployment" }],
    tags: [
      { name: "centers", description: "Aid-point registry — non-personal data." },
      { name: "patients", description: "Verified person records — personal data, restricted use." },
    ],
    paths: {
      "/centers": {
        get: {
          tags: ["centers"],
          operationId: "listCenters",
          summary: "List aid points, with what each currently receives and needs.",
          description:
            "Returns active aid points. Unknown values for `state`, `type`, `estado` and `format` are " +
            "ignored rather than rejected, so a typo degrades to a broader result instead of an error.",
          parameters: [
            {
              name: "format",
              in: "query",
              description: "Output format. `geojson` returns an RFC 7946 FeatureCollection of Point features.",
              schema: { type: "string", enum: ["json", "csv", "geojson"], default: "json" },
            },
            {
              name: "type",
              in: "query",
              description: "Filter by aid-point type.",
              schema: { type: "string", enum: TYPES },
            },
            {
              name: "state",
              in: "query",
              description: "Filter by Venezuelan state.",
              schema: { type: "string", enum: STATES },
            },
            {
              name: "estado",
              in: "query",
              description:
                "Filter by operating status. Points with no reported status are excluded when this filter is used.",
              schema: { type: "string", enum: [...ESTADO_ORDER] },
            },
            {
              name: "municipality",
              in: "query",
              description: "Case-insensitive partial match on municipality.",
              schema: { type: "string", maxLength: 60 },
            },
            {
              name: "q",
              in: "query",
              description: "Case-insensitive partial match on the aid-point name.",
              schema: { type: "string", maxLength: 60 },
            },
            { name: "limit", in: "query", schema: { type: "integer", minimum: 1, maximum: 500, default: 100 } },
            { name: "offset", in: "query", schema: { type: "integer", minimum: 0, default: 0 } },
          ],
          responses: {
            "200": {
              description: "Matching aid points.",
              headers: {
                Link: { schema: { type: "string" }, description: 'Licence link, `rel="license"`.' },
                "X-Attribution": { schema: { type: "string" }, description: "Required attribution string." },
              },
              content: {
                "application/json": { schema: { $ref: "#/components/schemas/CenterList" } },
                "application/geo+json": { schema: { $ref: "#/components/schemas/CenterFeatureCollection" } },
                "text/csv": { schema: { type: "string" }, example: "location_id,name,type,state,…" },
              },
            },
            "429": RATE_LIMIT_RESPONSE,
            "502": { description: "Upstream query failed." },
            "503": { description: "Service temporarily unavailable." },
          },
        },
      },
      "/patients": {
        get: {
          tags: ["patients"],
          operationId: "listPatients",
          summary: "List verified person records (personal data — restricted use).",
          description:
            "Returns only records marked verified. The raw national ID is never returned; documented " +
            "adults carry an opaque `person_hash` (HMAC-SHA256 with a secret pepper shared out-of-band " +
            "with partner systems) so records can be matched across apps without exposing identity. " +
            "Photographs are excluded. Minors never carry an ID or a photograph.",
          parameters: [
            { name: "state", in: "query", schema: { type: "string", enum: STATES } },
            { name: "location_id", in: "query", schema: { type: "string" } },
            {
              name: "estatus",
              in: "query",
              schema: { type: "string", enum: ["INGRESADO", "ALTA", "FALLECIDO"] },
            },
            {
              name: "q",
              in: "query",
              description: "Free-text search across given names, surnames and national ID.",
              schema: { type: "string", maxLength: 60 },
            },
            { name: "limit", in: "query", schema: { type: "integer", minimum: 1, maximum: 500, default: 100 } },
            { name: "offset", in: "query", schema: { type: "integer", minimum: 0, default: 0 } },
          ],
          responses: {
            "200": {
              description: "Matching verified records.",
              content: { "application/json": { schema: { $ref: "#/components/schemas/PatientList" } } },
            },
            "429": RATE_LIMIT_RESPONSE,
            "502": { description: "Upstream query failed." },
            "503": { description: "Service temporarily unavailable." },
          },
        },
      },
    },
    components: {
      schemas: {
        Attribution: {
          type: "object",
          properties: {
            helpmap: { type: "string" },
            acopiove: { type: "string" },
            note: { type: "string" },
          },
        },
        Needs: {
          type: "object",
          nullable: true,
          description:
            "Operational detail for points that report it. `null` when the point has no companion " +
            "record — distinguishable from a point that reports nothing needed.",
          properties: {
            estado: { type: "string", enum: [...ESTADO_ORDER], nullable: true, description: "null = unknown." },
            recibe: { type: "array", items: { type: "string" }, description: "What the point accepts." },
            necesita: { type: "string", nullable: true, description: "Free text: what is needed now." },
            ayuda: {
              type: "array",
              items: { type: "string", enum: ["voluntariado", "especie", "oficios", "difusion", "economico"] },
              description: "Ways to help, beyond money.",
            },
            categoria: { type: "string", nullable: true },
            descripcion: { type: "string", nullable: true },
            horario: { type: "string", nullable: true },
            address: { type: "string", nullable: true },
            social_url: { type: "string", nullable: true },
            es_animal: { type: "boolean", description: "Animal shelter / animal aid point." },
            source_note: { type: "string", nullable: true, description: "Where this record came from." },
            last_confirmed_at: { type: "string", format: "date-time", nullable: true },
            updated_at: { type: "string", format: "date-time", nullable: true },
          },
        },
        Center: {
          type: "object",
          properties: {
            location_id: { type: "string" },
            name: { type: "string" },
            type: { type: "string", enum: TYPES },
            state: { type: "string", enum: STATES },
            municipality: { type: "string", nullable: true },
            lat: { type: "number" },
            lng: { type: "number" },
            contact_phone: { type: "string", nullable: true },
            contact_whatsapp: { type: "string", nullable: true },
            source: {
              type: "string",
              enum: ["acopiove", "helpmap"],
              description: "`acopiove` rows are CC-BY-4.0 and require attribution on redistribution.",
            },
            needs: { $ref: "#/components/schemas/Needs" },
          },
        },
        CenterList: {
          type: "object",
          properties: {
            data: { type: "array", items: { $ref: "#/components/schemas/Center" } },
            count: { type: "integer", description: "Total matching rows, not the page size." },
            limit: { type: "integer" },
            offset: { type: "integer" },
            next: { type: "string", nullable: true, description: "Path of the next page, or null." },
            attribution: { $ref: "#/components/schemas/Attribution" },
            license: { type: "string" },
            generated_at: { type: "string", format: "date-time" },
          },
        },
        CenterFeatureCollection: {
          type: "object",
          description: "RFC 7946 FeatureCollection. Coordinates are [longitude, latitude].",
          properties: {
            type: { const: "FeatureCollection" },
            attribution: { $ref: "#/components/schemas/Attribution" },
            license: { type: "string" },
            count: { type: "integer" },
            generated_at: { type: "string", format: "date-time" },
            features: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  type: { const: "Feature" },
                  id: { type: "string" },
                  geometry: {
                    type: "object",
                    properties: {
                      type: { const: "Point" },
                      coordinates: {
                        type: "array",
                        items: { type: "number" },
                        minItems: 2,
                        maxItems: 2,
                        description: "[longitude, latitude]",
                      },
                    },
                  },
                  properties: { $ref: "#/components/schemas/Center" },
                },
              },
            },
          },
        },
        Patient: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            apellidos: { type: "string" },
            nombres: { type: "string" },
            person_hash: {
              type: "string",
              nullable: true,
              description:
                "Opaque cross-system identity key. null for minors, undocumented people, or when " +
                "the feature is disabled.",
            },
            is_minor: { type: "boolean" },
            edad: { type: "integer", nullable: true },
            sexo: { type: "string", enum: ["M", "F"], nullable: true },
            location_id: { type: "string" },
            location_name: { type: "string" },
            location_type: { type: "string", enum: TYPES },
            municipality: { type: "string", nullable: true },
            state: { type: "string", enum: STATES },
            lat: { type: "number" },
            lng: { type: "number" },
            estatus: { type: "string", enum: ["INGRESADO", "ALTA", "FALLECIDO"] },
            verified: { type: "boolean" },
            updated_at: { type: "string", format: "date-time" },
          },
        },
        PatientList: {
          type: "object",
          properties: {
            data: { type: "array", items: { $ref: "#/components/schemas/Patient" } },
            count: { type: "integer" },
            limit: { type: "integer" },
            offset: { type: "integer" },
            next: { type: "string", nullable: true },
            generated_at: { type: "string", format: "date-time" },
          },
        },
      },
    },
  };
}

export function GET(request: Request) {
  // Build absolute server URLs from the request so the spec is correct on any deployment
  // (production, preview, or a self-hosted replica) without a hardcoded domain.
  const origin = new URL(request.url).origin;
  return NextResponse.json(spec(origin), {
    headers: {
      ...CORS,
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
