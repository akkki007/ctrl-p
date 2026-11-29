import type { Template } from '@shared/catalog';
import { clampPages, SIZES } from '@shared/pricing';
import { PAGE_H, PAGE_W, type BackgroundPattern, type DiaryPage, type DiaryProject, type PhotoElement } from '@shared/types';
import type { PhotoMeta } from '../lib/photos';
import { applyLayoutToPage, innerPageCount, makeText, newInnerPage, paperBackground, textRole } from './factory';
import { coverCrop, frameInner } from './geometry';
import { LAYOUTS, type Layout, type LayoutSlot } from './layouts';

type Metas = Record<string, PhotoMeta>;
type Size = DiaryProject['options']['size'];
export type PhotoOrder = 'date' | 'upload';

export interface AutofillPlan {
  pages: DiaryPage[];
  /** Different photos used in the diary. */
  placed: number;
  /** Photos that didn't fit. */
  leftOver: number;
  /** Pages left for handwriting because there weren't enough photos. */
  writingPages: number;
}

const MAX_PER_PAGE = 6;
const ROOMY_PER_PAGE = 3;
const MIN_DPI = 150;
/** The most of a photo that auto-fill may crop when it sets the frame's size. */
const MAX_CROP = 0.1;

/* ——— Matching photos to frames ——— */

type Frame = Pick<LayoutSlot, 'w' | 'h' | 'frame'>;
const frameOf = (el: PhotoElement): Frame => ({ w: el.width, h: el.height, frame: el.frame });

/** The share of a photo cropped away, and whether what's left would print soft. */
function check(meta: PhotoMeta, slot: Frame, size: Size) {
  const inner = frameInner(slot.frame ?? 'none', slot.w, slot.h);
  const crop = coverCrop(meta.width, meta.height, inner.w, inner.h, 1, 0, 0);
  return {
    lost: 1 - (crop.width * crop.height) / (meta.width * meta.height),
    soft: crop.width / ((inner.w / PAGE_W) * SIZES[size].inches[0]) < MIN_DPI,
  };
}

/** How badly a photo suits a frame whose size can't change. */
function misfit(meta: PhotoMeta, slot: Frame, size: Size): number {
  const { lost, soft } = check(meta, slot, size);
  const cornersLost = slot.frame === 'circle' ? 0.12 : slot.frame === 'arch' ? 0.05 : 0;
  return lost + cornersLost + (lost > 0.35 ? 0.5 : 0) + (soft ? 0.6 : 0);
}

/** Narrows or shortens a frame, only as much as needed to keep cropping within MAX_CROP. */
function shrinkToPhoto({ w, h, frame }: Frame, meta: PhotoMeta): { w: number; h: number } {
  const ratio = meta.width / meta.height;
  const shapeOf = (fw: number, fh: number) => { const inner = frameInner(frame ?? 'none', fw, fh); return inner.w / inner.h; };
  const shape = shapeOf(w, h);
  if (1 - Math.min(shape / ratio, ratio / shape) <= MAX_CROP) return { w, h };

  const tooTall = shape < ratio;
  const target = tooTall ? ratio * (1 - MAX_CROP) : ratio / (1 - MAX_CROP);
  const scaled = (k: number) => (tooTall ? { w, h: h * k } : { w: w * k, h });
  let low = 0, high = 1;
  for (let i = 0; i < 16; i++) {
    const mid = (low + high) / 2;
    const next = scaled(mid);
    const now = shapeOf(next.w, next.h);
    if (tooTall ? now < target : now > target) high = mid;
    else low = mid;
  }
  return scaled(low);
}

/** Where a resized frame goes to keep its centre. Frames rotate around their top-left corner. */
function keepCentre(x: number, y: number, rotation: number, dw: number, dh: number) {
  const turn = (rotation * Math.PI) / 180;
  return {
    x: x + (dw * Math.cos(turn) - dh * Math.sin(turn)) / 2,
    y: y + (dw * Math.sin(turn) + dh * Math.cos(turn)) / 2,
  };
}

