import type { FrameStyle } from '@shared/types';

/** The part of a photo that shows when it covers a frame. Negative panY moves towards the top. */
export function coverCrop(iw: number, ih: number, tw: number, th: number, zoom: number, panX: number, panY: number) {
  const scale = Math.max(tw / iw, th / ih) * Math.max(1, zoom);
  const cw = tw / scale, ch = th / scale;
  const maxX = (iw - cw) / 2, maxY = (ih - ch) / 2;
  const cx = iw / 2 + panX * maxX, cy = ih / 2 + panY * maxY;
  return { x: cx - cw / 2, y: cy - ch / 2, width: cw, height: ch };
}

/** The photo area inside a frame, after borders. */
export function frameInner(frame: FrameStyle, w: number, h: number) {
  const s = Math.min(w, h);
  switch (frame) {
    case 'border': { const p = s * 0.04; return { x: p, y: p, w: w - 2 * p, h: h - 2 * p }; }
    case 'polaroid': { const p = s * 0.05; return { x: p, y: p, w: w - 2 * p, h: h - p - Math.max(p * 2.6, h * 0.15) }; }
    case 'stamp': { const p = s * 0.075; return { x: p, y: p, w: w - 2 * p, h: h - 2 * p }; }
    case 'film': return { x: w * 0.03, y: h * 0.14, w: w * 0.94, h: h * 0.72 };
    case 'tape': { const p = s * 0.022; return { x: p, y: p, w: w - 2 * p, h: h - 2 * p }; }
    default: return { x: 0, y: 0, w, h };
  }
}
