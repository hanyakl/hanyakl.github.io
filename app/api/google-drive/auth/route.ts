import { NextResponse } from "next/server";
import { googleBindings } from "@/lib/google-drive";
export const runtime = "edge";
export async function GET(request: Request) {
  const { GOOGLE_CLIENT_ID } = googleBindings();
  if (!GOOGLE_CLIENT_ID) return NextResponse.json({ error: "GOOGLE_CLIENT_ID is missing" }, { status: 503 });
  const state = crypto.randomUUID();
  const redirectUri = new URL("/api/google-drive/callback", request.url).toString();
  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.search = new URLSearchParams({ client_id: GOOGLE_CLIENT_ID, redirect_uri: redirectUri, response_type: "code", scope: "https://www.googleapis.com/auth/drive.readonly", access_type: "offline", prompt: "consent", state }).toString();
  const response = NextResponse.redirect(url);
  response.cookies.set("gdrive_oauth_state", state, { httpOnly: true, secure: true, sameSite: "lax", path: "/api/google-drive", maxAge: 600 });
  return response;
}