/* ——— Layouts made from the photos' shapes ——— */

const MARGIN = 60, GAP = 24;
const AREA_W = PAGE_W - 2 * MARGIN, AREA_H = PAGE_H - 2 * MARGIN;

/** Rows and columns inside each other. A number is a photo's position in the group. */
type Tree = number | { row: boolean; kids: Tree[] };

/** Every way to arrange photos start…end-1 in rows or columns while keeping their order. */
function treesFor(start: number, end: number, row: boolean): Tree[] {
  if (end - start === 1) return [start];
  const split = (from: number): Tree[][] => {
    if (from === end) return [[]];
    const result: Tree[][] = [];
    for (let to = from + 1; to <= end; to++) {
      if (from === start && to === end) continue; // A row or column needs at least two parts.
      const rest = split(to);
      for (const kid of treesFor(from, to, !row)) for (const kids of rest) result.push([kid, ...kids]);
    }
    return result;
  };
  return split(start).map(kids => ({ row, kids }));
}

const treeKey = (tree: Tree): string => (typeof tree === 'number' ? 'p' : `${tree.row ? 'r' : 'c'}(${tree.kids.map(treeKey).join('')})`);

const TREES = Array.from({ length: MAX_PER_PAGE + 1 }, (_, n) =>
  (n === 0 ? [] : n === 1 ? treesFor(0, 1, true) : [...treesFor(0, n, true), ...treesFor(0, n, false)]).map(tree => ({ tree, key: `auto-${treeKey(tree)}` })),
);

/** A tree with its photos' shapes applied. At any width, its height is a × width + b. */
interface Block { a: number; b: number; row: boolean; kids: Block[] }

function measure(tree: Tree, ratios: number[], stretch: number): Block {
  if (typeof tree === 'number') return { a: 1 / (ratios[tree] * stretch), b: 0, row: false, kids: [] };
  const kids = tree.kids.map(kid => measure(kid, ratios, stretch));
  const gaps = GAP * (kids.length - 1);
  let a = 0, b = 0;
  if (!tree.row) {
    for (const kid of kids) { a += kid.a; b += kid.b; }
    return { a, b: b + gaps, row: false, kids };
  }
  // Everything in a row has the same height, and the widths add up to the row's width.
  for (const kid of kids) { a += 1 / kid.a; b += kid.b / kid.a; }
  return { a: 1 / a, b: (b - gaps) / a, row: true, kids };
}

function positionBlock(block: Block, x: number, y: number, w: number, h: number, out: LayoutSlot[]) {
  if (!block.kids.length) { out.push({ x, y, w, h }); return; }
  for (const kid of block.kids) {
    const kw = block.row ? (h - kid.b) / kid.a : w;
    const kh = block.row ? h : kid.a * w + kid.b;
    positionBlock(kid, x, y, kw, kh, out);
    if (block.row) x += kw + GAP;
    else y += kh + GAP;
  }
}

/**
 * Sizes a tree's frames to match its photos, centred on the page. Photos aren't cropped unless
 * cropping within MAX_CROP lets them fill the whole page area. Null if the photos can't fit this way.
 */
function slotsFromTree(tree: Tree, ratios: number[]): LayoutSlot[] | null {
  const heightOf = (block: Block) => block.a * AREA_W + block.b;
  let block = measure(tree, ratios, 1);
  const tooShort = heightOf(block) < AREA_H;
  const limit = tooShort ? 1 - MAX_CROP : 1 / (1 - MAX_CROP); // Below 1 makes frames taller.
  const atLimit = heightOf(measure(tree, ratios, limit));
  if (tooShort ? atLimit >= AREA_H : atLimit <= AREA_H) {
    let near = 1, far = limit;
    for (let i = 0; i < 12; i++) {
      const mid = (near + far) / 2;
      if (heightOf(measure(tree, ratios, mid)) < AREA_H === tooShort) near = mid;
      else far = mid;
    }
    block = measure(tree, ratios, far);
  }

  const h = Math.min(AREA_H, heightOf(block));
  const w = h < AREA_H ? AREA_W : Math.min(AREA_W, (AREA_H - block.b) / block.a);
  const slots: LayoutSlot[] = [];
  positionBlock(block, (PAGE_W - w) / 2, (PAGE_H - h) / 2, w, h, slots);
  return slots.every(s => s.w > 0 && s.h > 0) ? slots : null;
}

