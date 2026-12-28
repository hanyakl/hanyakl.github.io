"use client";

import { FormEvent, useMemo, useState } from "react";

type CuratedVideo = {
  id: string;
  title: string;
  kind: "فيلم" | "مسلسل" | "وثائقي";
  description: string;
  publisher: string;
  videoId: string;
  sourceUrl: string;
};

const CURATED_VIDEOS: CuratedVideo[] = [
  {
    id: "al-shayma",
    title: "الشيماء",
    kind: "فيلم",
    description: "فيلم مصري تاريخي يتناول قصة الشيماء ودعوة الإسلام.",
    publisher: "IMedia Movies – القناة الرسمية",
    videoId: "Dw2MAXKBQBQ",
    sourceUrl: "https://www.youtube.com/watch?v=Dw2MAXKBQBQ"
  },
  {
    id: "hijrat-al-rasoul",
    title: "هجرة الرسول",
    kind: "فيلم",
    description: "فيلم مصري عن الهجرة وبدايات الدعوة الإسلامية.",
    publisher: "IMedia Movies – القناة الرسمية",
    videoId: "kokK9C6cNI0",
    sourceUrl: "https://www.youtube.com/watch?v=kokK9C6cNI0"
  },
  {
    id: "omar-bin-al-khattab",
    title: "عمر بن الخطاب – الحلقة الأولى",
    kind: "مسلسل",
    description: "سيرة الفاروق عمر بن الخطاب رضي الله عنه.",
    publisher: "Qatar Television – تلفزيون قطر الرسمي",
    videoId: "poiBVJOvNzo",
    sourceUrl: "https://www.youtube.com/watch?v=poiBVJOvNzo"
  },
  {
    id: "imam-ahmad",
    title: "الإمام أحمد بن حنبل – الحلقة الأولى",
    kind: "مسلسل",
    description: "سيرة الإمام أحمد بن حنبل ورحلته في طلب العلم.",
    publisher: "Almaha TV – المها للإنتاج الفني",
    videoId: "rAOJZMPjxLc",
    sourceUrl: "https://www.youtube.com/watch?v=rAOJZMPjxLc"
  },
  {
    id: "women-prophetic-era",
    title: "نساء عصر النبوة – الحلقة الأولى",
    kind: "وثائقي",
    description: "سير نساء صالحات وأحداث من عصر النبوة.",
    publisher: "شركة غزال للإنتاج والتوزيع الفني",
    videoId: "YGBhT1T87-k",
    sourceUrl: "https://www.youtube.com/watch?v=YGBhT1T87-k"
  }
];

type ArchiveDoc = {
  identifier: string;
  title?: string;
  year?: string;
  description?: string | string[];
  creator?: string | string[];
  mediatype?: string;
};

type MediaItem = {
  identifier: string;
  title: string;
  year: string;
  description: string;
  creator: string;
  license: string;
  licenseUrl: string;
  fileName: string;
  streamUrl: string;
};

const ALLOWED_LICENSES = [
  "publicdomain",
  "public domain",
  "creativecommons.org/publicdomain",
  "creativecommons.org/licenses/by/",
  "creativecommons.org/licenses/by-sa/"
];

function firstText(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value.filter(Boolean).join("، ");
  return value || "";
}

function isAllowedLicense(value: string): boolean {
  const license = value.toLowerCase();
  return ALLOWED_LICENSES.some((allowed) => license.includes(allowed));
}

function isVideoFile(name: string): boolean {
  return /\.(mp4|m4v|webm|ogv|mov)$/i.test(name);
}

