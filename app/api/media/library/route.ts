import { NextResponse } from "next/server";

const PUBLISHER = "سلام ميديا العربية · القناة الرسمية الموثقة";
const rightsNote = "الفيديو مستضاف لدى الناشر ويُعرض عبر مشغّل YouTube الرسمي المضمّن. لا يتم تنزيله أو إعادة رفعه. قد يقيّد الناشر التضمين في بعض البلدان أو الأجهزة.";

const OFFICIAL_CATALOG = [
  {
    id: "men-of-anjelos-film",
    title: "أصحاب الكهف – الفيلم الكامل",
    description: "عمل تاريخي درامي عن الفتية الذين آمنوا بربهم وقصة نومهم في الكهف. إنتاج 1996.",
    source: PUBLISHER,
    category: "فيلم",
    year: "1996",
    posterUrl: "https://i.ytimg.com/vi/TGfxXJgw_WE/hqdefault.jpg",
    embedUrl: "https://www.youtube-nocookie.com/embed/TGfxXJgw_WE?rel=0",
    detailUrl: "https://www.youtube.com/watch?v=TGfxXJgw_WE",
    rightsNote
  },
  {
    id: "prophet-joseph-episode-1",
    title: "النبي يوسف الصديق – الحلقة الأولى",
    description: "بداية المسلسل التاريخي عن قصة يوسف عليه السلام. مدة الحلقة نحو 44 دقيقة.",
    source: PUBLISHER,
    category: "مسلسل",
    year: "2009",
    posterUrl: "https://i.ytimg.com/vi/ua_Xv-ahQMg/hqdefault.jpg",
    embedUrl: "https://www.youtube-nocookie.com/embed/ua_Xv-ahQMg?rel=0",
    detailUrl: "https://www.youtube.com/watch?v=ua_Xv-ahQMg",
    series: "النبي يوسف الصديق",
    episode: 1,
    rightsNote
  },
  {
    id: "prophet-joseph-episode-2",
    title: "النبي يوسف الصديق – الحلقة الثانية",
    description: "الحلقة الثانية من المسلسل التاريخي عن قصة يوسف عليه السلام.",
    source: PUBLISHER,
    category: "مسلسل",
    year: "2009",
    posterUrl: "https://i.ytimg.com/vi/UMjBZqLu_OQ/hqdefault.jpg",
    embedUrl: "https://www.youtube-nocookie.com/embed/UMjBZqLu_OQ?rel=0",
    detailUrl: "https://www.youtube.com/watch?v=UMjBZqLu_OQ",
    series: "النبي يوسف الصديق",
    episode: 2,
    rightsNote
  },
  {
    id: "muhammad-messenger-episode-1",
    title: "محمد رسول الله ﷺ – الحلقة الأولى",
    description: "عمل تاريخي درامي يتناول السنوات الأولى من السيرة النبوية، كما يقدمه وصف الناشر. إنتاج 2015.",
    source: PUBLISHER,
    category: "مسلسل",
    year: "2015",
    posterUrl: "https://i.ytimg.com/vi/futKTVTBoGE/hqdefault.jpg",
    embedUrl: "https://www.youtube-nocookie.com/embed/futKTVTBoGE?rel=0",
    detailUrl: "https://www.youtube.com/watch?v=futKTVTBoGE",
    series: "محمد رسول الله ﷺ",
    episode: 1,
    rightsNote
  },
  {
    id: "kingdom-of-solomon-film",
    title: "مملكة سليمان – الفيلم الكامل",
    description: "فيلم تاريخي يتناول قصة النبي سليمان عليه السلام وحكمته وملكه. إنتاج 2009.",
    source: PUBLISHER,
    category: "فيلم",
    year: "2009",
    posterUrl: "https://i.ytimg.com/vi/2TUDe6OkMBE/hqdefault.jpg",
    embedUrl: "https://www.youtube-nocookie.com/embed/2TUDe6OkMBE?rel=0",
    detailUrl: "https://www.youtube.com/watch?v=2TUDe6OkMBE",
    rightsNote
  },
  {
    id: "prophet-ibrahim-film",
    title: "النبي إبراهيم عليه السلام – الفيلم الكامل",
    description: "فيلم تاريخي عن دعوة إبراهيم عليه السلام إلى عبادة الله وترك الأصنام. إنتاج 2005.",
    source: PUBLISHER,
    category: "فيلم",
    year: "2005",
    posterUrl: "https://i.ytimg.com/vi/08U_rDu1_1w/hqdefault.jpg",
    embedUrl: "https://www.youtube-nocookie.com/embed/08U_rDu1_1w?rel=0",
    detailUrl: "https://www.youtube.com/watch?v=08U_rDu1_1w",
    rightsNote
  },
  {
    id: "saint-mary-film",
    title: "السيدة مريم المقدسة – الفيلم الكامل",
    description: "عمل تاريخي درامي عن السيدة مريم عليها السلام، وفق وصف الناشر. إنتاج 2000.",
    source: PUBLISHER,
    category: "فيلم",
    year: "2000",
    posterUrl: "https://i.ytimg.com/vi/3TCqHnTeMgo/hqdefault.jpg",
    embedUrl: "https://www.youtube-nocookie.com/embed/3TCqHnTeMgo?rel=0",
    detailUrl: "https://www.youtube.com/watch?v=3TCqHnTeMgo",
    rightsNote
  }
];

export async function GET() {
  return NextResponse.json(
    {
      items: OFFICIAL_CATALOG,
      source: "Official publisher embeds",
      message: "",
      catalogNote: "فهرس أولي من ناشر موثق. تُضاف الحلقات والأعمال تباعًا بعد التحقق من الرابط والناشر. التضمين الرسمي لا يضمن التوفر في كل بلد."
    },
    { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } }
  );
}
