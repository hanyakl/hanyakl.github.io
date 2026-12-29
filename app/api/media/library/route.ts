import { NextResponse } from "next/server";

export const runtime = "edge";

const OFFICIAL_CATALOG = [
  {
    id: "salam-men-of-anjolos",
    title: "أصحاب الكهف – الفيلم الكامل",
    description: "عمل درامي تاريخي عن الفتية الذين آمنوا بربهم، منشور على قناة سلام ميديا العربية الموثقة.",
    source: "سلام ميديا العربية · القناة الرسمية",
    category: "فيلم",
    year: "1996",
    posterUrl: "https://i.ytimg.com/vi/TGfxXJgw_WE/hqdefault.jpg",
    embedUrl: "https://www.youtube-nocookie.com/embed/TGfxXJgw_WE?rel=0",
    detailUrl: "https://www.youtube.com/watch?v=TGfxXJgw_WE",
    rightsNote: "تشغيل مضمّن من الناشر الرسمي؛ لا يتم تنزيل الفيديو أو إعادة استضافته."
  },
  {
    id: "salam-muhammad-series-episode-1",
    title: "محمد رسول الله ﷺ – الحلقة الأولى",
    description: "الحلقة الأولى من المسلسل التاريخي الديني عن طفولة النبي ﷺ، وفق وصف الناشر.",
    source: "سلام ميديا العربية · القناة الرسمية",
    category: "مسلسل",
    year: "2026",
    posterUrl: "https://i.ytimg.com/vi/futKTVTBoGE/hqdefault.jpg",
    embedUrl: "https://www.youtube-nocookie.com/embed/futKTVTBoGE?rel=0",
    detailUrl: "https://www.youtube.com/watch?v=futKTVTBoGE",
    rightsNote: "تشغيل مضمّن من الناشر الرسمي؛ لا يتم تنزيل الفيديو أو إعادة استضافته."
  }
];

export async function GET() {
  return NextResponse.json(
    {
      items: OFFICIAL_CATALOG,
      source: "Official publisher embeds",
      message: "",
      catalogNote: "تُضاف الأعمال والحلقات إلى الفهرس بعد التحقق من رابط الناشر الرسمي وملاءمة المحتوى."
    },
    { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } }
  );
}
