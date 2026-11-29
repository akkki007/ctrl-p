/** HEIC/HEIF photos (the iPhone default), for browsers that can't open them. */

const BRANDS = new Set(['heic', 'heix', 'heim', 'heis', 'hevc', 'hevx', 'mif1', 'msf1']);
const TIMEOUT_MS = 90_000;

export class HeicLoadError extends Error {}

/** Checks the file's contents: names and types are often missing or wrong, especially on Windows. */
export async function isHeic(file: Blob): Promise<boolean> {
  const head = new Uint8Array(await file.slice(0, 64).arrayBuffer());
  const text = (at: number) => String.fromCharCode(...head.subarray(at, at + 4));
  if (head.length < 16 || text(4) !== 'ftyp' || text(8) === 'avif' || text(8) === 'avis') return false;
  const end = Math.min(head.length, new DataView(head.buffer).getUint32(0));
  for (let at = 8; at + 4 <= end; at += 4) if (at !== 12 && BRANDS.has(text(at))) return true; // 12 is a version number.
  return false;
}

/** Opens a HEIC photo. The converter is about 0.8 MB, so it only downloads when a photo needs it. */
export async function decodeHeic(file: Blob): Promise<ImageBitmap> {
  const { heicTo } = await import('heic-to/csp').catch(() => { throw new HeicLoadError(); });
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new Error('HEIC conversion timed out')), TIMEOUT_MS); });
  let bitmap: ImageBitmap;
  try {
    bitmap = await Promise.race([heicTo({ blob: file, type: 'bitmap' }), timeout]);
  } finally {
    clearTimeout(timer);
  }
  return (await usesDisplayP3(file)) ? displayP3ToSrgb(bitmap) : bitmap;
}

/** Looks for a Display P3 colour profile near the start of the file, where HEIC keeps its image details. */
async function usesDisplayP3(file: Blob): Promise<boolean> {
  const bytes = new Uint8Array(await file.slice(0, 256 * 1024).arrayBuffer());
  const text = new TextDecoder('latin1').decode(bytes);
  if (text.includes('Display P3') || text.includes([...'Display P3'].join('\0'))) return true; // ASCII or UTF-16
  if (text.includes('colrprof') || text.includes('colrrICC')) return false;
  const at = text.indexOf('colrnclx');
  return at >= 0 && at + 10 <= bytes.length && bytes[at + 8] === 0 && bytes[at + 9] === 12; // 12 = P3 primaries
}

/** The converter drops the colour profile, which makes P3 photos look dull. This converts their colours to sRGB. */
async function displayP3ToSrgb(bitmap: ImageBitmap): Promise<ImageBitmap> {
  const { width, height } = bitmap;
  const canvas = document.createElement('canvas');
  try {
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
    ctx.drawImage(bitmap, 0, 0);
    // Work in strips so large photos don't need a second full-size copy in memory.
    for (let y = 0; y < height; y += 512) {
      const strip = ctx.getImageData(0, y, width, Math.min(512, height - y));
      ctx.putImageData(new ImageData(strip.data, strip.width, strip.height, { colorSpace: 'display-p3' }), 0, y);
    }
    return await createImageBitmap(canvas);
  } finally {
    bitmap.close();
    canvas.width = canvas.height = 0;
  }
}
