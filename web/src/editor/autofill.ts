// Auto-fill: lays the customer's photos out across pages 2 → last.
//
// The front cover, the first page (behind the cover) and the back cover are never
// touched. Pages use only the customer-facing layouts in ./layouts: a full-page
// photo, or 2–3 frames (Hero + 2, Three strips, Polaroid trio, Duo tall) over a
// blurred copy of the page's photo, so every page is covered edge to edge.
//
// Photos keep their order (date taken or upload order). How many go on each page
// is chosen by a small dynamic programme over the whole diary: it minimises how
// much photos are cropped or printed soft, aims for a few full-page singles, and
// fits the count to the pages available.

import type { Template } from '@shared/catalog';
import { clampPages, SIZES } from '@shared/pricing';
import { PAGE_W, type DiaryPage, type DiaryProject, type PhotoElement } from '@shared/types';
import type { PhotoMeta } from '../lib/photos';
import { applyLayoutToPage, innerPageCount, newInnerPage, paperBackground } from './factory';
import { coverCrop, frameInner } from './geometry';
import { getLayout, type Layout, type LayoutSlot } from './layouts';

type Metas = Record<string, PhotoMeta>;
type Size = DiaryProject['options']['size'];
export type PhotoOrder = 'date' | 'upload';

export interface AutofillPlan {
  pages: DiaryPage[];
  /** Different photos used in the diary. */
  placed: number;
  /** Photos that didn't fit, even three to a page. */
  leftOver: number;
  /** Pages left with an empty frame because there weren't enough photos. */
  emptyPages: number;
}

const MAX_PER_PAGE = 3;
const MIN_DPI = 150;
/** Share of pages that are single full-page photos, when the photo count allows it. */
const SINGLES_SHARE = 0.25;

const SINGLE = getLayout('single')!;
const DUO = getLayout('duo-tall')!;
const TRIOS = ['hero-duo', 'strips', 'polaroids'].map(key => getLayout(key)!);

/* ——— How well photos suit frames ——— */

type Frame = Pick<LayoutSlot, 'w' | 'h' | 'frame'>;

/** Share of the photo cropped away, plus a penalty if what's left would print soft. */
function misfit(meta: PhotoMeta, slot: Frame, size: Size): number {
  const inner = frameInner(slot.frame ?? 'none', slot.w, slot.h);
  const crop = coverCrop(meta.width, meta.height, inner.w, inner.h, 1, 0, 0);
  const lost = 1 - (crop.width * crop.height) / (meta.width * meta.height);
  const soft = crop.width / ((inner.w / PAGE_W) * SIZES[size].inches[0]) < MIN_DPI;
  return lost + (lost > 0.35 ? 0.5 : 0) + (soft ? 0.6 : 0);
}

function permutations(n: number): number[][] {
  if (n === 0) return [[]];
  return permutations(n - 1).flatMap(p => Array.from({ length: n }, (_, i) => [...p.slice(0, i), n - 1, ...p.slice(i)]));
}
/** Every order of 0–3 photos, worked out once. */
const PERMS = [0, 1, 2, 3].map(permutations);

/** Slot s holds photo order[s] of the group. */
interface Fit { layout: Layout; order: number[]; cost: number }

/** The best way to put this group of photos into a layout, trying every order of photos in its frames. */
function fitLayout(layout: Layout, photos: PhotoMeta[], size: Size): Fit {
  let best: Fit = { layout, order: photos.map((_, i) => i), cost: Infinity };
  for (const order of PERMS[photos.length]) {
    // Small nudge to keep photos in reading order when the fit is otherwise equal.
    const cost = order.reduce((sum, photo, slot) => sum + misfit(photos[photo], layout.slots[slot], size) + Math.abs(slot - photo) * 0.01, 0) / photos.length;
    if (cost < best.cost) best = { layout, order, cost };
  }
  return best;
}

function fitsFor(photos: PhotoMeta[], size: Size): Fit[] {
  if (photos.length === 1) return [fitLayout(SINGLE, photos, size)];
  if (photos.length === 2) return [fitLayout(DUO, photos, size)];
  return TRIOS.map(layout => fitLayout(layout, photos, size));
}

/* ——— Splitting photos across pages ——— */

/**
 * Group sizes (1, 2 or 3) for `total` photos over `pages` pages, in order, with the
 * lowest total misfit. Needs pages ≤ total ≤ pages × 3.
 */
