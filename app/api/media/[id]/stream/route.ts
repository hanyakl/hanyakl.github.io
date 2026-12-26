import { env } from "cloudflare:workers";

export const runtime = "edge";

const allowedIds = new Set(["cave", "mary", "egypt", "yusuf", "qamar"]);

type R2Object = {
  body?: ReadableStream<Uint8Array>;
  size: number;
  httpEtag?: string;
  httpMetadata?: { contentType?: string; cacheControl?: string };
};
type MediaBucket = {
  head: (key: string) => Promise<R2Object | null>;
  get: (key: string, options?: { range?: { offset: number; length: number } }) => Promise<R2Object | null>;
};

function getBucket() {
  return (env as unknown as { RESALAT_MEDIA?: MediaBucket }).RESALAT_MEDIA;
}

function commonHeaders(object: R2Object) {
  const headers = new Headers({
    "Content-Type": object.httpMetadata?.contentType || "video/mp4",
    "Accept-Ranges": "bytes",
    "Cache-Control": object.httpMetadata?.cacheControl || "public, max-age=3600",
    "X-Content-Type-Options": "nosniff",
  });
  if (object.httpEtag) headers.set("ETag", object.httpEtag);
  return headers;
}

async function handle(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  if (!allowedIds.has(id)) return new Response("Not found", { status: 404 });

  const bucket = getBucket();
  if (!bucket) return new Response("Media storage is not configured", { status: 503 });

  const key = `media/${id}/video.mp4`;
  const head = await bucket.head(key);
  if (!head) return new Response("Video not found", { status: 404 });

  const headers = commonHeaders(head);
  const rangeHeader = request.headers.get("range");

  if (request.method === "HEAD") {
    headers.set("Content-Length", String(head.size));
    return new Response(null, { status: 200, headers });
  }

  if (rangeHeader) {
    const match = /^bytes=(\\d*)-(\\d*)$/.exec(rangeHeader.trim());
    if (!match || (!match[1] && !match[2])) {
      headers.set("Content-Range", `bytes */${head.size}`);
      return new Response(null, { status: 416, headers });
    }

    let start: number;
    let end: number;
    if (!match[1]) {
      const suffix = Number(match[2]);
      if (!Number.isSafeInteger(suffix) || suffix <= 0) {
        headers.set("Content-Range", `bytes */${head.size}`);
        return new Response(null, { status: 416, headers });
      }
      start = Math.max(0, head.size - suffix);
      end = head.size - 1;
    } else {
      start = Number(match[1]);
      end = match[2] ? Number(match[2]) : head.size - 1;
    }

    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || start >= head.size || end < start) {
      headers.set("Content-Range", `bytes */${head.size}`);
      return new Response(null, { status: 416, headers });
    }

    end = Math.min(end, head.size - 1);
    const length = end - start + 1;
    const object = await bucket.get(key, { range: { offset: start, length } });
    if (!object?.body) return new Response("Video not found", { status: 404 });
    const responseHeaders = commonHeaders(object);
    responseHeaders.set("Content-Length", String(length));
    responseHeaders.set("Content-Range", `bytes ${start}-${end}/${head.size}`);
    return new Response(object.body, { status: 206, headers: responseHeaders });
  }

  const object = await bucket.get(key);
  if (!object?.body) return new Response("Video not found", { status: 404 });
  const responseHeaders = commonHeaders(object);
  responseHeaders.set("Content-Length", String(object.size));
  return new Response(object.body, { status: 200, headers: responseHeaders });
}

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  return handle(request, context);
}

export async function HEAD(request: Request, context: { params: Promise<{ id: string }> }) {
  return handle(request, context);
}