const GENERATED_KEPT = 6;

function generatedFits(photos: PhotoMeta[], size: Size): Fit[] {
  const ratios = photos.map(p => p.width / p.height);
  const order = photos.map((_, i) => i);
  const fits: Fit[] = [];
  for (const { tree, key } of TREES[photos.length]) {
    const slots = slotsFromTree(tree, ratios);
    if (!slots) continue;
    const areas = slots.map(s => s.w * s.h);
    const covered = areas.reduce((sum, area) => sum + area, 0);
    const smallest = (Math.min(...areas) * areas.length) / covered; // 1 when all photos are the same size.
    const shortest = Math.min(...slots.map(s => Math.min(s.w, s.h)));
    let cost = 0.7 * (1 - covered / (AREA_W * AREA_H)) + 0.6 * Math.max(0, 0.6 - smallest) + Math.max(0, 1 - shortest / 180);
    slots.forEach((slot, i) => {
      const { lost, soft } = check(photos[i], slot, size);
      cost += lost / slots.length + (soft ? 0.6 : 0);
    });
    fits.push({ layout: { key, name: 'Auto', slots }, order, cost });
  }
  return fits.sort((a, b) => a.cost - b.cost).slice(0, GENERATED_KEPT);
}

/* ——— Decorated layouts, for variety ——— */

/** Sample captions would be printed, so they're left out and the photos are centred instead. */
function withoutTexts(layout: Layout): Layout {
  if (!layout.texts) return layout;
  const top = Math.min(...layout.slots.map(s => s.y));
  const bottom = Math.max(...layout.slots.map(s => s.y + s.h));
  const shift = Math.round((PAGE_H - top - bottom) / 2);
  return { ...layout, texts: undefined, slots: layout.slots.map(s => ({ ...s, y: s.y + shift })) };
}

/** Only layouts that don't hide parts of photos: no overlaps, circles or arches. */
const DECORATED = ([
  ...LAYOUTS.filter(l => ['full-bleed', 'polaroid', 'journal', 'postcard', 'film'].includes(l.key)),
  { key: 'auto-polaroid-duo', name: 'Two polaroids', slots: [{ x: 70, y: 70, w: 430, h: 500, rotation: -4, frame: 'polaroid' }, { x: 400, y: 630, w: 430, h: 500, rotation: 4, frame: 'polaroid' }] },
  {
    key: 'auto-stamps', name: 'Stamp album',
    slots: [
      { x: 85, y: 125, w: 330, h: 420, rotation: -4, frame: 'stamp' },
      { x: 495, y: 95, w: 330, h: 420, rotation: 3, frame: 'stamp' },
      { x: 95, y: 650, w: 330, h: 420, rotation: 2, frame: 'stamp' },
      { x: 480, y: 660, w: 330, h: 420, rotation: -3, frame: 'stamp' },
    ],
  },
  {
    key: 'auto-polaroid-trio', name: 'Three polaroids',
    slots: [
      { x: 70, y: 100, w: 360, h: 440, rotation: -4, frame: 'polaroid' },
      { x: 470, y: 380, w: 360, h: 440, rotation: 3, frame: 'polaroid' },
      { x: 70, y: 660, w: 360, h: 440, rotation: -2, frame: 'polaroid' },
    ],
  },
] satisfies Layout[] as Layout[]).map(withoutTexts);

