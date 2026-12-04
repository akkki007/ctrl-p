// Address helpers for the delivery form, mounted at /api/geo.
//
//   GET /api/geo/reverse?lat=…&lng=…   current location → address fields
//   GET /api/geo/pincode/560001        Indian PIN code → city, state, post offices
//
// The lookups run here rather than in the browser so API keys stay private and
// every answer is cached. Reverse geocoding uses Google when GOOGLE_MAPS_API_KEY
// is set, otherwise OpenStreetMap's Nominatim (free, but limited to light use and
// asks for an identifying User-Agent, which is why requests go through one place).
// Only signed-in customers can call these, which keeps the free services free.

import { Router } from 'express';
import { ipRateLimit } from './admin/auth.ts';
import { currentCustomer } from './customers/router.ts';

export interface GeoAddress {
  address1: string;
  address2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

const cache = new Map<string, { at: number; value: unknown }>();
const CACHE_MS = 24 * 60 * 60 * 1000;
function cached<T>(key: string, load: () => Promise<T>): Promise<T> {
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < CACHE_MS) return Promise.resolve(hit.value as T);
  return load().then(value => {
    if (cache.size > 5000) cache.clear();
    cache.set(key, { at: Date.now(), value });
    return value;
  });
}

const userAgent = () => {
  const site = process.env.PUBLIC_URL?.trim() || 'https://theprintmemory.com';
  const contact = process.env.SUPPORT_EMAIL?.trim();
  return `theprintmemory/1.0 (+${site}${contact ? `; ${contact}` : ''})`;
};

async function getJson(url: string, headers: Record<string, string> = {}) {
  const res = await fetch(url, { headers: { 'User-Agent': userAgent(), Accept: 'application/json', ...headers }, signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`lookup failed (${res.status})`);
  return res.json();
}

const join = (...parts: (string | undefined)[]) => [...new Set(parts.filter((p): p is string => Boolean(p && p.trim())).map(p => p.trim()))].join(', ');

/** Nominatim limits clients to one request a second. */
let lastNominatim = 0;
async function nominatimReverse(lat: number, lng: number): Promise<GeoAddress> {
  const wait = lastNominatim + 1100 - Date.now();
  if (wait > 0) await new Promise(r => setTimeout(r, wait));
  lastNominatim = Date.now();
  const data = await getJson(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&addressdetails=1&zoom=18&accept-language=en&lat=${lat}&lon=${lng}`);
  const a = (data?.address ?? {}) as Record<string, string>;
  return {
    address1: join(a.house_number && a.road ? `${a.house_number} ${a.road}` : a.road, a.building, a.amenity),
    address2: join(a.neighbourhood, a.suburb, a.quarter, a.city_district),
    city: a.city || a.town || a.village || a.municipality || a.county || a.state_district || '',
    state: a.state || a.region || '',
    postalCode: (a.postcode || '').replace(/\s+/g, ''),
    country: a.country || '',
  };
}

async function googleReverse(lat: number, lng: number, key: string): Promise<GeoAddress> {
  const data = await getJson(`https://maps.googleapis.com/maps/api/geocode/json?language=en&latlng=${lat},${lng}&key=${encodeURIComponent(key)}`);
  if (data?.status !== 'OK' || !data.results?.length) throw new Error(`Google geocoding: ${data?.status ?? 'no result'}`);
  const best = data.results[0] as { address_components: { long_name: string; types: string[] }[] };
  const get = (...types: string[]) => best.address_components.find(c => types.some(t => c.types.includes(t)))?.long_name;
  return {
    address1: join(join(get('street_number'), get('route')).replace(', ', ' '), get('premise')),
    address2: join(get('sublocality_level_2'), get('sublocality_level_1', 'sublocality'), get('neighborhood')),
    city: get('locality') || get('administrative_area_level_3') || get('administrative_area_level_2') || '',
    state: get('administrative_area_level_1') || '',
    postalCode: (get('postal_code') || '').replace(/\s+/g, ''),
    country: get('country') || '',
  };
}

export interface PincodeInfo {
  postalCode: string;
  city: string;
  state: string;
  country: string;
  /** Post office / locality names in this PIN, for suggestions. */
  areas: string[];
}

async function pincodeLookup(pin: string): Promise<PincodeInfo | null> {
  try {
    const data = await getJson(`https://api.postalpincode.in/pincode/${pin}`);
    const first = Array.isArray(data) ? data[0] : null;
    const offices = (first?.Status === 'Success' ? first.PostOffice : null) as { Name: string; District: string; State: string; Country: string }[] | null;
    if (offices?.length) {
      return { postalCode: pin, city: offices[0].District, state: offices[0].State, country: 'India', areas: [...new Set(offices.map(o => o.Name))].slice(0, 30) };
    }
    if (first?.Status === 'Error') return null;
  } catch (err) {
    console.warn(`[geo] India Post lookup for ${pin} failed, trying OpenStreetMap: ${err instanceof Error ? err.message : err}`);
  }
  // India Post's service is sometimes down; OpenStreetMap knows most PIN codes too.
  const wait = lastNominatim + 1100 - Date.now();
  if (wait > 0) await new Promise(r => setTimeout(r, wait));
  lastNominatim = Date.now();
  const results = (await getJson(`https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&countrycodes=in&accept-language=en&postalcode=${pin}`)) as { address?: Record<string, string> }[];
  const a = results?.[0]?.address;
  if (!a) return null;
  return { postalCode: pin, city: a.city || a.town || a.state_district || a.county || '', state: a.state || '', country: 'India', areas: [] };
}

export const geoRouter = Router();

geoRouter.use((req, res, next) => {
  if (!currentCustomer(req)) return void res.status(401).json({ error: 'Please log in again' });
  next();
});
geoRouter.use(ipRateLimit(120));

geoRouter.get('/reverse', async (req, res) => {
  const lat = Number(req.query.lat), lng = Number(req.query.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) return res.status(400).json({ error: 'Bad location' });
  // ~11 m grid: close enough to share a cache entry, never enough to matter for a door.
  const key = `rev:${lat.toFixed(4)},${lng.toFixed(4)}`;
  const googleKey = process.env.GOOGLE_MAPS_API_KEY?.trim();
  try {
    const address = await cached(key, () => (googleKey ? googleReverse(lat, lng, googleKey) : nominatimReverse(lat, lng)));
    res.set('Cache-Control', 'private, max-age=3600').json({ address });
  } catch (err) {
    console.warn(`[geo] reverse lookup failed: ${err instanceof Error ? err.message : err}`);
    res.status(502).json({ error: 'We couldn’t find an address for your location — please type it in' });
  }
});

geoRouter.get('/pincode/:pin', async (req, res) => {
  const pin = String(req.params.pin).replace(/\s+/g, '');
  if (!/^[1-9]\d{5}$/.test(pin)) return res.status(400).json({ error: 'Enter a 6-digit PIN code' });
  try {
    const info = await cached(`pin:${pin}`, () => pincodeLookup(pin));
    if (!info) return res.status(404).json({ error: 'We don’t recognise that PIN code' });
    res.set('Cache-Control', 'private, max-age=86400').json(info);
  } catch (err) {
    console.warn(`[geo] PIN lookup failed: ${err instanceof Error ? err.message : err}`);
    res.status(502).json({ error: 'PIN lookup is unavailable — please type the city and state' });
  }
});
