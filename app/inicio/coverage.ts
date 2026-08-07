import { createClient } from "@supabase/supabase-js";
import type { LocationType } from "@/components/helpmap/data";

// Live coverage counts for the /inicio landing page, by location type.
//
// Read from the DB rather than hard-coded: the registry grows every day (416 acopios
// at the time of writing, up from 48 shelters a month earlier), and a number typed
// into a landing page is stale the week after it ships. `locations` is a public,
// anon-readable table with no personal data.
//
// Deliberately NOT the cookie-bound server client used by fetchPatient/fetchCenter:
// these counts are identical for every visitor and session-independent, so a
// cookieless anon client keeps /inicio statically renderable with ISR instead of
// forcing a dynamic render per request. This is the QR landing page — it is opened
// on bad 3G and should come off the CDN.
//
// Returns null on any failure. /inicio must never fail to render because a stat
// query timed out; the page simply omits the coverage strip.
export type Coverage = Partial<Record<LocationType, number>>;

export async function fetchCoverage(): Promise<Coverage | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  try {
    const supabase = createClient(url, key, { auth: { persistSession: false } });
    // One round trip: ~520 single-column rows is cheaper than a count query per type,
    // and small enough that tallying in JS is free.
    const { data, error } = await supabase.from("locations").select("type").eq("active", true);
    if (error || !data) return null;
    const out: Coverage = {};
    for (const row of data as { type: LocationType }[]) {
      out[row.type] = (out[row.type] ?? 0) + 1;
    }
    return out;
  } catch {
    return null;
  }
}
