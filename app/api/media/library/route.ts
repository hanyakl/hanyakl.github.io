import { NextResponse } from "next/server";

export const runtime = "edge";

type MediaCategory = "أفلام إسلامية" | "مسلسلات إسلامية" | "خطب ودروس" | "أطفال وكرتون" | "قصص الأنبياء" | "السيرة النبوية" | "قصص الصحابة" | "تفسير القرآن" | "الحديث النبوي" | "فقه وعبادات";
type ArchiveDoc = { identifier?: string; title?: string; year?: string | number };
type ArchiveFile = { name?: string; format?: string; size?: string };
type ArchiveMetadata = {
  metadata?: { title?: string; description?: string | string[]; creator?: string | string[]; year?: string };
  files?: ArchiveFile[];
};

const SEARCH = "https://archive.org/advancedsearch.php?q=";
const terms = '(title:(Islam OR Islamic OR Quran OR Muslim OR Prophet OR Seerah OR Hadith OR khutbah OR lecture OR sermon OR children OR kids OR cartoon OR animation OR الإسلام OR إسلامي OR القرآن OR السيرة OR المسلمون OR الأنبياء OR خطبة OR محاضرة OR درس OR أطفال OR كرتون OR صحابة OR تاريخ) OR subject:(Islam OR Islamic OR Quran OR Muslim OR Prophet OR Seerah OR Hadith OR children OR cartoon OR الإسلام OR القرآن OR السيرة OR خطب OR دروس OR أطفال OR كرتون) OR description:(Islamic OR Quran OR Muslim OR Prophet OR lecture OR sermon OR children OR الإسلام OR القرآن OR محاضرة OR خطبة OR أطفال))';

const searches: { category: MediaCategory; query: string }[] = [
  { category: "أفلام إسلامية", query: `mediatype:movies AND ${terms}` },
  { category: "مسلسلات إسلامية", query: `mediatype:movies AND (title:(series OR episode OR مسلسل OR حلقات OR السيرة OR الأنبياء) OR subject:(series OR episode OR مسلسل OR سيرة OR أنبياء))` },
  { category: "خطب ودروس", query: `(mediatype:audio OR mediatype:movies) AND (title:(khutbah OR lecture OR sermon OR درس OR دروس OR خطبة OR محاضرة OR تفسير OR موعظة) OR subject:(lecture OR sermon OR khutbah OR تفسير OR دروس OR خطب))` },
  { category: "أطفال وكرتون", query: `mediatype:movies AND (title:(kids OR children OR cartoon OR animation OR أطفال OR كرتون OR قصص الأنبياء) OR subject:(kids OR children OR cartoon OR أطفال OR كرتون OR تعليم))` },
  { category: "قصص الأنبياء", query: `(mediatype:movies OR mediatype:audio) AND (title:("قصص الأنبياء" OR prophets OR prophet OR Moses OR Ibrahim OR Yusuf OR Jesus OR Noah OR الأنبياء OR موسى OR إبراهيم OR يوسف OR نوح OR عيسى) OR subject:(prophets OR قصص الأنبياء OR أنبياء))` },
  { category: "السيرة النبوية", query: `(mediatype:movies OR mediatype:audio) AND (title:("Prophet Muhammad" OR seerah OR sirah OR biography OR السيرة OR "محمد رسول الله" OR غزوات) OR subject:(seerah OR sirah OR السيرة OR السيرة النبوية))` },
  { category: "قصص الصحابة", query: `(mediatype:movies OR mediatype:audio) AND (title:(companions OR sahaba OR sahabah OR صحابة OR الصحابة OR الخلفاء OR "Abu Bakr" OR "Umar ibn") OR subject:(companions OR sahaba OR صحابة OR الصحابة))` },
  { category: "تفسير القرآن", query: `(mediatype:audio OR mediatype:movies) AND (title:(tafsir OR tafseer OR Quran commentary OR تفسير OR تفسير القرآن OR خواطر قرآنية OR الشعراوي OR السعدي) OR subject:(tafsir OR tafseer OR تفسير OR القرآن))` },
  { category: "الحديث النبوي", query: `(mediatype:audio OR mediatype:movies) AND (title:(hadith OR hadeeth OR sunnah OR صحيح البخاري OR صحيح مسلم OR شرح الحديث OR الأربعين النووية OR حديث) OR subject:(hadith OR sunnah OR الحديث OR السنة النبوية))` },
  { category: "فقه وعبادات", query: `(mediatype:audio OR mediatype:movies) AND (title:(fiqh OR worship OR prayer OR fasting OR zakat OR الحج OR الصلاة OR الصيام OR الزكاة OR فقه OR عبادات OR فتاوى) OR subject:(fiqh OR worship OR فقه OR عبادات OR فتاوى))` },
];

function resolveCategory(title: string, fallback: MediaCategory): MediaCategory {
  const rules: [MediaCategory, RegExp][] = [
    ["قصص الصحابة", /صحابي|صحابة|الصحابة|الخلفاء|companions|sahaba|sahabah|abu bakr|umar ibn/i],
    ["تفسير القرآن", /تفسير|tafsir|tafseer|quran commentary|الشعراوي|السعدي/i],
    ["الحديث النبوي", /حديث|الحديث|السنة|hadith|hadeeth|sunnah|البخاري|مسلم/i],
    ["فقه وعبادات", /فقه|عبادات|فتاوى|صلاة|الصيام|زكاة|fiqh|worship|prayer|fasting|zakat/i],
    ["السيرة النبوية", /سيرة|السيرة|غزوة|غزوات|هجرة|seerah|sirah|biography|prophet muhammad/i],
    ["قصص الأنبياء", /الأنبياء|أنبياء|موسى|إبراهيم|يوسف|نوح|عيسى|prophets|moses|ibrahim|yusuf|noah/i],
    ["أطفال وكرتون", /طفل|أطفال|كرتون|انيميشن|animation|cartoon|kids|children/i],
    ["خطب ودروس", /خطبة|خطب|درس|دروس|محاضرة|محاضرات|موعظة|lecture|sermon|khutbah|lesson/i],
    ["مسلسلات إسلامية", /مسلسل|حلقات|الحلقة|series|episode|season/i],
  ];
  return rules.find(([, pattern]) => pattern.test(title))?.[0] ?? fallback;
}

