import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return NextResponse.json(
      { ok: false, stage: "configuration", message: "SUPABASE_PUBLIC_CONFIGURATION_MISSING" },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(`${url.replace(/\/$/, "")}/auth/v1/health`, {
      cache: "no-store",
      headers: { apikey: key },
      signal: AbortSignal.timeout(8000),
    });
    return NextResponse.json({
      ok: response.ok,
      stage: "supabase_auth_health",
      status: response.status,
    }, { status: response.ok ? 200 : 502 });
  } catch (error) {
    return NextResponse.json({
      ok: false,
      stage: "network",
      message: error instanceof Error ? error.message : "SUPABASE_FETCH_FAILED",
    }, { status: 502 });
  }
}
