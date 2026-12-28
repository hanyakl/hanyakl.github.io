"use client";

import { FormEvent, useMemo, useState } from "react";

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
  licenseUrl: string;
  fileName: string;
  streamUrl: string;
  size: number;
};

const OPEN_LICENSES = [
  "creativecommons.org/publicdomain/zero/",
  "creativecommons.org/publicdomain/mark/",
  "creativecommons.org/licenses/by/",
  "creativecommons.org/licenses/by-sa/"
];

function textValue(value: string | string[] | number | undefined): string {
  if (Array.isArray(value)) return value.filter(Boolean).join("، ");
  return value == null ? "" : String(value);
}

function isOpenLicense(value: string): boolean {
  const normalized = value.toLowerCase();
  return OPEN_LICENSES.some((license) => normalized.includes(license));
}

function isPlayableFile(file: { name?: string; source?: string; size?: string; format?: string }): boolean {
  if (!file.name || file.source === "metadata") return false;
  if (!/\.(mp4|m4v|webm|ogv)$/i.test(file.name)) return false;
  const size = Number(file.size || 0);
  return Number.isFinite(size) && size > 0;
}

export default function MediaLab() {
  const [query, setQuery] = useState("Arabic Islamic documentary");
  const [items, setItems] = useState<MediaItem[]>([]);
  const [selected, setSelected] = useState<MediaItem | null>(null);
  const [status, setStatus] = useState("ابحث عن مواد مرئية عربية ذات ترخيص مفتوح وملف فيديو مباشر.");
  const [loading, setLoading] = useState(false);
  const [licensedOnly, setLicensedOnly] = useState(true);
  const [playbackStatus, setPlaybackStatus] = useState("");

  const visibleItems = useMemo(
    () => licensedOnly ? items.filter((item) => isOpenLicense(item.licenseUrl)) : items,
    [items, licensedOnly]
  );

  async function searchArchive(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    const terms = query.trim();
    if (!terms) {
      setStatus("اكتب موضوعًا أو عنوانًا للبحث.");
      return;
    }

    setLoading(true);
    setSelected(null);
    setItems([]);
    setPlaybackStatus("");
    setStatus("جارٍ البحث في Internet Archive وفحص بيانات الترخيص وملفات الفيديو…");

    try {
      const searchUrl = new URL("https://archive.org/advancedsearch.php");
      searchUrl.searchParams.set("q", `mediatype:movies AND (title:("${terms}") OR description:("${terms}"))`);
      ["identifier", "title", "year", "description", "creator"].forEach((field) => searchUrl.searchParams.append("fl[]", field));
      searchUrl.searchParams.set("rows", "30");
      searchUrl.searchParams.set("page", "1");
      searchUrl.searchParams.set("output", "json");

      const response = await fetch(searchUrl.toString());
      if (!response.ok) throw new Error("تعذر الوصول إلى خدمة البحث في Internet Archive.");
      const payload = await response.json();
      const docs: ArchiveDoc[] = payload?.response?.docs || [];

      const checked = await Promise.all(docs.map(async (doc): Promise<MediaItem | null> => {
        try {
          const metadataResponse = await fetch(`https://archive.org/metadata/${encodeURIComponent(doc.identifier)}`);
          if (!metadataResponse.ok) return null;
          const metadata = await metadataResponse.json();
          const licenseUrl = String(metadata?.metadata?.licenseurl || metadata?.metadata?.license || "");
          if (!isOpenLicense(licenseUrl)) return null;

          const files = Array.isArray(metadata?.files) ? metadata.files : [];
          const video = files.find((file: { name?: string; source?: string; size?: string; format?: string }) => isPlayableFile(file));
          if (!video) return null;

          return {
            identifier: doc.identifier,
            title: textValue(doc.title || metadata?.metadata?.title) || doc.identifier,
            year: textValue(doc.year || metadata?.metadata?.year) || "غير محدد",
            description: textValue(doc.description || metadata?.metadata?.description).slice(0, 360),
            creator: textValue(doc.creator || metadata?.metadata?.creator) || "غير محدد",
            licenseUrl,
            fileName: video.name,
            streamUrl: `https://archive.org/download/${encodeURIComponent(doc.identifier)}/${video.name.split("/").map(encodeURIComponent).join("/")}`,
            size: Number(video.size || 0)
          };
        } catch {
          return null;
        }
      }));

      const valid = checked.filter((item): item is MediaItem => item !== null);
      setItems(valid);
      setStatus(
        valid.length
          ? `عُثر على ${valid.length} مادة بملف فيديو مباشر وبيانات ترخيص مفتوح مبدئيًا. يبدأ التحقق النهائي من التشغيل عند اختيار المادة.`
          : "لم نعثر على مواد تطابق البحث وتستوفي شروط الترخيص المفتوح ووجود ملف فيديو مباشر. جرّب عبارة بحث أخرى."
      );
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "حدث خطأ أثناء البحث.");
    } finally {
      setLoading(false);
    }
  }

  function chooseItem(item: MediaItem) {
    setSelected(item);
    setPlaybackStatus("جارٍ تحميل ملف الفيديو داخل مشغل رسالة خير…");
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
        <p className="lab-eyebrow">RESALAT KHAIR · MEDIA LIBRARY</p>
        <h1>المكتبة المرئية</h1>
        <p>بحث عن مواد عربية وإسلامية قابلة للتشغيل داخل مشغل رسالة خير، مع استبعاد المصادر التي لا تعرض ترخيصًا مفتوحًا واضحًا.</p>
        <form className="lab-search" onSubmit={searchArchive}>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="عنوان فيلم أو موضوع إسلامي…" aria-label="كلمات البحث" />
          <button type="submit" disabled={loading}>{loading ? "جارٍ الفحص…" : "ابحث وافحص"}</button>
        </form>
        <div className="lab-filter-row">
          <label className="lab-check">
            <input type="checkbox" checked={licensedOnly} onChange={(event) => setLicensedOnly(event.target.checked)} />
            إظهار المواد ذات الترخيص المفتوح فقط
          </label>
          <span className="lab-source">المصدر: Internet Archive</span>
        </div>
      </section>

      <section className="lab-results" aria-live="polite">
        <div className="lab-section-heading">
          <div><span className="lab-eyebrow">DIRECT VIDEO FILES</span><h2>مواد قابلة للاختبار</h2></div>
          <span className="lab-count">{visibleItems.length} مادة</span>
        </div>
        <p className="lab-status">{status}</p>
        <div className="lab-grid">
          {visibleItems.map((item) => (
            <article className="lab-card" key={item.identifier}>
              <div className="lab-card-art"><span>▶</span><small>{item.year}</small></div>
              <div className="lab-card-body">
                <h3>{item.title}</h3>
                <p>{item.description || "لا يوجد وصف متاح."}</p>
                <span className="lab-license good">بيانات ترخيص مفتوح · {(item.size / (1024 * 1024)).toFixed(1)} MB</span>
                <button className="lab-play" type="button" onClick={() => chooseItem(item)}>تشغيل في مشغل رسالة خير</button>
              </div>
            </article>
          ))}
        </div>
        {visibleItems.length === 0 && !loading && <p className="lab-status">لا توجد نتائج مستوفية حاليًا. لن نعرض فيديوهات شكلية أو روابط غير مفحوصة.</p>}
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
            onCanPlay={() => setPlaybackStatus("الفيديو جاهز للتشغيل داخل رسالة خير.")}
            onPlaying={() => setPlaybackStatus("يعمل الفيديو الآن داخل مشغل رسالة خير.")}
            onError={() => setPlaybackStatus("فشل تشغيل هذا الملف من المصدر؛ لم يتم اعتماده ضمن المواد العاملة.")}
          />
          <p className="lab-status">{playbackStatus}</p>
          <div className="lab-details">
            <p><b>المنتج:</b> {selected.creator}</p>
            <p><b>السنة:</b> {selected.year}</p>
            <a href={selected.licenseUrl} target="_blank" rel="noreferrer">مراجعة الترخيص</a>
            <a href={`https://archive.org/details/${encodeURIComponent(selected.identifier)}`} target="_blank" rel="noreferrer">صفحة المادة في الأرشيف</a>
          </div>
          <p className="lab-note">لا تُعتمد المادة نهائيًا إلا بعد ظهور حالة «يعمل الفيديو الآن» والتأكد من شروط الترخيص. هذه صفحة اختبار مستقلة ولا تغيّر نسخة المنصة المنشورة.</p>
        </section>
      )}

      <footer className="lab-footer">
        <span>رسالة خير · مختبر المكتبة المرئية</span>
        <span>لا يتم تعديل صفحة الإنتاج من هذه البيئة</span>
      </footer>
    </main>
  );
}