function splitAcrossPages(photos: PhotoMeta[], pages: number, size: Size): Fit[][] {
  const total = photos.length;
  // Singles that still let the rest fit in groups of 2–3: lo ≤ s ≤ hi.
  const lo = Math.max(0, 2 * pages - total);
  const hi = Math.floor((3 * pages - total) / 2);
  const target = Math.min(hi, Math.max(lo, Math.max(hi >= 1 ? 1 : 0, Math.round(pages * SINGLES_SHARE))));

  const cache = new Map<string, Fit[]>();
  const fitsAt = (start: number, count: number) => {
    const key = `${start}:${count}`;
    let fits = cache.get(key);
    if (!fits) cache.set(key, (fits = fitsFor(photos.slice(start, start + count), size)));
    return fits;
  };
  const bestCost = (start: number, count: number) => Math.min(...fitsAt(start, count).map(f => f.cost));

  // State: photos placed so far + singles used → lowest cost. One map per page.
  const key = (end: number, singles: number) => end * 1000 + singles;
  let layer = new Map<number, number>([[key(0, 0), 0]]);
  const back: Map<number, number>[] = [];
  for (let page = 0; page < pages; page++) {
    const pagesAfter = pages - page - 1;
    const next = new Map<number, number>();
    const from = new Map<number, number>();
    for (const [state, soFar] of layer) {
      const start = Math.floor(state / 1000), singles = state % 1000;
      for (let count = 1; count <= MAX_PER_PAGE; count++) {
        const end = start + count;
        const remaining = total - end;
        if (remaining < pagesAfter || remaining > pagesAfter * MAX_PER_PAGE) continue;
        const s = singles + (count === 1 ? 1 : 0);
        if (s > hi) continue;
        const k = key(end, s);
        const cost = soFar + bestCost(start, count);
        if (cost < (next.get(k) ?? Infinity)) { next.set(k, cost); from.set(k, state); }
      }
    }
    layer = next;
    back.push(from);
  }

  // Pick the end state closest to the target number of singles, weighed against fit.
  let bestState = -1, best = Infinity;
  for (const [state, cost] of layer) {
    if (Math.floor(state / 1000) !== total) continue;
    const score = cost + 0.35 * Math.abs((state % 1000) - target);
    if (score < best) { best = score; bestState = state; }
  }

  const groups: [number, number][] = [];
  for (let page = pages - 1, state = bestState; page >= 0; page--) {
    const prev = back[page].get(state)!;
    groups.unshift([Math.floor(prev / 1000), Math.floor(state / 1000) - Math.floor(prev / 1000)]);
    state = prev;
  }
  return groups.map(([start, count]) => fitsAt(start, count));
}

/* ——— Placing photos ——— */

/** Puts a photo in a frame. Tall photos keep more of their top, where faces usually are. */
function place(el: PhotoElement, meta: PhotoMeta): PhotoElement {
  const inner = frameInner(el.frame, el.width, el.height);
  const tall = meta.height > meta.width && meta.width / meta.height < inner.w / inner.h;
  return { ...el, photoId: meta.id, zoom: 1, panX: 0, panY: tall ? -0.35 : 0 };
}

/** Takes the best match from the next few photos, so they stay roughly in order. */
function takeBest(queue: PhotoMeta[], slot: Frame, size: Size): PhotoMeta | undefined {
  let best = 0;
  let bestScore = Infinity;
  queue.slice(0, 4).forEach((meta, i) => {
    const score = misfit(meta, slot, size) + i * 0.03;
    if (score < bestScore) { best = i; bestScore = score; }
  });
  return queue.splice(best, 1)[0];
}

/* ——— Pages ——— */

/** Photos that can be placed, in the chosen order. */
export function orderedPhotos(project: DiaryProject, metas: Metas, order: PhotoOrder): PhotoMeta[] {
  const photos = [...new Set(project.photoIds)].map(id => metas[id]).filter((m): m is PhotoMeta => Boolean(m));
  if (order === 'upload') return photos;
  // Undated photos (screenshots, chat downloads) stay with the photo uploaded just before them.
  let last = photos.find(p => p.takenAt !== undefined)?.takenAt ?? 0;
  return photos
    .map(photo => ({ photo, at: (last = photo.takenAt ?? last) }))
    .sort((a, b) => a.at - b.at)
    .map(x => x.photo);
}

/** Page-count choices: keep the current count, or add pages so photos have more room. */
export function pageChoices(project: DiaryProject, photoCount: number) {
  const keep = clampPages(innerPageCount(project));
  // Pages 2 → last are filled; roughly two photos a page leaves room for full-page singles.
  const roomy = clampPages(Math.ceil(photoCount / 2) + 1);
  return { keep, roomy: roomy > keep ? roomy : null, fits: photoCount <= (keep - 1) * MAX_PER_PAGE };
}

/** Sample text from starter pages, old and new: replacing it loses nothing the customer wrote. */
const SAMPLE_TEXTS = new Set([
  'best day ever!', 'little moments', 'Wandering', 'THREE STREETS · ONE AFTERNOON', 'Greetings from…',
  'Wish you were here. Weather perfect, food even better.', 'little things to remember ✎',
  'Notes', 'Favourite places', 'Best bites', 'Funny moments', 'Worth remembering',
]);

