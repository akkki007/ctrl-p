// Softly blurred page backgrounds made from a photo.
//
// Canvas `filter: blur()` isn't available in every browser (older Safari), so the
// blur comes from scaling: the photo is drawn very small and enlarged again in
// steps with smoothing on, which gives an even, Gaussian-looking softness on
// every device. The result is the page's 3:4 shape and is cached per image.

import { PAGE_H, PAGE_W } from '@shared/types';

const cache = new WeakMap<HTMLImageElement, HTMLCanvasElement>();

/** How small the photo is drawn before enlarging. Smaller = blurrier. */
const BASE_W = 60;
const STEPS = [150, 360, PAGE_W / 2];

function canvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = Math.round(w);
  c.height = Math.round(h);
  return c;
}

export function blurredBackground(img: HTMLImageElement): HTMLCanvasElement {
  const hit = cache.get(img);
  if (hit) return hit;

  // Cover-crop the photo to the page shape.
  const pageRatio = PAGE_W / PAGE_H;
  const iw = img.naturalWidth, ih = img.naturalHeight;
  const crop = iw / ih > pageRatio ? { w: ih * pageRatio, h: ih } : { w: iw, h: iw / pageRatio };
  const sx = (iw - crop.w) / 2, sy = (ih - crop.h) / 2;

  let current = canvas(BASE_W, BASE_W / pageRatio);
  let ctx = current.getContext('2d')!;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, sx, sy, crop.w, crop.h, 0, 0, current.width, current.height);

  for (const w of STEPS) {
    const next = canvas(w, w / pageRatio);
    ctx = next.getContext('2d')!;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(current, 0, 0, next.width, next.height);
    current = next;
  }
  cache.set(img, current);
  return current;
}
