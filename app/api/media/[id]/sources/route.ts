import { NextResponse } from "next/server";
import { env } from "cloudflare:workers";

export const runtime = "edge";

const allowedIds = new Set(["cave", "mary", "egypt", "yusuf", "qamar"]);

type Origin = { label: string; base: string };
type MediaBucket = { head: (key: string) => Promise<unknown | null> };

function getOrigins(): Origin[] {
  return [
    { label: "التخزين الأساسي · رسالة خير", base: process.env.MEDIA_ORIGIN_1 ?? "https://gqamsuwyxstxeiimwsab.supabase.co/storage/v1/object/public/media-videos/" },
    { label: "السيرفر الاحتياطي 1", base: process.env.MEDIA_ORIGIN_2 ?? "" },
    { label: "السيرفر الاحتياطي 2", base: process.env.MEDIA_ORIGIN_3 ?? "" },
  ].filter((origin) => {
    try {
      const url = new URL(origin.base);
      return url.protocol === "https:";
    } catch {
      return false;
    }
  });
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!allowedIds.has(id)) {
    return NextResponse.json({ error: "عمل غير معروف" }, { status: 404 });
  }

  const bucket = (env as unknown as { RESALAT_MEDIA?: MediaBucket }).RESALAT_MEDIA;
  if (bucket) {
    try {
      const object = await bucket.head(`media/${id}/video.mp4`);
      if (object) {
        return NextResponse.json(
          { id, sources: [{ label: "Cloudflare R2 · التخزين الرئيسي", url: `/api/media/${id}/stream`, kind: "file" }], status: "ready" },
          { headers: { "Cache-Control": "no-store" } }
        );
      }
    } catch {
      // Fall through to the configured legacy origins.
    }
  }

  const origins = getOrigins();
  if (origins.length === 0) {
    return NextResponse.json(
      { id, sources: [], status: "storage_not_configured" },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const checks = await Promise.all(origins.map(async (origin) => {
    const url = new URL(`media/${id}/video.mp4`, origin.base.endsWith("/") ? origin.base : origin.base + "/");
    try {
      const response = await fetch(url, {
        method: "HEAD",
        signal: AbortSignal.timeout(5000),
      });
      const contentType = response.headers.get("content-type") ?? "";
      if (!response.ok || (!contentType.includes("video/") && contentType !== "application/octet-stream")) return null;
      return { label: origin.label, url: url.toString(), kind: "file" as const };
    } catch {
      return null;
    }
  }));

  const sources = checks.filter((source): source is NonNullable<typeof source> => source !== null);
  return NextResponse.json(
    { id, sources, status: sources.length ? "ready" : "media_not_found" },
    { headers: { "Cache-Control": "no-store" } }
  );
}