function permutations(n: number): number[][] {
  if (n === 0) return [[]];
  return permutations(n - 1).flatMap(p => Array.from({ length: n }, (_, i) => [...p.slice(0, i), n - 1, ...p.slice(i)]));
}

/** Decorated layouts, with each frame resized to suit the photo in it. */
function decoratedFits(photos: PhotoMeta[], size: Size): Fit[] {
  const n = photos.length;
  return DECORATED.filter(l => l.slots.length === n).flatMap(layout => {
    const options = layout.slots.map(slot => photos.map(meta => {
      const { w, h } = shrinkToPhoto(slot, meta);
      const { lost, soft } = check(meta, { ...slot, w, h }, size);
      const shrunk = 1 - (w * h) / (slot.w * slot.h);
      return { slot: { ...slot, ...keepCentre(slot.x, slot.y, slot.rotation ?? 0, slot.w - w, slot.h - h), w, h }, shrunk, cost: (lost + shrunk) / n + (soft ? 0.6 : 0) };
    }));
    let best: Fit | undefined;
    for (const order of permutations(n)) {
      const chosen = order.map((photo, s) => options[s][photo]);
      // A full-bleed page must reach every edge, so it's only used when its photo already fits.
      if (layout.key === 'full-bleed' && chosen[0].shrunk > 0) continue;
      const cost = chosen.reduce((sum, c, s) => sum + c.cost + Math.abs(s - order[s]) * 0.02, 0);
      if (!best || cost < best.cost) best = { layout: { ...layout, slots: chosen.map(c => c.slot) }, order, cost };
    }
    return best ? [best] : [];
  });
}

/** Slot s holds photo order[s] from the group. */
interface Fit { layout: Layout; order: number[]; cost: number }

/** Good ways to show these photos together on one page. */
const fitsFor = (photos: PhotoMeta[], size: Size): Fit[] =>
  [...generatedFits(photos, size), ...decoratedFits(photos, size)].map(fit => ({
    ...fit,
    layout: { ...fit.layout, slots: fit.layout.slots.map(s => ({ ...s, x: Math.round(s.x), y: Math.round(s.y), w: Math.round(s.w), h: Math.round(s.h) })) },
  }));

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

/**
 * Splits photos, in order, across `pageCount` pages. Considers every nearby split and keeps the one
 * with the least cropping that still spreads photos evenly. Needs pageCount ≤ photos ≤ pageCount × 6.
 */
function splitAcrossPages(photos: PhotoMeta[], pageCount: number, size: Size): Fit[][] {
  const total = photos.length;
  const average = total / pageCount;
  const low = Math.max(1, Math.floor(average) - 1);
  const high = Math.min(MAX_PER_PAGE, Math.ceil(average) + 1);

  const cache = new Map<string, Fit[]>();
  const fitsAt = (start: number, count: number) => {
    const key = `${start}:${count}`;
    let fits = cache.get(key);
    if (!fits) cache.set(key, (fits = fitsFor(photos.slice(start, start + count), size)));
    return fits;
  };

  // best[end] = lowest cost of putting the first `end` photos on the pages so far.
  let best = new Map<number, number>([[0, 0]]);
  const choices: Map<number, number>[] = [];
  for (let page = 0; page < pageCount; page++) {
    const target = average + (page % 2 ? 0.5 : -0.5); // Alternate fuller and calmer pages.
    const pagesAfter = pageCount - page - 1;
    const next = new Map<number, number>();
    const choice = new Map<number, number>();
    for (const [start, soFar] of best) {
      for (let count = low; count <= high; count++) {
        const end = start + count;
        const remaining = total - end;
        if (remaining < pagesAfter * low || remaining > pagesAfter * high) continue;
        const cost = soFar + Math.min(...fitsAt(start, count).map(f => f.cost)) + 0.08 * (count - target) ** 2;
        if (cost < (next.get(end) ?? Infinity)) { next.set(end, cost); choice.set(end, count); }
      }
    }
    best = next;
    choices.push(choice);
  }

  const result: Fit[][] = [];
  let end = total;
  for (let page = pageCount - 1; page >= 0; page--) {
    const count = choices[page].get(end)!;
    result.unshift(fitsAt(end - count, count));
    end -= count;
  }
  return result;
}