export default function MediaLab() {
  const [query, setQuery] = useState("Islamic history");\n  const [curated, setCurated] = useState<CuratedVideo | null>(null);
  const [items, setItems] = useState<MediaItem[]>([]);
  const [selected, setSelected] = useState<MediaItem | null>(null);
  const [status, setStatus] = useState("ابحث عن المواد المرئية؛ ستظهر النتائج حتى إن لم تُذكر لها رخصة.");
  const [loading, setLoading] = useState(false);
  const [showOnlyLicensed, setShowOnlyLicensed] = useState(false);

  const visibleItems = useMemo(
    () => showOnlyLicensed ? items.filter((item) => isAllowedLicense(item.licenseUrl)) : items,
    [items, showOnlyLicensed]
  );

  async function searchArchive(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    setLoading(true);
    setSelected(null);
    setItems([]);
    setStatus("جارٍ البحث عن ملفات الفيديو، دون اشتراط وجود بيانات ترخيص…");

    try {
      const terms = query.trim();
      const q = terms
        ? `mediatype:movies AND (title:(${terms}) OR description:(${terms}))`
        : "mediatype:movies";
      const searchUrl = new URL("https://archive.org/advancedsearch.php");
      searchUrl.searchParams.set("q", q);
      searchUrl.searchParams.append("fl[]", "identifier");
      searchUrl.searchParams.append("fl[]", "title");
      searchUrl.searchParams.append("fl[]", "year");
      searchUrl.searchParams.append("fl[]", "description");
      searchUrl.searchParams.append("fl[]", "creator");
      searchUrl.searchParams.set("rows", "16");
      searchUrl.searchParams.set("page", "1");
      searchUrl.searchParams.set("output", "json");

      const response = await fetch(searchUrl.toString());
      if (!response.ok) throw new Error("تعذر الوصول إلى خدمة البحث.");
      const payload = await response.json();
      const docs: ArchiveDoc[] = payload?.response?.docs || [];

      const checked = await Promise.all(docs.map(async (doc): Promise<MediaItem | null> => {
        try {
          const metaResponse = await fetch(`https://archive.org/metadata/${encodeURIComponent(doc.identifier)}`);
          if (!metaResponse.ok) return null;
          const metadata = await metaResponse.json();
          const licenseUrl = String(metadata?.metadata?.licenseurl || metadata?.metadata?.license || "");
          const files = Array.isArray(metadata?.files) ? metadata.files : [];
          const video = files.find((file: { name?: string; source?: string }) =>
            file?.name && isVideoFile(file.name) && file.source !== "metadata"
          );
          if (!video) return null;
          return {
            identifier: doc.identifier,
            title: firstText(doc.title ? String(doc.title) : metadata?.metadata?.title) || doc.identifier,
            year: firstText(doc.year ? String(doc.year) : metadata?.metadata?.year) || "غير محدد",
            description: firstText(doc.description ? String(doc.description) : metadata?.metadata?.description).slice(0, 420),
            creator: firstText(doc.creator ? String(doc.creator) : metadata?.metadata?.creator) || "غير محدد",
            license: licenseUrl ? "بيانات الترخيص متوفرة — يلزم مراجعتها" : "الترخيص غير موضح",
            licenseUrl,
            fileName: video.name,
            streamUrl: `https://archive.org/download/${encodeURIComponent(doc.identifier)}/${encodeURIComponent(video.name)}`
          };
        } catch {
          return null;
        }
      }));

      const valid = checked.filter((item): item is MediaItem => item !== null);
      setItems(valid);
      const licensedCount = valid.filter((item) => isAllowedLicense(item.licenseUrl)).length;
      setStatus(
        valid.length
          ? `عُثر على ${valid.length} مادة لها ملف فيديو. ${licensedCount} منها تحمل بيانات ترخيص مفتوح مبدئيًا. المواد التي لا يظهر لها ترخيص ستبقى معروضة؛ المشاهدة لا تعني حق إعادة النشر.`
          : "لم نعثر على ملفات فيديو لهذا البحث. جرّب كلمات إنجليزية مختلفة أو عبارة أوسع."
      );
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "حدث خطأ غير متوقع أثناء البحث.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="media-lab" dir="rtl">
      <header className="lab-header">
        <a className="lab-brand" href="/" aria-label="رسالة خير">
          <span className="lab-feather">✦</span>
          <span><b>رسالة خير</b><small>مختبر المكتبة المرئية</small></span>
        </a>
        <span className="lab-badge">بيئة تجريبية مستقلة</span>
      </header>

      <section className="lab-hero">
        <p className="lab-eyebrow">MEDIA DISCOVERY LAB</p>
        <h1>المكتبة المرئية</h1>
        <p>اختبار استدعاء الأفلام والمواد المرئية من مكتبات الإنترنت قبل اعتمادها في المنصة.</p>
        <form className="lab-search" onSubmit={searchArchive}>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="ابحث في Internet Archive (يفضل كلمات إنجليزية)…"
            aria-label="كلمات البحث"
          />
          <button type="submit" disabled={loading}>{loading ? "جارٍ البحث…" : "ابحث في المكتبة"}</button>
        </form>
        <div className="lab-filter-row">
          <label className="lab-check">
            <input type="checkbox" checked={showOnlyLicensed} onChange={(event) => setShowOnlyLicensed(event.target.checked)} />
            تصفية النتائج إلى المواد ذات بيانات الترخيص المفتوح فقط
          </label>
          <span className="lab-source">مصدر إضافي: Internet Archive</span>
        </div>
      </section>

      <section className="lab-curated" aria-labelledby="curated-title">
        <div className="lab-section-heading">
          <div><span className="lab-eyebrow">ARABIC ISLAMIC COLLECTION</span><h2 id="curated-title">مكتبة إسلامية عربية</h2></div>
          <span className="lab-count">{CURATED_VIDEOS.length} مواد موثقة المصدر</span>
        </div>
        <p className="lab-status">مواد عربية من قنوات ناشرين معروفة. اختر العمل لتشغيله داخل الصفحة عبر مشغل YouTube المضمّن.</p>
        <div className="lab-grid">
          {CURATED_VIDEOS.map((video) => (
            <article className="lab-card" key={video.id}>
              <div className="lab-card-art"><span>▶</span><small>{video.kind}</small></div>
              <div className="lab-card-body">
                <h3>{video.title}</h3>
                <p>{video.description}</p>
                <span className="lab-license good">{video.publisher}</span>
                <button className="lab-play" onClick={() => setCurated(video)}>تشغيل داخل رسالة خير</button>
                <a className="lab-source-link" href={video.sourceUrl} target="_blank" rel="noreferrer">صفحة الناشر الأصلية</a>
              </div>
            </article>
          ))}
        </div>
        {curated && (
          <section className="lab-player-panel" aria-live="polite">
            <div className="lab-player-top">
              <div><span className="lab-eyebrow">ARABIC ISLAMIC PLAYER</span><h2>{curated.title}</h2></div>
              <button className="lab-close" onClick={() => setCurated(null)}>إغلاق</button>
            </div>
            <div className="lab-embed-wrap">
              <iframe
                className="lab-embed"
                src={`https://www.youtube-nocookie.com/embed/${curated.videoId}?rel=0`}
                title={curated.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <p className="lab-note">يُعرض الفيديو من خوادم YouTube التابعة للناشر، ولا يتم نسخ المحتوى أو استضافته على رسالة خير. قد تمنع بعض الفيديوهات التضمين؛ عندها استخدم صفحة الناشر الأصلية.</p>
            <a className="lab-source-link" href={curated.sourceUrl} target="_blank" rel="noreferrer">فتح الفيديو الأصلي لدى الناشر</a>
          </section>
        )}
      </section>

      <section className="lab-results" aria-live="polite">
        <div className="lab-section-heading">
          <div><span className="lab-eyebrow">DISCOVER & TEST</span><h2>نتائج الاستكشاف</h2></div>
          <span className="lab-count">{visibleItems.length} مادة</span>
        </div>
        <p className="lab-status">{status}</p>
        {visibleItems.length > 0 && (
          <div className="lab-grid">
            {visibleItems.map((item) => (
              <article className="lab-card" key={item.identifier}>
                <div className="lab-card-art"><span>▶</span><small>{item.year}</small></div>
                <div className="lab-card-body">
                  <h3>{item.title}</h3>
                  <p>{item.description || "لا يوجد وصف متاح لهذه المادة."}</p>
                  <span className={isAllowedLicense(item.licenseUrl) ? "lab-license good" : "lab-license"}>
                    {isAllowedLicense(item.licenseUrl) ? "ترخيص مفتوح مبدئيًا" : "يحتاج مراجعة الترخيص"}
                  </span>
                  <button className="lab-play" onClick={() => setSelected(item)}>اختبار التشغيل</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {selected && (
        <section className="lab-player-panel">
          <div className="lab-player-top">
            <div><span className="lab-eyebrow">INTERNAL PLAYER TEST</span><h2>{selected.title}</h2></div>
            <button className="lab-close" onClick={() => setSelected(null)}>إغلاق</button>
          </div>
          <video className="lab-video" controls playsInline preload="metadata" src={selected.streamUrl}>
            متصفحك لا يدعم تشغيل الفيديو.
          </video>
          <div className="lab-details">
            <p><b>الناشر / المنتج:</b> {selected.creator}</p>
            <p><b>بيانات الترخيص:</b> {selected.license}</p>
            {selected.licenseUrl && <a href={selected.licenseUrl} target="_blank" rel="noreferrer">مراجعة صفحة الترخيص</a>}
            <a href={`https://archive.org/details/${encodeURIComponent(selected.identifier)}`} target="_blank" rel="noreferrer">صفحة المادة الأصلية</a>
          </div>
          <p className="lab-note">ظهور الفيديو هنا لا يعني تلقائيًا أن حقوق إعادة نشره مؤكدة. يجب مراجعة الترخيص وشروط المصدر قبل نقله إلى المنصة الأساسية.</p>
        </section>
      )}

      <footer className="lab-footer">
        <span>رسالة خير · مختبر الاختبار</span>
        <span>لا يتم تعديل صفحة الإنتاج من هذه البيئة</span>
      </footer>
    </main>
  );
}
