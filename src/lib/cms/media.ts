import {
  DOCUMENT_KINDS,
  deleteDocument,
  deleteMediaBytes,
  getDocument,
  listDocuments,
  putDocument,
  putMediaBytes,
} from "./store";

export interface MediaAsset {
  id: string;
  /** Stored object key + public filename, e.g. `3f2c…-a1.webp`. */
  key: string;
  filename: string;
  mimeType: string;
  size: number;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  credit?: string;
  createdAt: string;
  updatedAt: string;
}

export function mediaUrl(asset: Pick<MediaAsset, "key">): string {
  return `/media/${asset.key}`;
}

export const ALLOWED_MEDIA_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
};

export const MAX_MEDIA_BYTES = 12 * 1024 * 1024;

const EXTENSION_TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
  gif: "image/gif",
};

export function mediaContentType(key: string): string | undefined {
  const ext = key.split(".").pop()?.toLowerCase() ?? "";
  return EXTENSION_TYPES[ext];
}

/** Reads intrinsic image dimensions from the file header (no dependencies). */
export function readImageDimensions(bytes: Uint8Array): { width: number; height: number } | null {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);

  // PNG: 8-byte signature + IHDR chunk (width/height at bytes 16..23)
  if (
    bytes.length >= 24 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return { width: view.getUint32(16, false), height: view.getUint32(20, false) };
  }

  // GIF: "GIF87a"/"GIF89a", little-endian width/height at bytes 6..9
  if (bytes.length >= 10 && bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46) {
    return { width: view.getUint16(6, true), height: view.getUint16(8, true) };
  }

  // WebP: RIFF....WEBP
  if (
    bytes.length >= 30 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    const chunk = String.fromCharCode(bytes[12], bytes[13], bytes[14], bytes[15]);
    if (chunk === "VP8X") {
      const width = 1 + (bytes[24] | (bytes[25] << 8) | (bytes[26] << 16));
      const height = 1 + (bytes[27] | (bytes[28] << 8) | (bytes[29] << 16));
      return { width, height };
    }
    if (chunk === "VP8 ") {
      if (bytes[23] !== 0x9d || bytes[24] !== 0x01 || bytes[25] !== 0x2a) return null;
      const width = view.getUint16(26, true) & 0x3fff;
      const height = view.getUint16(28, true) & 0x3fff;
      return { width, height };
    }
    if (chunk === "VP8L") {
      if (bytes[20] !== 0x2f) return null;
      const bits = view.getUint32(21, true);
      const width = (bits & 0x3fff) + 1;
      const height = ((bits >> 14) & 0x3fff) + 1;
      return { width, height };
    }
    return null;
  }

  // JPEG: scan markers for a Start Of Frame segment
  if (bytes.length >= 4 && bytes[0] === 0xff && bytes[1] === 0xd8) {
    let offset = 2;
    while (offset + 8 < bytes.length) {
      if (bytes[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      let marker = bytes[offset + 1];
      while (marker === 0xff) {
        offset += 1;
        marker = bytes[offset + 1];
      }
      offset += 2;
      if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) continue;
      if (offset + 2 > bytes.length) break;
      const length = view.getUint16(offset, false);
      const isSof =
        marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
      if (isSof) {
        if (offset + 7 > bytes.length) return null;
        const height = view.getUint16(offset + 3, false);
        const width = view.getUint16(offset + 5, false);
        return { width, height };
      }
      if (length < 2) break;
      offset += length;
    }
    return null;
  }

  // AVIF / HEIF: ISOBMFF, dimensions live in the `ispe` box
  if (bytes.length >= 16) {
    const ascii = (start: number, length: number) =>
      String.fromCharCode(...Array.from(bytes.subarray(start, start + length)));
    if (ascii(4, 4) === "ftyp" && /avi[fs]|heic|mif1/.test(ascii(8, 4))) {
      for (let i = 0; i + 16 <= bytes.length; i += 1) {
        if (bytes[i] === 0x69 && bytes[i + 1] === 0x73 && bytes[i + 2] === 0x70 && bytes[i + 3] === 0x65) {
          const width = view.getUint32(i + 8, false);
          const height = view.getUint32(i + 12, false);
          if (width > 0 && height > 0) return { width, height };
        }
      }
      return null;
    }
  }

  return null;
}

export interface UploadMediaInput {
  filename: string;
  mimeType: string;
  bytes: ArrayBuffer;
  alt?: string;
  caption?: string;
  credit?: string;
}