/* ——— Pages ——— */

const WRITING_PAGES: { heading: string; pattern: BackgroundPattern }[] = [
  { heading: 'Notes', pattern: 'lines' },
  { heading: 'Favourite places', pattern: 'dots' },
  { heading: 'Best bites', pattern: 'lines' },
  { heading: 'Funny moments', pattern: 'grid' },
  { heading: 'Worth remembering', pattern: 'lines' },
];

function writingPage(id: string, n: number, tpl: Template): DiaryPage {
  const { heading, pattern } = WRITING_PAGES[n % WRITING_PAGES.length];
  return {
    id, kind: 'inner', background: paperBackground(tpl, pattern),
    elements: [makeText({ x: 150, y: 60, width: 690, text: heading, align: 'left', ...textRole('title', tpl), fontSize: 64 })],
  };
}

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

/** Page-count choices: keep the current count (made even if needed), or add pages for more space. */
export function pageChoices(project: DiaryProject, photoCount: number) {
  const keep = clampPages(innerPageCount(project));
  const roomy = clampPages(Math.ceil(photoCount / ROOMY_PER_PAGE) + 1);
  return { keep, roomy: roomy > keep ? roomy : null, fits: photoCount <= (keep - 1) * MAX_PER_PAGE };
}

const SAMPLE_TEXTS = new Set([
  ...LAYOUTS.flatMap(l => l.texts ?? []).map(t => t.text),
  ...WRITING_PAGES.map(p => p.heading),
  'little things to remember ✎', // from the earlier auto-fill
]);

/** Whether rearranging would replace something the customer added. The first inner page is always kept. */
export function hasCustomPages(project: DiaryProject): boolean {
  return project.pages
    .filter(p => p.kind === 'inner')
    .slice(1)
    .some(p => p.elements.some(el => (el.type === 'photo' ? Boolean(el.photoId) : el.type === 'text' ? !SAMPLE_TEXTS.has(el.text) : true)));
}

const usedPhotoIds = (pages: DiaryPage[]) =>
  new Set(pages.flatMap(p => p.elements).flatMap(el => (el.type === 'photo' && el.photoId ? [el.photoId] : [])));

const fillFrames = (page: DiaryPage, pick: (slot: Frame) => PhotoMeta | undefined, resize = false): DiaryPage => ({
  ...page,
  elements: page.elements.map(el => {
    if (el.type !== 'photo' || el.photoId) return el;
    const meta = pick(frameOf(el));
    return meta ? place(resize ? resizeToPhoto(el, meta) : el, meta) : el;
  }),
});

/** Shrinks a frame around its centre to suit its photo. Locked and shaped frames stay as they are. */
function resizeToPhoto(el: PhotoElement, meta: PhotoMeta): PhotoElement {
  if (el.locked || el.frame === 'circle' || el.frame === 'arch' || el.frame === 'heart') return el;
  const { w, h } = shrinkToPhoto(frameOf(el), meta);
  if (w === el.width && h === el.height) return el;
  const { x, y } = keepCentre(el.x, el.y, el.rotation, el.width - w, el.height - h);
  return { ...el, x: Math.round(x), y: Math.round(y), width: Math.round(w), height: Math.round(h) };
}

/** Fills only empty frames with unused photos, keeping every page as it is. */
export function fillEmptyFrames(project: DiaryProject, metas: Metas, order: PhotoOrder = 'date'): { pages: DiaryPage[]; placed: number } {
  const used = usedPhotoIds(project.pages);
  const queue = orderedPhotos(project, metas, order).filter(p => !used.has(p.id));
  const before = queue.length;
  const pages = project.pages.map(page => fillFrames(page, slot => takeBest(queue, slot, project.options.size)));
  return { pages, placed: before - queue.length };
}

