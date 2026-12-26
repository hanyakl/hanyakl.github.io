import { NextResponse } from "next/server";
import { googleAccessToken, googleBindings, driveList } from "@/lib/google-drive";
export const runtime = "edge";
const allowedIds = new Set(["cave", "mary", "egypt", "yusuf", "qamar"]);
export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  if (!allowedIds.has(id)) return NextResponse.json({ error: "عمل غير معروف" }, { status: 404 });
  try {
    const { GOOGLE_DRIVE_FOLDER_ID } = googleBindings();
    if (!GOOGLE_DRIVE_FOLDER_ID) return NextResponse.json({ id, sources: [], status: "drive_not_configured" }, { headers: { "Cache-Control": "no-store" } });
    const token = await googleAccessToken();
    const folders = await driveList(token, `'${GOOGLE_DRIVE_FOLDER_ID}' in parents and name = '${id}' and mimeType = 'application/vnd.google-apps.folder' and trashed = false`);
    if (!folders.length) return NextResponse.json({ id, sources: [], status: "folder_not_found" }, { headers: { "Cache-Control": "no-store" } });
    const files = await driveList(token, `'${folders[0].id}' in parents and mimeType contains 'video/' and trashed = false`);
    const sources = files.filter(file => file.id).map(file => ({ label: file.name, url: `/api/media/${id}/stream?fileId=${encodeURIComponent(file.id)}`, kind: "file" as const }));
    return NextResponse.json({ id, sources, status: sources.length ? "ready" : "video_not_found" }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return NextResponse.json({ id, sources: [], status: "drive_error", error: error instanceof Error ? error.message : "Drive error" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}