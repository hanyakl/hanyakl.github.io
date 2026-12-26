import { googleAccessToken } from "@/lib/google-drive";
export const runtime = "edge";
const allowedIds = new Set(["cave", "mary", "egypt", "yusuf", "qamar"]);
async function handle(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  if (!allowedIds.has(id)) return new Response("Not found", { status: 404 });
  const fileId = new URL(request.url).searchParams.get("fileId");
  if (!fileId || !/^[A-Za-z0-9_-]+$/.test(fileId)) return new Response("Missing or invalid fileId", { status: 400 });
  try {
    const token = await googleAccessToken();
    const headers = new Headers({ Authorization: `Bearer ${token}` });
    const range = request.headers.get("range");
    if (range) headers.set("Range", range);
    const upstream = await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?alt=media`, { method: request.method === "HEAD" ? "HEAD" : "GET", headers });
    if (!upstream.ok && upstream.status !== 206) return new Response("Google Drive could not stream this video", { status: upstream.status === 404 ? 404 : 502 });
    const responseHeaders = new Headers();
    for (const name of ["content-type", "content-length", "content-range", "accept-ranges", "etag"]) {
      const value = upstream.headers.get(name); if (value) responseHeaders.set(name, value);
    }
    responseHeaders.set("Content-Type", upstream.headers.get("content-type") || "video/mp4");
    responseHeaders.set("Accept-Ranges", "bytes");
    responseHeaders.set("Cache-Control", "private, no-store");
    responseHeaders.set("X-Content-Type-Options", "nosniff");
    return new Response(request.method === "HEAD" ? null : upstream.body, { status: upstream.status, headers: responseHeaders });
  } catch { return new Response("Google Drive streaming is not configured", { status: 503 }); }
}
export async function GET(request: Request, context: { params: Promise<{ id: string }> }) { return handle(request, context); }
export async function HEAD(request: Request, context: { params: Promise<{ id: string }> }) { return handle(request, context); }