/** Rearranges every inner page except the first around the photos. Doesn't change the project itself. */
export function planAutofill(project: DiaryProject, metas: Metas, tpl: Template, options: { pages: number; order: PhotoOrder }): AutofillPlan {
  const { size } = project.options;
  const photos = orderedPhotos(project, metas, options.order);
  const [first, ...rest] = project.pages.filter(p => p.kind === 'inner');

  // Photos already on the first page stay there and aren't used again inside.
  const onFirst = usedPhotoIds(first ? [first] : []);
  let queue = photos.filter(p => !onFirst.has(p.id));
  const firstPage = first && fillFrames(first, slot => takeBest(queue, slot, size), true);

  // An empty cover frame gets the photo that fits it best, which also stays in its place inside.
  const covers = project.pages.filter(p => p.kind === 'cover').map(page =>
    fillFrames(page, slot => photos.reduce<PhotoMeta | undefined>((best, p) => (!best || misfit(p, slot, size) < misfit(best, slot, size) ? p : best), undefined), true),
  );

  const pageCount = Math.max(clampPages(options.pages), clampPages(innerPageCount(project))) - (firstPage ? 1 : 0);

  // Too many photos even at six per page: leave some out evenly, so no part of the trip disappears.
  const capacity = pageCount * MAX_PER_PAGE;
  const leftOver = Math.max(0, queue.length - capacity);
  if (leftOver) {
    const all = queue;
    queue = Array.from({ length: capacity }, (_, i) => all[Math.floor((i * all.length) / capacity)]);
  }

  const photoPages = Math.min(pageCount, queue.length);
  const split = photoPages ? splitAcrossPages(queue, photoPages, size) : [];
  // With fewer photos than pages, spread the photo pages through the diary.
  const photoPageAt = new Map(split.map((_, n) => [Math.floor((n * pageCount) / photoPages), n]));

  const inner: DiaryPage[] = [];
  const timesUsed = new Map<string, number>();
  const recent: string[] = [];
  let start = 0;
  let writingPages = 0;

  for (let i = 0; i < pageCount; i++) {
    const existing = rest[i] ?? newInnerPage(tpl);
    const n = photoPageAt.get(i);
    if (n === undefined) {
      inner.push(writingPage(existing.id, writingPages++, tpl));
      continue;
    }

    // Choose among good fits, avoiding layouts used recently or often.
    const score = ({ layout, cost }: Fit) =>
      cost + (recent[0] === layout.key ? 0.5 : recent.includes(layout.key) ? 0.2 : 0) + (timesUsed.get(layout.key) ?? 0) * 0.03;
    const { layout, order } = split[n].reduce((best, fit) => (score(fit) < score(best) ? fit : best));
    timesUsed.set(layout.key, (timesUsed.get(layout.key) ?? 0) + 1);
    recent.unshift(layout.key);
    recent.length = Math.min(recent.length, 3);

    // Keep the customer's paper, unless this was a writing page.
    const hadPhotos = existing.elements.some(el => el.type === 'photo');
    const background = hadPhotos ? existing.background : paperBackground(tpl);
    const page = applyLayoutToPage({ id: existing.id, kind: 'inner', background, elements: [] }, layout, tpl, false);
    page.elements = page.elements.map((el, slot) => (el.type === 'photo' ? place(el, queue[start + order[slot]]) : el));
    start += order.length;
    inner.push(page);
  }

  return {
    pages: [...covers, ...(firstPage ? [firstPage] : []), ...inner, ...project.pages.filter(p => p.kind === 'back')],
    placed: photos.length - leftOver,
    leftOver,
    writingPages,
  };
}
