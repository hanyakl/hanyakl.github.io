import { NextResponse } from "next/server";
import { googleBindings } from "@/lib/google-drive";
export const runtime = "edge";
export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const cookie = request.headers.get("cookie") || "";
  const expected = cookie.split(";").map(v => v.trim()).find(v => v.startsWith("gdrive_oauth_state="))?.split("=")[1];
  if (!code || !state || !expected || state !== expected) return NextResponse.json({ error: "OAuth state validation failed" }, { status: 400 });
  const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } = googleBindings();
  if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET) return NextResponse.json({ error: "OAuth secrets are not configured" }, { status: 503 });
  const redirectUri = new URL("/api/google-drive/callback", request.url).toString();
  const response = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ code, client_id: GOOGLE_CLIENT_ID, client_secret: GOOGLE_CLIENT_SECRET, redirect_uri: redirectUri, grant_type: "authorization_code" }) });
  const data = await response.json() as { refresh_token?: string; error?: string; error_description?: string };
  if (!response.ok || !data.refresh_token) return NextResponse.json({ error: data.error_description || data.error || "Refresh token was not returned" }, { status: 400 });
  const html = `<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>رسالة خير - ربط Drive</title><body style="font-family:system-ui;background:#111;color:#eee;padding:24px"><h2>تم تفويض Google Drive</h2><p>انسخ رمز التحديث وضعه في Cloudflare Secret باسم GOOGLE_REFRESH_TOKEN. لا تشاركه مع أحد.</p><textarea readonly style="width:100%;min-height:130px;direction:ltr">${data.refresh_token}</textarea><p>احذف هذه الصفحة من سجل المتصفح بعد حفظ السر.</p></body></html>`;
  const result = new NextResponse(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
  result.cookies.set("gdrive_oauth_state", "", { httpOnly: true, secure: true, sameSite: "lax", path: "/api/google-drive", maxAge: 0 });
  return result;
}