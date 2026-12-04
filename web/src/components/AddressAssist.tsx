// Delivery-address helpers shared by checkout and the account page:
// "use my current location", PIN code → city & state, and suggestion lists.

import { useEffect, useRef, useState } from 'react';
import { api, ApiError } from '../lib/api';
import { citiesFor, countryNames, INDIA_STATES, isIndia } from '../lib/places';
import './AddressAssist.css';

export interface AddressFields {
  address1: string;
  address2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

/** `list` ids to put on the matching inputs. */
export const ADDRESS_LISTS = { address2: 'aa-areas', city: 'aa-cities', state: 'aa-states', country: 'aa-countries' } as const;

/**
 * The location button, the PIN code note and the suggestion lists, for the form to place.
 * `apply` receives only the fields that were found; the form merges them.
 */
export function useAddressAssist(value: AddressFields, apply: (patch: Partial<AddressFields>) => void) {
  const [locating, setLocating] = useState(false);
  const [message, setMessage] = useState<{ tone: 'ok' | 'error'; text: string } | null>(null);
  const [areas, setAreas] = useState<string[]>([]);
  const [pinNote, setPinNote] = useState<{ tone: 'ok' | 'error'; text: string } | null>(null);
  const applyRef = useRef(apply);
  applyRef.current = apply;
  // The PIN the form had when it opened isn't a change the customer made, so it doesn't overwrite anything.
  const lastPin = useRef(value.postalCode.trim());

  const locate = () => {
    if (!('geolocation' in navigator)) {
      setMessage({ tone: 'error', text: 'This browser can’t share your location — please type the address.' });
      return;
    }
    setLocating(true);
    setMessage(null);
    navigator.geolocation.getCurrentPosition(
      async pos => {
        try {
          const { address } = await api.reverseGeocode(pos.coords.latitude, pos.coords.longitude);
          const found = Object.fromEntries(Object.entries(address).filter(([, v]) => v)) as Partial<AddressFields>;
          lastPin.current = found.postalCode ?? lastPin.current;
          applyRef.current(found);
          setMessage({ tone: 'ok', text: 'Filled in from your location — please check it, and add your house or flat number.' });
        } catch (err) {
          setMessage({ tone: 'error', text: err instanceof ApiError ? err.message : 'We couldn’t look up your location — please type the address.' });
        } finally {
          setLocating(false);
        }
      },
      err => {
        setLocating(false);
        setMessage({
          tone: 'error',
          text: err.code === err.PERMISSION_DENIED
            ? 'Location access is blocked. Allow it in your browser’s site settings, or type the address.'
            : 'We couldn’t get your location — please type the address.',
        });
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 },
    );
  };

  // A new Indian PIN code fills in the city and state, and suggests local areas.
  const pin = value.postalCode.replace(/\s+/g, '');
  const india = isIndia(value.country);
  useEffect(() => {
    if (!india || !/^[1-9]\d{5}$/.test(pin)) { setPinNote(null); return; }
    if (pin === lastPin.current && pinNote) return;
    const changed = pin !== lastPin.current;
    let live = true;
    const timer = setTimeout(async () => {
      try {
        const info = await api.pincode(pin);
        if (!live) return;
        setAreas(info.areas);
        setPinNote({ tone: 'ok', text: `${info.city}, ${info.state}` });
        if (changed) {
          lastPin.current = pin;
          applyRef.current({ city: info.city, state: info.state, country: 'India' });
        }
      } catch (err) {
        if (!live) return;
        setAreas([]);
        setPinNote(err instanceof ApiError && err.status === 404 ? { tone: 'error', text: 'We don’t recognise this PIN code — please check it.' } : null);
      }
    }, 350);
    return () => { live = false; clearTimeout(timer); };
  }, [pin, india]); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    locate: (
      <div className="aa-locate form-grid__full">
        <button type="button" className="btn btn--sm btn--white" onClick={locate} disabled={locating}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
            <circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
          </svg>
          {locating ? 'Finding you…' : 'Use my current location'}
        </button>
        {message && <span className={`aa-note aa-note--${message.tone}`} role="status">{message.text}</span>}
      </div>
    ),
    pinNote: pinNote && <span className={`aa-pin aa-note aa-note--${pinNote.tone}`} role="status">{pinNote.tone === 'ok' ? `✓ ${pinNote.text}` : pinNote.text}</span>,
    lists: (
      <>
      <datalist id={ADDRESS_LISTS.address2}>{areas.map(a => <option key={a} value={a} />)}</datalist>
      <datalist id={ADDRESS_LISTS.city}>{(india ? citiesFor(value.state) : []).map(c => <option key={c} value={c} />)}</datalist>
      <datalist id={ADDRESS_LISTS.state}>{(india ? INDIA_STATES : []).map(s => <option key={s} value={s} />)}</datalist>
      <datalist id={ADDRESS_LISTS.country}>{countryNames().map(c => <option key={c} value={c} />)}</datalist>
      </>
    ),
  };
}
