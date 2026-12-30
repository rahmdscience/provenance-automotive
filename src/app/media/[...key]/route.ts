import { getMediaBytes } from "@/lib/cms/store";
import { mediaContentType } from "@/lib/cms/media";

const SAFE_KEY = /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,120}$/;

/**
 * Serves CMS media bytes from R2 (production) or `.cms/media` (development).
 * Only opaque stored keys are accepted; path traversal and unknown types are
 * rejected so the route never reads arbitrary files.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ key: string[] }> },
) {
  const { key: segments } = await params;
  if (segments.length !== 1) return new Response("Not found", { status: 404 });
  const key = segments[0];
  if (!SAFE_KEY.test(key) || key.includes("..")) {
    return new Response("Not found", { status: 404 });
  }
  const contentType = mediaContentType(key);
  if (!contentType) return new Response("Not found", { status: 404 });

  const object = await getMediaBytes(key);
  if (!object) return new Response("Not found", { status: 404 });

  return new Response(object.bytes, {
    status: 200,
    headers: {
      "Content-Type": object.contentType || contentType,
      "Content-Length": String(object.bytes.byteLength),
      // Media keys are immutable content-addressed UUIDs.
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
