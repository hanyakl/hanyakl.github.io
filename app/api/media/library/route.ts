import { NextResponse } from "next/server";

export const runtime = "edge";

type ArchiveDoc = { identifier?: string; title?: string; year?: string | number };
type ArchiveFile = { name?: string; format?: string; size?: string; source?: string };
type ArchiveMetadata = {
  metadata?: {
    title?: string;
    description?: string | string[];
    creator?: string | string[];
    year?: string;
    licenseurl?: string;
    rights?: string;
  };
  files?: ArchiveFile[];
};

const SEARCH = "https://archive.org/advancedsearch.php";
const SEARCH_QUERY =
  'mediatype:movies AND (title:Islam OR title:Quran OR title:Muslim OR title:Prophet OR title:الاسلام OR title:القرآن OR title:السيرة OR subject:Islam OR subject:Quran OR subject:Muslim OR subject:الاسلام OR subject:القرآن)';

function cleanText(value: string | string[] | undefined, max = 420) {
  const text = Array.isArray(value) ? value.join(" ") : value ?? "";
  return text.replace(/<[^>]*>/g, " ").replace(/&nbsp;/gi, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

function hasReusableRights(metadata: NonNullable<ArchiveMetadata["metadata"]>) {
  const rights = `${metadata.licenseurl ?? ""} ${metadata.rights ?? ""}`;
  return /creativecommons\.org\/(licenses\/(by|by-sa)|publicdomain\/)|public\s*domain/i.test(rights);
}

async function readItem(item: ArchiveDoc) {
  if (!item.identifier) return null;
  try {
    const response = await fetch(
      `https://archive.org/metadata/${encodeURIComponent(item.identifier)}`,
      { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(7000) },
    );
    if (!response.ok) return null;
    const data = (await response.json()) as ArchiveMetadata;
    const metadata = data.metadata;
    if (!metadata || !hasReusableRights(metadata)) return null;

    const files = data.files ?? [];
    const playable = files
      .filter((file) => {
        const name = file.name ?? "";
        return /\.mp4$/i.test(name) && !/(thumb|sample|preview|_meta|_files)/i.test(name);
      })
      .sort((a, b) => {
        const aSize = Number(a.size ?? 0);
        const bSize = Number(b.size ?? 0);
        // Prefer a reasonably sized web MP4 over tiny previews.
        const aPenalty = aSize > 0 && aSize < 5_000_000 ? 1 : 0;
        const bPenalty = bSize > 0 && bSize < 5_000_000 ? 1 : 0;
        return aPenalty - bPenalty || bSize - aSize;
      });
    const file = playable[0];
    if (!file?.name) return null;

    const identifier = item.identifier;
    const creator = cleanText(metadata.creator, 120);
    return {
      id: identifier,
      title: cleanText(metadata.title, 160) || cleanText(item.title, 160) || identifier,
      year: metadata.year ?? String(item.year ?? ""),
      creator,
      description: cleanText(metadata.description),
      license: metadata.licenseurl ?? metadata.rights ?? "",
      source: "Internet Archive · ترخيص مفتوح",
      streamUrl: `https://archive.org/download/${encodeURIComponent(identifier)}/${file.name.split("/").map(encodeURIComponent).join("/")}`,
      detailUrl: `https://archive.org/details/${encodeURIComponent(identifier)}`,
      posterUrl: `https://archive.org/services/img/${encodeURIComponent(identifier)}`,
      format: "MP4",
    };
  } catch {
    return null;
  }
}

export async function GET() {
  try {
    const params = new URLSearchParams({
      q: SEARCH_QUERY,
      "fl[]": "identifier",
      rows: "36",
      page: "1",
      output: "json",
      "sort[]": "downloads desc",
    });
    params.append("fl[]", "title");
    params.append("fl[]", "year");

    const response = await fetch(`${SEARCH}?${params.toString()}`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(10000),
      next: { revalidate: 900 },
    });
    if (!response.ok) throw new Error(`Archive search HTTP ${response.status}`);
    const payload = (await response.json()) as {
      response?: { docs?: ArchiveDoc[]; numFound?: number };
    };
    const docs = payload.response?.docs ?? [];

    // Resolve a small batch concurrently to avoid slow sequential metadata lookups.
    const resolved = await Promise.all(docs.slice(0, 18).map(readItem));
    const items = resolved.filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

    return NextResponse.json(
      {
        items: items.slice(0, 18),
        source: "Internet Archive",
        rightsFiltered: true,
        totalFound: payload.response?.numFound ?? docs.length,
        message: items.length
          ? ""
          : "لم يعثر الفهرس الآن على ملفات MP4 موثقة بترخيص مفتوح. جرّب التحديث لاحقًا.",
      },
      { headers: { "Cache-Control": "public, s-maxage=900, stale-while-revalidate=1800" } },
    );
  } catch (error) {
    return NextResponse.json(
      {
        items: [],
        source: "Internet Archive",
        rightsFiltered: true,
        message: "تعذر الاتصال بمكتبة المرئيات الخارجية الآن. أعد المحاولة بعد قليل.",
        detail: error instanceof Error ? error.message : "Unknown media index error",
      },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }
}
