import { NextResponse } from "next/server";
import { env } from "cloudflare:workers";

export const runtime = "edge";

type MediaObject = { size?: number; httpMetadata?: { contentType?: string } };
type MediaBucket = { head: (key: string) => Promise<MediaObject | null> };

const CATALOG = [
  { id: "lesson-001", title: "درس ديني", kind: "درس" as const, key: "media/library/lesson-001.mp4" },
  { id: "lecture-001", title: "محاضرة إيمانية", kind: "محاضرة" as const, key: "media/library/lecture-001.mp4" },
  { id: "sermon-001", title: "خطبة دينية", kind: "خطبة" as const, key: "media/library/sermon-001.mp4" },
  { id: "program-001", title: "برنامج ديني", kind: "برنامج" as const, key: "media/library/program-001.mp4" },
];

export async function GET() {
  const bucket = (env as unknown as { RESALAT_MEDIA?: MediaBucket }).RESALAT_MEDIA;
  if (!bucket) {
    return NextResponse.json({ items: [], message: "تخزين الميديا غير مربوط بهذه النسخة." }, { headers: { "Cache-Control": "no-store" } });
  }
  const items = (await Promise.all(CATALOG.map(async item => {
    try {
      const object = await bucket.head(item.key);
      if (!object) return null;
      return {
        id: item.id, title: item.title, kind: item.kind,
        fileUrl: `/api/media/${item.id}/stream`,
        downloadUrl: `/api/media/${item.id}/stream?download=1`,
        size: object.size ?? 0,
      };
    } catch { return null; }
  }))).filter((item): item is NonNullable<typeof item> => item !== null);
  return NextResponse.json({ items, message: items.length ? "" : "لا توجد ملفات دروس أو محاضرات أو خطب أو برامج مرفوعة في تخزين رسالة خير حتى الآن." }, { headers: { "Cache-Control": "no-store" } });
}
