import type { FrameStyle } from '@shared/types';

export interface LayoutSlot {
  x: number;
  y: number;
  w: number;
  h: number;
  rotation?: number;
  frame?: FrameStyle;
}

export interface LayoutText {
  x: number;
  y: number;
  w: number;
  role: 'title' | 'body' | 'hand' | 'label';
  text: string;
  align?: 'left' | 'center' | 'right';
  rotation?: number;
}

export interface Layout {
  key: string;
  name: string;
  slots: LayoutSlot[];
  texts?: LayoutText[];
}

// The page layouts customers pick from, and the only ones auto-fill uses.
// Every layout covers the whole page: a full-bleed photo, or frames over a
// softly blurred copy of the page's main photo (see Background.photoBlur), so
// paper never shows at the edges.
const M = 40, G = 22;
const halfW = (900 - 2 * M - G) / 2; // 399

export const LAYOUTS: Layout[] = [
  { key: 'single', name: 'Full page', slots: [{ x: 0, y: 0, w: 900, h: 1200 }] },
  {
    key: 'hero-duo', name: 'Hero + 2',
    slots: [
      { x: M, y: M, w: 900 - 2 * M, h: 680, frame: 'border' },
      { x: M, y: M + 680 + G, w: halfW, h: 1200 - 2 * M - 680 - G, frame: 'border' },
      { x: M + halfW + G, y: M + 680 + G, w: halfW, h: 1200 - 2 * M - 680 - G, frame: 'border' },
    ],
  },
  {
    key: 'strips', name: 'Three strips',
    slots: [0, 1, 2].map(i => ({ x: M, y: M + i * ((1200 - 2 * M - 2 * G) / 3 + G), w: 900 - 2 * M, h: (1200 - 2 * M - 2 * G) / 3, frame: 'border' as FrameStyle })),
  },
  {
    key: 'polaroids', name: 'Polaroid trio',
    slots: [
      { x: 70, y: 70, w: 430, h: 510, rotation: -5, frame: 'polaroid' },
      { x: 410, y: 330, w: 430, h: 510, rotation: 4, frame: 'polaroid' },
      { x: 95, y: 640, w: 430, h: 510, rotation: -2, frame: 'polaroid' },
    ],
  },
  {
    key: 'duo-tall', name: 'Duo tall',
    slots: [{ x: M, y: M, w: halfW, h: 1200 - 2 * M, frame: 'border' }, { x: M + halfW + G, y: M, w: halfW, h: 1200 - 2 * M, frame: 'border' }],
  },
];

/** Whether a layout's frames sit on a blurred photo (anything but a full-page photo). */
export const usesBlurredBackground = (layout: Layout) => layout.slots.length > 1 || layout.slots.some(s => s.x > 0 || s.y > 0 || s.w < 900 || s.h < 1200);

export const getLayout = (key: string) => LAYOUTS.find(l => l.key === key);
