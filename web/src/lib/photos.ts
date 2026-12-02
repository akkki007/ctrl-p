import { createStore, delMany, get, getMany, setMany } from 'idb-keyval';
import { nanoid } from 'nanoid';
import { readTakenAt } from './exif';
import { decodeHeic, HeicLoadError, isHeic } from './heic';

export type PhotoVariant = 'thumb' | 'preview' | 'original';

export interface PhotoMeta {
  id: string;
  name: string;
  width: number;
  height: number;
  createdAt: number;
  /** When the camera took it (EXIF), if known. Only used for sorting. */
  takenAt?: number;
}

const store = createStore('theprintmemory-photos', 'photos');

const LIMITS: Record<PhotoVariant, number> = { thumb: 420, preview: 1800, original: 4200 };
const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp'];
export const MAX_FILE_MB = 40;

/**
 * File types for photo pickers. Safari's engine (every iPhone browser) already turns HEIC into JPG here,
 * and listing HEIC can make it turn JPGs into HEIC. Other browsers hide HEIC files unless it's listed.
 */
const isSafariEngine = /AppleWebKit\//.test(navigator.userAgent) && !/Chrome\//.test(navigator.userAgent);
export const PHOTO_ACCEPT = [...ACCEPTED, ...(isSafariEngine ? [] : ['image/heic', 'image/heif', '.heic', '.heif'])].join(',');

export class PhotoImportError extends Error {}

async function encode(bitmap: ImageBitmap, maxEdge: number, quality: number): Promise<Blob> {
  const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
  const w = Math.round(bitmap.width * scale), h = Math.round(bitmap.height * scale);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(bitmap, 0, 0, w, h);
  const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/jpeg', quality));
  canvas.width = canvas.height = 0;
  if (!blob) throw new PhotoImportError('Could not process this image');
  return blob;
}

/** Uses the browser's own decoder if it can open the photo, or the HEIC converter if it can't. */
async function decode(file: File, heic: boolean): Promise<ImageBitmap> {
  try {
    return await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    if (!heic) throw new PhotoImportError(`${file.name} couldn’t be read — is it a valid image?`);
  }
  try {
    return await decodeHeic(file);
  } catch (e) {
    throw new PhotoImportError(e instanceof HeicLoadError
      ? `${file.name}: couldn’t load the HEIC converter — check your connection, refresh the page and try again`
      : `${file.name} couldn’t be converted — try saving it as a JPG first`);
  }
}

// HEIC photos need a lot of memory to convert, so they're imported one at a time.
let heicQueue: Promise<unknown> = Promise.resolve();

/** Decodes a user file (respecting its orientation) and stores three sizes. */
export async function importPhoto(file: File): Promise<PhotoMeta> {
  if (file.size > MAX_FILE_MB * 1024 * 1024) throw new PhotoImportError(`${file.name} is larger than ${MAX_FILE_MB} MB`);
  const heic = await isHeic(file);
  // Some files named .heic are really JPGs, so let the browser try those too.
  const namedHeic = /hei[cf]/i.test(file.type) || /\.hei[cf]$/i.test(file.name);
  if (!heic && !namedHeic && !ACCEPTED.includes(file.type)) throw new PhotoImportError(`${file.name}: only JPG, PNG, WebP and HEIC images are supported`);
  if (!heic) return processPhoto(file, false);

  const result = heicQueue.then(() => processPhoto(file, true));
  heicQueue = result.catch(() => {});
  return result;
}

async function processPhoto(file: File, heic: boolean): Promise<PhotoMeta> {
  const bitmap = await decode(file, heic);
  try {
    const meta: PhotoMeta = { id: nanoid(12), name: file.name, width: bitmap.width, height: bitmap.height, createdAt: Date.now(), takenAt: await readTakenAt(file, heic) };
    const [thumb, preview, original] = await Promise.all([
      encode(bitmap, LIMITS.thumb, 0.8),
      encode(bitmap, LIMITS.preview, 0.88),
      encode(bitmap, LIMITS.original, 0.93),
    ]);
    await setMany(
      [
        [`meta:${meta.id}`, meta],
        [`thumb:${meta.id}`, thumb],
        [`preview:${meta.id}`, preview],
        [`original:${meta.id}`, original],
      ],
      store,
    );
    return meta;
  } finally {
    bitmap.close();
  }
}

export async function getPhotoBlob(id: string, variant: PhotoVariant): Promise<Blob | undefined> {
  return (await get<Blob>(`${variant}:${id}`, store)) ?? (variant === 'original' ? get<Blob>(`preview:${id}`, store) : undefined);
}

export async function getPhotoMetas(ids: string[]): Promise<PhotoMeta[]> {
  if (!ids.length) return [];
  const metas = await getMany<PhotoMeta | undefined>(ids.map(id => `meta:${id}`), store);
  return metas.filter((m): m is PhotoMeta => Boolean(m));
}

export async function deletePhotos(ids: string[]) {
  await delMany(ids.flatMap(id => [`meta:${id}`, `thumb:${id}`, `preview:${id}`, `original:${id}`]), store);
}