function clean(value: string) {
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 420);
}

async function readItem(item: ArchiveDoc, category: MediaCategory) {
  if (!item.identifier) return null;
  try {
    const response = await fetch(`https://archive.org/metadata/${encodeURIComponent(item.identifier)}`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(6500),
    });
    if (!response.ok) return null;
    const data = await response.json() as ArchiveMetadata;
    const metadata = data.metadata ?? {};
    const resolvedTitle = String(metadata.title ?? item.title ?? item.identifier);
    // Keep the specifically removed title out of search results even when the archive returns it again.
    if (/^(?:فيلم\\s*)?هجرة الرسول(?:\\s*\\(.*\\))?$/i.test(resolvedTitle.trim())
      || /^the migration of (?:the )?prophet(?: muhammad)?$/i.test(resolvedTitle.trim())) return null;
    const candidates = (data.files ?? [])
      .filter((entry) => {
        const name = entry.name ?? "";
        const size = Number(entry.size ?? 0);
        return /\.(mp4|m4v|webm|ogv|mp3|m4a|ogg|oga|wav)$/i.test(name)
          && !/(thumb|sample|preview|trailer|teaser|_meta\.xml|_files\.xml|\.torrent$)/i.test(name)
          && !/(^|\/)(\.|__)/.test(name)
          && size >= 100_000;
      })
      .sort((left, right) => {
        const rank = (name: string) => {
          const lower = name.toLowerCase();
          if (/\.mp4$/.test(lower)) return 0;
          if (/\.m4v$/.test(lower)) return 1;
          if (/\.webm$/.test(lower)) return 2;
          if (/\.ogv$/.test(lower)) return 3;
          if (/\.mp3$/.test(lower)) return 4;
          if (/\.m4a$/.test(lower)) return 5;
          if (/\.ogg$/.test(lower)) return 6;
          if (/\.oga$/.test(lower)) return 7;
          return 8;
        };
        const typeDifference = rank(left.name ?? "") - rank(right.name ?? "");
        if (typeDifference !== 0) return typeDifference;
        return Number(right.size ?? 0) - Number(left.size ?? 0);
      });
    const file = candidates[0];
    if (!file?.name) return null;
    const description = Array.isArray(metadata.description) ? metadata.description.join(" ") : metadata.description ?? "";
    const creator = Array.isArray(metadata.creator) ? metadata.creator.join(", ") : metadata.creator ?? "";
    const isAudio = /\.(mp3|m4a|ogg|oga|wav)$/i.test(file.name);
    return {
      id: item.identifier,
      title: metadata.title ?? item.title ?? item.identifier,
      year: metadata.year ?? String(item.year ?? ""),
      creator,
      description: clean(String(description)) || "مادة من أرشيف الوسائط.",
      category: resolveCategory(String(metadata.title ?? item.title ?? ""), category),
      source: "Internet Archive",
      mediaType: isAudio ? "audio" : "video",
      streamUrl: `https://archive.org/download/${encodeURIComponent(item.identifier)}/${file.name.split("/").map(encodeURIComponent).join("/")}`,
      detailUrl: `https://archive.org/details/${encodeURIComponent(item.identifier)}`,
      posterUrl: `https://archive.org/services/img/${encodeURIComponent(item.identifier)}`,
      format: isAudio ? file.name.split(".").pop()?.toUpperCase() : "Video",
    };
  } catch {
    return null;
  }
}

async function searchCategory(category: MediaCategory, query: string) {
  const fields = ["identifier", "title", "year"];
  const url = `${SEARCH}${encodeURIComponent(query)}&${fields.map((field) => `fl[]=${field}`).join("&")}&rows=45&page=1&output=json&sort[]=downloads+desc`;
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error("Archive search unavailable");
  const payload = await response.json() as { response?: { docs?: ArchiveDoc[] } };
  const docs = payload.response?.docs ?? [];
  const results = [];
  for (let index = 0; index < docs.length; index += 8) {
    const batch = await Promise.all(docs.slice(index, index + 8).map((item) => readItem(item, category)));
    results.push(...batch.filter((entry): entry is NonNullable<typeof entry> => Boolean(entry)));
    if (results.length >= 18) break;
  }
  return results;
}

export async function GET() {
  try {
    const groups = await Promise.all(searches.map(async ({ category, query }) => {
      try { return await searchCategory(category, query); }
      catch { return []; }
    }));
    const byId = new Map<string, (typeof groups)[number][number]>();
    for (const item of groups.flat()) {
      const existing = byId.get(item.id);
      if (!existing) {
        byId.set(item.id, item);
        continue;
      }
      // Category resolution is title-first and deterministic; retain the first copy on ties.
      // This prevents the same archive item from moving between sections based on search order.
    }
    const items = [...byId.values()];
    return NextResponse.json(
      { items, source: "Internet Archive", categories: searches.map((entry) => entry.category), total: items.length },
      { headers: { "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600" } },
    );
  } catch {
    return NextResponse.json(
      { items: [], source: "Internet Archive", message: "تعذر تحميل فهرس المواد الآن." },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }
}
