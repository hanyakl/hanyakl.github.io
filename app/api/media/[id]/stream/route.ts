import { env } from "cloudflare:workers";

export const runtime = "edge";

const allowedIds = new Set(["lesson-001", "lecture-001", "sermon-001", "program-001"]);
type R2Object = { body?: ReadableStream<Uint8Array>; size: number; httpEtag?: string; httpMetadata?: { contentType?: string; cacheControl?: string } };
type MediaBucket = { head: (key: string) => Promise<R2Object | null>; get: (key: string, options?: { range?: { offset: number; length: number } }) => Promise<R2Object | null> };
const getBucket = () => (env as unknown as { RESALAT_MEDIA?: MediaBucket }).RESALAT_MEDIA;
const mediaKey = (id: string) => `media/library/${id}.mp4`;

function headersFor(object: R2Object, download: boolean) {
  const headers = new Headers({
    "Content-Type": object.httpMetadata?.contentType || "video/mp4",
    "Accept-Ranges": "bytes",
    "Cache-Control": object.httpMetadata?.cacheControl || "public, max-age=3600",
    "X-Content-Type-Options": "nosniff",
    "Content-Disposition": download ? `attachment; filename="${downloadName(object)}"` : "inline",
  });
  if (object.httpEtag) headers.set("ETag", object.httpEtag);
  return headers;
}
function downloadName(_object: R2Object) { return "resalat-khair-media.mp4"; }

async function handle(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  if (!allowedIds.has(id)) return new Response("Not found", { status: 404 });
  const bucket = getBucket();
  if (!bucket) return new Response("Media storage is not configured", { status: 503 });
  const key = mediaKey(id);
  const head = await bucket.head(key);
  if (!head) return new Response("Media file not found", { status: 404 });
  const download = new URL(request.url).searchParams.get("download") === "1";
  const headers = headersFor(head, download);
  const rangeHeader = request.headers.get("range");
  if (request.method === "HEAD") { headers.set("Content-Length", String(head.size)); return new Response(null, { status: 200, headers }); }
  if (rangeHeader) {
    const match = /^bytes=(\\d*)-(\\d*)$/.exec(rangeHeader.trim());
    if (!match || (!match[1] && !match[2])) { headers.set("Content-Range", `bytes */${head.size}`); return new Response(null, { status: 416, headers }); }
    let start: number, end: number;
    if (!match[1]) { const suffix = Number(match[2]); if (!Number.isSafeInteger(suffix) || suffix <= 0) return new Response(null, { status: 416, headers }); start = Math.max(0, head.size - suffix); end = head.size - 1; }
    else { start = Number(match[1]); end = match[2] ? Number(match[2]) : head.size - 1; }
    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || start >= head.size || end < start) { headers.set("Content-Range", `bytes */${head.size}`); return new Response(null, { status: 416, headers }); }
    end = Math.min(end, head.size - 1);
    const length = end - start + 1;
    const object = await bucket.get(key, { range: { offset: start, length } });
    if (!object?.body) return new Response("Media file not found", { status: 404 });
    const partialHeaders = headersFor(object, download);
    partialHeaders.set("Content-Length", String(length));
    partialHeaders.set("Content-Range", `bytes ${start}-${end}/${head.size}`);
    return new Response(object.body, { status: 206, headers: partialHeaders });
  }
  const object = await bucket.get(key);
  if (!object?.body) return new Response("Media file not found", { status: 404 });
  headers.set("Content-Length", String(object.size));
  return new Response(object.body, { status: 200, headers });
}
export async function GET(request: Request, context: { params: Promise<{ id: string }> }) { return handle(request, context); }
export async function HEAD(request: Request, context: { params: Promise<{ id: string }> }) { return handle(request, context); }