export class MediaValidationError extends Error {}

export async function createMediaAsset(input: UploadMediaInput): Promise<MediaAsset> {
  const mimeType = input.mimeType.toLowerCase().split(";")[0].trim();
  const ext = ALLOWED_MEDIA_TYPES[mimeType];
  if (!ext) {
    throw new MediaValidationError(
      "Format tidak didukung. Gunakan JPEG, PNG, WebP, AVIF, atau GIF (SVG tidak diizinkan).",
    );
  }
  if (input.bytes.byteLength === 0) throw new MediaValidationError("Berkas kosong.");
  if (input.bytes.byteLength > MAX_MEDIA_BYTES) {
    throw new MediaValidationError("Ukuran maksimum 12 MB.");
  }
  const dimensions = readImageDimensions(new Uint8Array(input.bytes));
  if (!dimensions || dimensions.width <= 0 || dimensions.height <= 0) {
    throw new MediaValidationError("Dimensi gambar tidak dapat dibaca dari berkas ini.");
  }
  const now = new Date().toISOString();
  const id = crypto.randomUUID();
  const key = `${id}.${ext}`;
  const safeFilename =
    input.filename.replace(/[\\/]/g, "_").replace(/\s+/g, " ").trim().slice(0, 160) || `${id}.${ext}`;
  const asset: MediaAsset = {
    id,
    key,
    filename: safeFilename,
    mimeType,
    size: input.bytes.byteLength,
    width: dimensions.width,
    height: dimensions.height,
    alt: (input.alt ?? "").trim(),
    caption: input.caption?.trim() || undefined,
    credit: input.credit?.trim() || undefined,
    createdAt: now,
    updatedAt: now,
  };

  await putMediaBytes(key, input.bytes, mimeType);
  await putDocument<MediaAsset>({
    kind: DOCUMENT_KINDS.media,
    id,
    slug: key,
    status: "ready",
    scheduledAt: null,
    updatedAt: now,
    data: asset,
  });
  return asset;
}

export async function listMediaAssets(): Promise<MediaAsset[]> {
  const docs = await listDocuments<MediaAsset>(DOCUMENT_KINDS.media);
  return docs
    .map((doc) => doc.data)
    .filter((asset): asset is MediaAsset => Boolean(asset?.id && asset.key))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getMediaAsset(id: string): Promise<MediaAsset | null> {
  const doc = await getDocument<MediaAsset>(DOCUMENT_KINDS.media, id);
  return doc?.data ?? null;
}

export async function updateMediaMetadata(
  id: string,
  patch: { alt?: string; caption?: string; credit?: string },
): Promise<MediaAsset | null> {
  const doc = await getDocument<MediaAsset>(DOCUMENT_KINDS.media, id);
  if (!doc?.data) return null;
  const now = new Date().toISOString();
  const next: MediaAsset = {
    ...doc.data,
    alt: patch.alt !== undefined ? patch.alt.trim() : doc.data.alt,
    caption: patch.caption !== undefined ? patch.caption.trim() || undefined : doc.data.caption,
    credit: patch.credit !== undefined ? patch.credit.trim() || undefined : doc.data.credit,
    updatedAt: now,
  };
  await putDocument<MediaAsset>({ ...doc, updatedAt: now, data: next });
  return next;
}

/** Article ids (including drafts) whose JSON embeds this media key. */
export async function findMediaUsage(key: string): Promise<string[]> {
  const docs = await listDocuments<unknown>(DOCUMENT_KINDS.article, { withData: false });
  const needle = `/media/${key}`;
  const used: string[] = [];
  for (const meta of docs) {
    const full = await getDocument<unknown>(DOCUMENT_KINDS.article, meta.id);
    if (full?.data && JSON.stringify(full.data).includes(needle)) used.push(meta.id);
  }
  return used;
}

export async function deleteMediaAsset(id: string): Promise<{ ok: boolean; usedBy?: string[] }> {
  const doc = await getDocument<MediaAsset>(DOCUMENT_KINDS.media, id);
  if (!doc?.data) return { ok: false };
  const usedBy = await findMediaUsage(doc.data.key);
  if (usedBy.length > 0) return { ok: false, usedBy };
  await deleteMediaBytes(doc.data.key);
  await deleteDocument(DOCUMENT_KINDS.media, id);
  return { ok: true };
}
