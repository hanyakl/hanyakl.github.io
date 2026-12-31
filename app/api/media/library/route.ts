import { NextResponse } from "next/server";

export const runtime = "edge";

type ArchiveDoc = { identifier?: string; title?: string; year?: string | number };
type MediaCategory = "أفلام إسلامية" | "مسلسلات إسلامية" | "خطب ودروس" | "أطفال وكرتون";

function classify(title: string, description: string): MediaCategory {
  const text = (title + " " + description).toLowerCase();
  if (/طفل|أطفال|كرتون|انيميشن|animation|cartoon|kids|children/.test(text)) return "أطفال وكرتون";
  if (/خطبة|خطب|درس|دروس|محاضرة|محاضرات|موعظة|lecture|sermon|khutbah|lesson/.test(text)) return "خطب ودروس";
  if (/مسلسل|حلقات|الحلقة|series|episode|season/.test(text)) return "مسلسلات إسلامية";
  return "أفلام إسلامية";
}
type ArchiveFile = { name?: string; format?: string; size?: string };
type ArchiveMetadata = {
  metadata?: { title?: string; description?: string | string[]; creator?: string | string[]; year?: string; licenseurl?: string; rights?: string };
  files?: ArchiveFile[];
};

const SEARCH = "https://archive.org/advancedsearch.php?q=";
const query = 'mediatype:movies AND (title:(Islam OR Quran OR Muslim OR Prophet OR Seerah OR Hadith OR khutbah OR lecture OR sermon OR children OR kids OR cartoon OR animation OR الإسلام OR إسلامي OR القرآن OR السيرة OR المسلمون OR الأنبياء OR خطبة OR محاضرة OR درس OR أطفال OR كرتون OR صحابة OR تاريخ) OR subject:(Islam OR Quran OR Muslim OR Prophet OR Seerah OR Hadith OR Islamic OR children OR cartoon OR الإسلام OR القرآن OR السيرة OR خطب OR دروس OR أطفال OR كرتون))';
const fields = "identifier,title,year";

async function readItem(item: ArchiveDoc) {
  if (!item.identifier) return null;
  try {
    const response = await fetch(`https://archive.org/metadata/${encodeURIComponent(item.identifier)}`, {
      headers: { "Accept": "application/json" },
      signal: AbortSignal.timeout(6500),
    });
    if (!response.ok) return null;
    const data = await response.json() as ArchiveMetadata;
    const metadata = data.metadata ?? {};
    const license = metadata.licenseurl ?? metadata.rights ?? "";
    if (!/creativecommons\.org\/licenses\/(by|by-sa)|public.?domain/i.test(license)) return null;
    const file = (data.files ?? []).find((entry) => {
      const name = entry.name ?? "";
      return /\.(mp4|webm)$/i.test(name) && !/thumb|sample|preview/i.test(name);
    });
    if (!file?.name) return null;
    const description = Array.isArray(metadata.description) ? metadata.description.join(" ") : metadata.description ?? "";
    const creator = Array.isArray(metadata.creator) ? metadata.creator.join(", ") : metadata.creator ?? "";
    return {
      id: item.identifier,
      title: metadata.title ?? item.title ?? item.identifier,
      year: metadata.year ?? String(item.year ?? ""),
      creator,
      description: String(description).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").slice(0, 420),
      category: classify(String(metadata.title ?? item.title ?? ""), String(description)),
      license,
      source: "Internet Archive · ترخيص مفتوح",
      streamUrl: `https://archive.org/download/${encodeURIComponent(item.identifier)}/${file.name.split("/").map(encodeURIComponent).join("/")}`,
      detailUrl: `https://archive.org/details/${encodeURIComponent(item.identifier)}`,
      posterUrl: `https://archive.org/services/img/${encodeURIComponent(item.identifier)}`,
      format: file.name.toLowerCase().endsWith(".webm") ? "WebM" : "MP4",
    };
  } catch {
    return null;
  }
}

export async function GET() {
  try {
    const url = `${SEARCH}${encodeURIComponent(query)}&fl[]=${fields.split(",").join("&fl[]=")}&rows=60&page=1&output=json`;
    const response = await fetch(url, {
      headers: { "Accept": "application/json" },
      signal: AbortSignal.timeout(9000),
      next: { revalidate: 1800 },
    });
    if (!response.ok) throw new Error("Archive search unavailable");
    const payload = await response.json() as { response?: { docs?: ArchiveDoc[] } };
    const docs = payload.response?.docs ?? [];
    const results: NonNullable<Awaited<ReturnType<typeof readItem>>>[] = [];
    for (let index = 0; index < docs.length; index += 8) {
      const batch = await Promise.all(docs.slice(index, index + 8).map(readItem));
      results.push(...batch.filter((entry): entry is NonNullable<typeof entry> => Boolean(entry)));
      if (results.length >= 24) break;
    }
    return NextResponse.json(
      { items: results.slice(0, 24), source: "Internet Archive", rightsFiltered: true },
      { headers: { "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600" } },
    );
  } catch {
    return NextResponse.json(
      { items: [], source: "Internet Archive", rightsFiltered: true, message: "تعذر تحميل الفهرس المفتوح الآن." },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }
}