/** The pages auto-fill may change: the inner pages after the first one. */
const fillable = (project: DiaryProject) => project.pages.filter(p => p.kind === 'inner').slice(1);

/** Whether rearranging would replace something the customer added on pages 2 → last. */
export function hasCustomPages(project: DiaryProject): boolean {
  return fillable(project).some(p => p.elements.some(el => (el.type === 'photo' ? Boolean(el.photoId) : el.type === 'text' ? !SAMPLE_TEXTS.has(el.text) : true)));
}

const usedPhotoIds = (pages: DiaryPage[]) =>
  new Set(pages.flatMap(p => p.elements).flatMap(el => (el.type === 'photo' && el.photoId ? [el.photoId] : [])));

/** Fills only empty frames on pages 2 → last with unused photos, keeping every page as it is. */
export function fillEmptyFrames(project: DiaryProject, metas: Metas, order: PhotoOrder = 'date'): { pages: DiaryPage[]; placed: number } {
  const used = usedPhotoIds(project.pages);
  const queue = orderedPhotos(project, metas, order).filter(p => !used.has(p.id));
  const before = queue.length;
  const editable = new Set(fillable(project).map(p => p.id));
  const pages = project.pages.map(page => {
    if (!editable.has(page.id)) return page;
    return {
      ...page,
      elements: page.elements.map(el => {
        if (el.type !== 'photo' || el.photoId) return el;
        const meta = takeBest(queue, { w: el.width, h: el.height, frame: el.frame }, project.options.size);
        return meta ? place(el, meta) : el;
      }),
    };
  });
  return { pages, placed: before - queue.length };
}

/** Lays every page from 2 → last out around the photos. Doesn't change the project itself. */
export function planAutofill(project: DiaryProject, metas: Metas, tpl: Template, options: { pages: number; order: PhotoOrder }): AutofillPlan {
  const { size } = project.options;
  const inner = project.pages.filter(p => p.kind === 'inner');
  const [first, ...rest] = inner;
  const fixed = project.pages.filter(p => p.kind !== 'inner');

  // Photos already on the cover, the first page or the back stay there and aren't repeated inside.
  const kept = usedPhotoIds([...fixed, ...(first ? [first] : [])]);
  let queue = orderedPhotos(project, metas, options.order).filter(p => !kept.has(p.id));

  const pageCount = Math.max(clampPages(options.pages), clampPages(inner.length)) - (first ? 1 : 0);

  // Too many photos even at three a page: leave some out evenly, so no part of the trip disappears.
  const capacity = pageCount * MAX_PER_PAGE;
  const leftOver = Math.max(0, queue.length - capacity);
  if (leftOver) {
    const all = queue;
    queue = Array.from({ length: capacity }, (_, i) => all[Math.floor((i * all.length) / capacity)]);
  }

  // With at least one photo per page, split them; with fewer, every photo gets its own page.
  const groups: Fit[][] = queue.length >= pageCount
    ? splitAcrossPages(queue, pageCount, size)
    : queue.map(meta => [fitLayout(SINGLE, [meta], size)]);

  const pages: DiaryPage[] = [];
  const recent: string[] = [];
  let start = 0;
  for (let i = 0; i < pageCount; i++) {
    const id = (rest[i] ?? newInnerPage(tpl)).id;
    const fits = groups[i];
    if (!fits) {
      // Not enough photos for this page: one full-page frame, ready for a photo.
      pages.push(applyLayoutToPage({ id, kind: 'inner', background: paperBackground(tpl), elements: [] }, SINGLE, tpl, false));
      continue;
    }
    // Among equally good layouts, avoid repeating the last two.
    const score = (fit: Fit) => fit.cost + (recent[0] === fit.layout.key ? 0.25 : recent.includes(fit.layout.key) ? 0.1 : 0);
    const { layout, order } = fits.reduce((best, fit) => (score(fit) < score(best) ? fit : best));
    if (layout.slots.length === 3) { recent.unshift(layout.key); recent.length = Math.min(recent.length, 2); }

    const page = applyLayoutToPage({ id, kind: 'inner', background: paperBackground(tpl), elements: [] }, layout, tpl, false);
    page.elements = page.elements.map((el, slot) => (el.type === 'photo' ? place(el, queue[start + order[slot]]) : el));
    start += order.length;
    pages.push(page);
  }

  return {
    pages: [
      ...project.pages.filter(p => p.kind === 'cover'),
      ...(first ? [first] : []),
      ...pages,
      ...project.pages.filter(p => p.kind === 'back'),
    ],
    placed: queue.length,
    leftOver,
    emptyPages: Math.max(0, pageCount - groups.length),
  };
}
