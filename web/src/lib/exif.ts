/** Reads the EXIF "date taken" from a JPEG or HEIC. Returns undefined when there isn't a valid one. */
export async function readTakenAt(file: Blob, heic = false): Promise<number | undefined> {
  try {
    if (!heic) return fromJpeg(await file.slice(0, 256 * 1024).arrayBuffer());
    return fromHeic(await file.arrayBuffer()); // In a HEIC, EXIF can be anywhere.
  } catch {
    return undefined; // Missing or damaged metadata never stops an upload.
  }
}

function fromJpeg(buffer: ArrayBuffer): number | undefined {
  const view = new DataView(buffer);
  if (view.getUint16(0) !== 0xffd8) return undefined;

  // Walk the JPEG segments to the one that holds EXIF ("Exif\0\0").
  let at = 2;
  while (view.getUint16(at) !== 0xffe1 || view.getUint32(at + 4) !== 0x45786966) {
    const marker = view.getUint16(at);
    if (marker >> 8 !== 0xff || marker === 0xffda) return undefined;
    at += 2 + view.getUint16(at + 2);
  }

  return parseTakenAt(buffer, at + 10);
}

function fromHeic(buffer: ArrayBuffer): number | undefined {
  const bytes = new Uint8Array(buffer);
  const view = new DataView(buffer);
  // Find "Exif\0\0" followed by a TIFF header. "Exif" on its own also appears in the file's index.
  for (let at = bytes.indexOf(0x45); at >= 0 && at + 14 <= bytes.length; at = bytes.indexOf(0x45, at + 1)) {
    if (view.getUint32(at) !== 0x45786966 || view.getUint16(at + 4) !== 0) continue;
    const header = view.getUint32(at + 6);
    if (header === 0x49492a00 || header === 0x4d4d002a) return parseTakenAt(buffer, at + 6);
  }
  return undefined;
}

/** `tiff` is where the EXIF data's TIFF header starts. */
function parseTakenAt(buffer: ArrayBuffer, tiff: number): number | undefined {
  const view = new DataView(buffer);
  const little = view.getUint16(tiff) === 0x4949;
  const findTag = (ifd: number, tag: number) => {
    const entries = view.getUint16(ifd, little);
    for (let i = 0; i < entries; i++) {
      const entry = ifd + 2 + i * 12;
      if (view.getUint16(entry, little) === tag) return tiff + view.getUint32(entry + 8, little);
    }
    return undefined;
  };

  const exif = findTag(tiff + view.getUint32(tiff + 4, little), 0x8769);
  const date = exif && findTag(exif, 0x9003);
  if (!date) return undefined;
  const text = String.fromCharCode(...new Uint8Array(buffer, date, 19));
  const m = /^(\d{4}):(\d{2}):(\d{2}) (\d{2}):(\d{2}):(\d{2})$/.exec(text);
  if (!m || !Number(m[1]) || !Number(m[2]) || !Number(m[3])) return undefined;
  // EXIF has no reliable time zone, so treat every photo's clock the same way.
  return Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]);
}
