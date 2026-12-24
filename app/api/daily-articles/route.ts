import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function jordanDate() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Amman", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

export async function GET(request: NextRequest) {
  const edition = request.nextUrl.searchParams.get("edition");
  const date = request.nextUrl.searchParams.get("date") ?? jordanDate();
  if (edition !== "morning" && edition !== "evening") return NextResponse.json({ error: "Invalid edition" }, { status: 400 });
  if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(date)) return NextResponse.json({ error: "Invalid date" }, { status: 400 });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.json({ articles: [], notReady: true }, { status: 503 });

  const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await supabase
    .from("daily_articles")
    .select("id, category, title, body, image_url, position")
    .eq("jordan_date", date)
    .eq("edition", edition)
    .order("position", { ascending: true });

  if (error) return NextResponse.json({ articles: [], notReady: true, error: "تعذر تحميل مقالات هذا الإصدار." }, { status: 503 });
  return NextResponse.json({ articles: data ?? [] });
}
