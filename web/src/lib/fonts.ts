import { useEffect, useState } from 'react';

export interface EditorFont {
  family: string;
  label: string;
  query: string;
  category: 'display' | 'sans' | 'serif' | 'hand' | 'mono';
  bold?: boolean;
  italic?: boolean;
}

export const EDITOR_FONTS: EditorFont[] = [
  { family: 'Space Grotesk', label: 'Space Grotesk', query: 'Space+Grotesk:wght@400;700', category: 'sans', bold: true },
  { family: 'Bebas Neue', label: 'Bebas Neue', query: 'Bebas+Neue', category: 'display' },
  { family: 'Abril Fatface', label: 'Abril Fatface', query: 'Abril+Fatface', category: 'display' },
  { family: 'Shrikhand', label: 'Shrikhand', query: 'Shrikhand', category: 'display' },
  { family: 'Alfa Slab One', label: 'Alfa Slab One', query: 'Alfa+Slab+One', category: 'display' },
  { family: 'Knewave', label: 'Knewave', query: 'Knewave', category: 'display' },
  { family: 'Sancreek', label: 'Sancreek', query: 'Sancreek', category: 'display' },
  { family: 'Kavoon', label: 'Kavoon', query: 'Kavoon', category: 'display' },
  { family: 'Chonburi', label: 'Chonburi', query: 'Chonburi', category: 'display' },
  { family: 'Cinzel Decorative', label: 'Cinzel Decorative', query: 'Cinzel+Decorative:wght@700', category: 'display' },
  { family: 'Playfair Display', label: 'Playfair Display', query: 'Playfair+Display:ital,wght@0,400;0,700;1,400;1,700', category: 'serif', bold: true, italic: true },
  { family: 'DM Serif Display', label: 'DM Serif Display', query: 'DM+Serif+Display:ital@0;1', category: 'serif', italic: true },
  { family: 'Caveat Brush', label: 'Caveat Brush', query: 'Caveat+Brush', category: 'hand' },
  { family: 'Kalam', label: 'Kalam', query: 'Kalam:wght@400;700', category: 'hand', bold: true },
  { family: 'Yellowtail', label: 'Yellowtail', query: 'Yellowtail', category: 'hand' },
  { family: 'Permanent Marker', label: 'Permanent Marker', query: 'Permanent+Marker', category: 'hand' },
  { family: 'Courier Prime', label: 'Courier Prime', query: 'Courier+Prime:ital,wght@0,400;0,700;1,400', category: 'mono', bold: true, italic: true },
];

/**
 * Title fonts that match a single cover. Each one loads only for diaries that use it,
 * so adding covers doesn't slow the editor down for everyone.
 */
const COVER_FONTS: Record<string, string> = {
  'Elsie Swash Caps': 'Elsie+Swash+Caps:wght@900',
  'Rozha One': 'Rozha+One',
  'Bowlby One': 'Bowlby+One',
  'Yatra One': 'Yatra+One',
  Limelight: 'Limelight',
  'Berkshire Swash': 'Berkshire+Swash',
  Chango: 'Chango',
  Mogra: 'Mogra',
  Sail: 'Sail',
  'Dela Gothic One': 'Dela+Gothic+One',
  Ribeye: 'Ribeye',
  'Kumar One': 'Kumar+One',
  Caprasimo: 'Caprasimo',
  'Oleo Script Swash Caps': 'Oleo+Script+Swash+Caps:wght@700',
  Ultra: 'Ultra',
  'Yeseva One': 'Yeseva+One',
  Galada: 'Galada',
  Righteous: 'Righteous',
  'Sansita Swashed': 'Sansita+Swashed:wght@800',
  Rakkas: 'Rakkas',
  'Lilita One': 'Lilita+One',
  Amita: 'Amita:wght@700',
  Arima: 'Arima:wght@700',
  'Great Vibes': 'Great+Vibes',
  Tillana: 'Tillana:wght@800',
  'Lily Script One': 'Lily+Script+One',
};

export const isCoverFont = (family: string) => family in COVER_FONTS;

const coverFontLoads = new Map<string, Promise<void>>();

function loadCoverFont(family: string): Promise<void> {
  const query = COVER_FONTS[family];
  if (!query) return Promise.resolve();
  let load = coverFontLoads.get(family);
  if (!load) {
    load = new Promise<void>(resolve => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = `https://fonts.googleapis.com/css2?family=${query}&display=block`;
      // Forget a failed or slow load so the next render (e.g. the print files) tries again.
      const giveUp = () => { coverFontLoads.delete(family); resolve(); };
      const timer = setTimeout(giveUp, 4000);
      link.onload = () => {
        document.fonts.load(`40px "${family}"`).then(() => { clearTimeout(timer); resolve(); }, () => { clearTimeout(timer); giveUp(); });
      };
      link.onerror = () => { clearTimeout(timer); link.remove(); giveUp(); };
      document.head.appendChild(link);
    });
    coverFontLoads.set(family, load);
  }
  return load;
}

/** Loads the editor fonts, plus any cover fonts among `families`. */
export const loadFonts = (families: string[]): Promise<unknown> =>
  Promise.all([loadEditorFonts(), ...families.map(loadCoverFont)]);

let injected: Promise<void> | null = null;

/** Injects the editor font stylesheet once and waits for faces to be usable (max ~4s). */
export function loadEditorFonts(): Promise<void> {
  if (injected) return injected;
  injected = new Promise<void>(resolve => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?${EDITOR_FONTS.map(f => `family=${f.query}`).join('&')}&display=block`;
    const done = () => {
      const loads = EDITOR_FONTS.flatMap(f => {
        const faces = [`40px "${f.family}"`];
        if (f.bold) faces.push(`bold 40px "${f.family}"`);
        if (f.italic) faces.push(`italic 40px "${f.family}"`);
        return faces.map(face => document.fonts.load(face).catch(() => []));
      });
      Promise.race([Promise.all(loads), new Promise(r => setTimeout(r, 4000))]).then(() => resolve());
    };
    link.onload = done;
    link.onerror = () => resolve();
    document.head.appendChild(link);
  });
  return injected;
}

/** True once the editor fonts and the diary's own title font are ready to draw. */
export function useEditorFonts(displayFont: string) {
  const [readyFor, setReadyFor] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    loadFonts([displayFont]).then(() => alive && setReadyFor(displayFont));
    return () => { alive = false; };
  }, [displayFont]);
  return readyFor === displayFont;
}
