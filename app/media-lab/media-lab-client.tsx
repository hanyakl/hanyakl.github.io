"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";

type ArchiveDoc = {
  identifier: string;
  title?: string;
  year?: string | number;
  description?: string | string[];
  creator?: string | string[];
};

type MediaItem = {
  identifier: string;
  title: string;
  year: string;
  description: string;
  creator: string;
  fileName: string;
  streamUrl: string;
  size: number;
};

const QUICK_SEARCHES = [
  "مسلسل تاريخي",
  "فيلم ديني",
  "Islamic history",
  "Arabic historical",
  "قصص الأنبياء",
  "Egyptian Arabic film"
];

function textValue(value: string | string[] | number | undefined): string {
  if (Array.isArray(value)) return value.filter(Boolean).join("، ");
  return value == null ? "" : String(value);
}

function isPlayableFile(file: { name?: string; source?: string; size?: string; format?: string }): boolean {
  if (!file.name || file.source === "metadata") return false;
  if (!/\.(mp4|m4v|webm|ogv)$/i.test(file.name)) return false;
  const size = Number(file.size || 0);
  return Number.isFinite(size) && size > 0;
}

export default function MediaLab() {
  const [query, setQuery] = useState("مسلسل تاريخي");
  const [items, setItems] = useState<MediaItem[]>([]);
  const [selected, setSelected] = useState<MediaItem | null>(null);
  const [status, setStatus] = useState("جارٍ تجهيز نتائج البحث عن الأعمال العربية والتاريخية…");
  const [loading, setLoading] = useState(false);
  const [playbackStatus, setPlaybackStatus] = useState("");

  const searchArchive = useCallback(async (terms: string) => {
    const normalized = terms.trim();
    if (!normalized) return;
    setQuery(normalized);
    setLoading(true);
    setSelected(null);
    setItems([]);
    setPlaybackStatus("");
    setStatus("جارٍ البحث عن أفلام ومسلسلات وفحص وجود ملفات فيديو قابلة للتشغيل…");

    try {
      const aliases: Record<string, string[]> = {
        "فيلم ديني": ["فيلم ديني", "فيلم اسلامي", "أفلام إسلامية", "islamic film", "religious film", "prophet stories"],
        "Islamic history": ["Islamic history", "Islamic historical", "مسلسل تاريخي", "تاريخ إسلامي", "islamic movie"],
        "Arabic historical": ["Arabic historical", "مسلسل تاريخي عربي", "مسلسل تاريخي", "فيلم تاريخي عربي", "historical Arabic series"],
        "قصص الأنبياء": ["قصص الأنبياء", "قصص الانبياء", "prophets stories", "prophet stories", "قصص دينية"],
        "Egyptian Arabic film": ["Egyptian Arabic film", "Egyptian movie", "فيلم مصري", "أفلام مصرية", "Arabic movie"],
        "مسلسل تاريخي": ["مسلسل تاريخي", "مسلسلات تاريخية", "مسلسل تاريخي عربي", "historical Arabic series", "Arabic historical drama"]
      };
      const terms = [...new Set([normalized, ...(aliases[normalized] || [])])];
      const searches = await Promise.all(
        terms.map(async (term) => {
          const searchUrl = new URL("https://archive.org/advancedsearch.php");
          searchUrl.searchParams.set(
            "q",
            `mediatype:movies AND (title:"${term}" OR description:"${term}" OR subject:"${term}")`
          );
          ["identifier", "title", "year", "description", "creator"].forEach((field) =>
            searchUrl.searchParams.append("fl[]", field)
          );
          searchUrl.searchParams.set("rows", "40");
          searchUrl.searchParams.set("page", "1");
          searchUrl.searchParams.set("output", "json");
          searchUrl.searchParams.set("sort[]", "downloads desc");
          const response = await fetch(searchUrl.toString());
          if (!response.ok) return [];
          const payload = await response.json();
          return (payload?.response?.docs || []) as ArchiveDoc[];
        })
      );
      const docs = [...new Map(searches.flat().map((doc) => [doc.identifier, doc])).values()];

      const checked = await Promise.all(
        docs.map(async (doc): Promise<MediaItem | null> => {
          try {
            const metadataResponse = await fetch(
              `https://archive.org/metadata/${encodeURIComponent(doc.identifier)}`
            );
            if (!metadataResponse.ok) return null;
            const metadata = await metadataResponse.json();
            const files = Array.isArray(metadata?.files) ? metadata.files : [];
            const candidates = files
              .filter((file: { name?: string; source?: string; size?: string; format?: string }) =>
                isPlayableFile(file)
              )
              .sort((a: { name?: string; size?: string }, b: { name?: string; size?: string }) => {
                const aMp4 = /\.mp4$/i.test(a.name || "") ? 1 : 0;
                const bMp4 = /\.mp4$/i.test(b.name || "") ? 1 : 0;
                return bMp4 - aMp4 || Number(b.size || 0) - Number(a.size || 0);
              });
            const video = candidates[0];
            if (!video) return null;

            return {
              identifier: doc.identifier,
              title: textValue(doc.title || metadata?.metadata?.title) || doc.identifier,
              year: textValue(doc.year || metadata?.metadata?.year) || "غير محدد",
              description: textValue(doc.description || metadata?.metadata?.description).slice(0, 300),
              creator: textValue(doc.creator || metadata?.metadata?.creator) || "غير محدد",
              fileName: video.name,
              streamUrl: `https://archive.org/download/${encodeURIComponent(doc.identifier)}/${video.name
                .split("/")
                .map(encodeURIComponent)
                .join("/")}`,
              size: Number(video.size || 0)
            };
          } catch {
            return null;
          }
        })
      );

      const valid = checked.filter((item): item is MediaItem => item !== null);
      setItems(valid);
      setStatus(
        valid.length
          ? `ظهرت ${valid.length} نتيجة تحتوي على ملف فيديو مباشر. اضغط تشغيل لاختبار الملف داخل المشغل.`
          : "لم يظهر ملف فيديو مباشر لهذه العبارة. جرّب أحد التصنيفات المقترحة أو اكتب عنوانًا آخر."
      );
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "حدث خطأ أثناء البحث.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void searchArchive("مسلسل تاريخي");
  }, [searchArchive]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void searchArchive(query);
  }

  function chooseItem(item: MediaItem) {
    setSelected(item);
    setPlaybackStatus("جارٍ تحميل ملف الفيديو داخل المشغل…");
  }

  return (
    <main className="media-lab" dir="rtl">
      <header className="lab-header">
        <a className="lab-brand" href="/" aria-label="رسالة خير">
          <span className="lab-feather">✦</span>
          <span><b>رسالة خير</b><small>مكتبة الأفلام والمسلسلات</small></span>
        </a>
        <span className="lab-badge">مكتبة تجريبية</span>
      </header>

      <section className="lab-hero">
        <p className="lab-eyebrow">RESALAT KHAIR · CINEMA</p>
        <h1>الأفلام والمسلسلات</h1>
        <p>أعمال عربية وإسلامية وتاريخية، مع فحص وجود ملف فيديو مباشر قبل عرضه. لا يشترط وجود بيانات ترخيص مفتوح لظهور نتيجة البحث.</p>
        <form className="lab-search" onSubmit={handleSubmit}>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="اكتب اسم الفيلم أو المسلسل…"
            aria-label="اسم الفيلم أو المسلسل"
          />
          <button type="submit" disabled={loading}>{loading ? "جارٍ البحث…" : "بحث"}</button>
        </form>
        <div className="lab-quick-searches" aria-label="تصنيفات سريعة">
          {QUICK_SEARCHES.map((term) => (
            <button
              key={term}
              type="button"
              className="lab-chip"
              disabled={loading}
              onClick={() => void searchArchive(term)}
            >
              {term}
            </button>
          ))}
        </div>
        <div className="lab-filter-row">
          <span className="lab-source">المصدر: Internet Archive · ملفات فيديو مباشرة</span>
        </div>
      </section>

      <section className="lab-results" aria-live="polite">
        <div className="lab-section-heading">
          <div><span className="lab-eyebrow">PLAYABLE VIDEO FILES</span><h2>نتائج المكتبة</h2></div>
          <span className="lab-count">{items.length} مادة</span>
        </div>
        <p className="lab-status">{status}</p>
        <div className="lab-grid">
          {items.map((item) => (
            <article className="lab-card" key={item.identifier}>
              <div className="lab-card-art"><span>▶</span><small>{item.year}</small></div>
              <div className="lab-card-body">
                <h3>{item.title}</h3>
                <p>{item.description || "لا يوجد وصف متاح."}</p>
                <span className="lab-license">ملف فيديو مباشر · {(item.size / (1024 * 1024)).toFixed(1)} MB</span>
                <button className="lab-play" type="button" onClick={() => chooseItem(item)}>
                  تشغيل داخل رسالة خير
                </button>
              </div>
            </article>
          ))}
        </div>
        {items.length === 0 && !loading && <p className="lab-status">لا توجد نتائج بعد. اختر تصنيفًا سريعًا أو ابحث باسم العمل.</p>}
      </section>

      {selected && (
        <section className="lab-player-panel" aria-live="polite">
          <div className="lab-player-top">
            <div><span className="lab-eyebrow">RESALAT KHAIR PLAYER</span><h2>{selected.title}</h2></div>
            <button className="lab-close" type="button" onClick={() => { setSelected(null); setPlaybackStatus(""); }}>إغلاق</button>
          </div>
          <video
            key={selected.identifier}
            className="lab-video"
            controls
            playsInline
            preload="metadata"
            src={selected.streamUrl}
            onLoadStart={() => setPlaybackStatus("جارٍ الاتصال بملف الفيديو…")}
            onCanPlay={() => setPlaybackStatus("الفيديو جاهز للتشغيل داخل المشغل.")}
            onPlaying={() => setPlaybackStatus("يعمل الفيديو الآن داخل رسالة خير.")}
            onError={() => setPlaybackStatus("تعذر تشغيل هذا الملف؛ قد يكون محذوفًا أو يمنع المصدر الوصول المباشر.")}
          />
          <p className="lab-status">{playbackStatus}</p>
          <div className="lab-details">
            <p><b>المنتج:</b> {selected.creator}</p>
            <p><b>السنة:</b> {selected.year}</p>
            <a href={`https://archive.org/details/${encodeURIComponent(selected.identifier)}`} target="_blank" rel="noreferrer">بيانات المصدر</a>
          </div>
          <p className="lab-note">وجود نتيجة في الأرشيف لا يعني أن حقوق إعادة نشرها متحققة. التشغيل هنا يختبر الملف المتاح مباشرة، ولا يتجاوز حماية أي مصدر.</p>
        </section>
      )}

      <footer className="lab-footer">
        <span>رسالة خير · مكتبة الأفلام والمسلسلات</span>
        <span>صفحة تجريبية مستقلة عن نسخة الإنتاج</span>
      </footer>
    </main>
  );
}
