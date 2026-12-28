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
  mediaKind: "audio" | "video";
};

const QUICK_SEARCHES = [
  { label: "أفلام دينية إسلامية", terms: ["أفلام دينية إسلامية", "فيلم إسلامي", "فيلم ديني", "islamic film", "religious movie", "prophet stories"] },
  { label: "مسلسلات عربية تاريخية", terms: ["مسلسلات عربية تاريخية", "مسلسل تاريخي عربي", "مسلسل تاريخي", "Arabic historical series", "historical Arabic drama"] },
  { label: "كرتون إسلامي للأطفال", terms: ["كرتون إسلامي", "رسوم متحركة إسلامية", "كرتون ديني للأطفال", "Islamic cartoon", "Islamic animation", "Arabic children animation"] },
  { label: "أفلام وثائقية", terms: ["أفلام وثائقية", "وثائقي إسلامي", "Islamic documentary", "Arabic documentary", "history documentary"] },
  { label: "مسلسلات اجتماعية هادفة", terms: ["مسلسلات اجتماعية هادفة", "مسلسل اجتماعي عربي", "مسلسل اجتماعي", "Arabic social drama", "family Arabic series"] },
  { label: "برامج دينية", terms: ["برامج دينية", "برنامج ديني", "دروس إسلامية", "Islamic lecture", "Islamic program", "Arabic religious program"] },
  { label: "محاضرات ودروس دينية", terms: ["محاضرات دينية", "دروس دينية", "محاضرات إسلامية", "دروس إسلامية", "خطب الجمعة", "دروس العلماء", "Islamic lectures", "Islamic lessons", "Islamic sermons", "Quran lessons", "hadith lessons", "Arabic Islamic lecture"] },
  { label: "تفسير الشيخ الشعراوي", terms: ["تفسير الشعراوي", "خواطر الشعراوي", "الشعراوي تفسير القرآن", "Al Shaarawy tafsir", "Shaarawi Quran commentary"] },
  { label: "دروس الدكتور النابلسي", terms: ["دروس راتب النابلسي", "محاضرات النابلسي", "موسوعة النابلسي", "Ratib al Nabulsi lectures", "Nabulsi Islamic lessons"] },
  { label: "شرح الحديث والسنة", terms: ["شرح الحديث النبوي", "شرح صحيح البخاري", "شرح صحيح مسلم", "Hadith lessons", "Sahih Bukhari lessons"] },
  { label: "السيرة النبوية", terms: ["دروس السيرة النبوية", "محاضرات السيرة", "السيرة النبوية دروس", "Prophet biography lessons", "Seerah lectures"] },
  { label: "خطب الجمعة", terms: ["خطب الجمعة", "خطب دينية", "خطبة الجمعة صوتية", "Friday sermons Arabic", "Islamic khutbah"] }];

function textValue(value: string | string[] | number | undefined): string {
  if (Array.isArray(value)) return value.filter(Boolean).join("، ");
  return value == null ? "" : String(value);
}

function mediaKindForFile(name: string): "audio" | "video" | null {
  if (/\.(mp4|m4v|webm|ogv)$/i.test(name)) return "video";
  if (/\.(mp3|m4a|aac|ogg|opus|flac|wav)$/i.test(name)) return "audio";
  return null;
}

function isPlayableFile(file: { name?: string; source?: string; size?: string; format?: string }): boolean {
  if (!file.name || file.source === "metadata" || !mediaKindForFile(file.name)) return false;
  const size = Number(file.size || 0);
  return Number.isFinite(size) && size > 0;
}

export default function MediaLab() {
  const [query, setQuery] = useState("محاضرات ودروس دينية");
  const [items, setItems] = useState<MediaItem[]>([]);
  const [selected, setSelected] = useState<MediaItem | null>(null);
  const [status, setStatus] = useState("جارٍ تجهيز نتائج البحث عن المحاضرات والدروس الدينية…");
  const [loading, setLoading] = useState(false);
  const [playbackStatus, setPlaybackStatus] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [resumeAt, setResumeAt] = useState<Record<string, number>>({});
  const [autoNext, setAutoNext] = useState(true);
  const [localSearch, setLocalSearch] = useState("");

  useEffect(() => {
    try {
      setFavorites(JSON.parse(localStorage.getItem("rk-media-favorites") || "[]"));
      setResumeAt(JSON.parse(localStorage.getItem("rk-media-progress") || "{}"));
    } catch { /* ignore invalid local browser data */ }
  }, []);

  function toggleFavorite(identifier: string) {
    setFavorites((current) => {
      const next = current.includes(identifier) ? current.filter((id) => id !== identifier) : [...current, identifier];
      localStorage.setItem("rk-media-favorites", JSON.stringify(next));
      return next;
    });
  }

  function saveProgress(identifier: string, seconds: number) {
    if (!Number.isFinite(seconds) || seconds < 1) return;
    setResumeAt((current) => {
      const next = { ...current, [identifier]: seconds };
      localStorage.setItem("rk-media-progress", JSON.stringify(next));
      return next;
    });
  }

  const visibleItems = items.filter((item) =>
    (!showFavorites || favorites.includes(item.identifier)) &&
    (!localSearch.trim() || (item.title + " " + item.creator + " " + item.year).toLowerCase().includes(localSearch.trim().toLowerCase()))
  );

  const searchArchive = useCallback(async (terms: string) => {
    const normalized = terms.trim();
    if (!normalized) return;
    setQuery(normalized);
    setLoading(true);
    setSelected(null);
    setItems([]);
    setPlaybackStatus("");
    setStatus("جارٍ البحث عن محاضرات ودروس دينية وفحص التسجيلات الصوتية والمرئية المباشرة…");

    try {
      const category = QUICK_SEARCHES.find((entry) => entry.label === normalized);
      const terms = [...new Set([normalized, ...(category?.terms || [normalized])])].slice(0, 5);
      const searches = await Promise.all(
        terms.map(async (term) => {
          const searchUrl = new URL("https://archive.org/advancedsearch.php");
          searchUrl.searchParams.set(
            "q",
            `(mediatype:audio OR mediatype:movies) AND (title:${JSON.stringify(term)} OR description:${JSON.stringify(term)} OR subject:${JSON.stringify(term)})`
          );
          ["identifier", "title", "year", "description", "creator"].forEach((field) =>
            searchUrl.searchParams.append("fl[]", field)
          );
          searchUrl.searchParams.set("rows", "100");
          searchUrl.searchParams.set("page", "1");
          searchUrl.searchParams.set("output", "json");
          searchUrl.searchParams.set("sort[]", "downloads desc");
          const response = await fetch(searchUrl.toString(), { signal: AbortSignal.timeout(12000) });
          if (!response.ok) return [];
          const payload = await response.json();
          return (payload?.response?.docs || []) as ArchiveDoc[];
        })
      );
      const docs = [...new Map(searches.flat().map((doc) => [doc.identifier, doc])).values()];

      const checked = await Promise.all(
        docs.slice(0, 20).map(async (doc): Promise<MediaItem | null> => {
          try {
            const metadataResponse = await fetch(
              `https://archive.org/metadata/${encodeURIComponent(doc.identifier)}`,
              { signal: AbortSignal.timeout(12000) }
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
              size: Number(video.size || 0),
              mediaKind: mediaKindForFile(video.name) || "video"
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
          ? `ظهرت ${valid.length} نتيجة بملفات صوت أو فيديو مباشرة. اضغط تشغيل لاختبارها داخل المشغل.`
          : "لم يظهر ملف صوت أو فيديو مباشر لهذه العبارة. جرّب تصنيفًا آخر أو اكتب اسم المحاضر أو عنوان الدرس."
      );
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "حدث خطأ أثناء البحث.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void searchArchive("محاضرات ودروس دينية");
  }, [searchArchive]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void searchArchive(query);
  }

  function chooseItem(item: MediaItem) {
    setSelected(item);
    setPlaybackStatus("جارٍ تحميل المادة داخل المشغل…");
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
        <p className="lab-eyebrow">RESALAT KHAIR · MEDIA LIBRARY</p>
        <h1>المكتبة الدينية والمرئية</h1>
        <p>محاضرات ودروس وخطب وتلاوات صوتية، إلى جانب الأفلام والبرامج. لا تظهر المادة إلا بعد العثور على ملف صوت أو فيديو مباشر قابل للفحص.</p>
        <form className="lab-search" onSubmit={handleSubmit}>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="ابحث عن محاضرة أو درس أو فيلم…"
            aria-label="البحث في المكتبة الدينية والمرئية"
          />
          <button type="submit" disabled={loading}>{loading ? "جارٍ البحث…" : "بحث"}</button>
        </form>
        <div className="lab-quick-searches" aria-label="تصنيفات سريعة">
          {QUICK_SEARCHES.map((category) => (
            <button key={category.label} type="button" className="lab-chip" disabled={loading}
              onClick={() => { setShowFavorites(false); void searchArchive(category.label); }}>
              {category.label}
            </button>
          ))}
        </div>
        <div className="lab-filter-row">
          <span className="lab-source">المصدر: Internet Archive · ملفات صوت وفيديو مباشرة</span>
          <button type="button" className="lab-chip" onClick={() => setShowFavorites((v) => !v)}>{showFavorites ? "عرض كل النتائج" : "المفضلة"} ★</button>
        </div>
      </section>

      <section className="lab-featured" aria-label="دروس ومحاضرات موثوقة">
        <div className="lab-section-heading">
          <div><span className="lab-eyebrow">TRUSTED SCHOLARS</span><h2>دروس ومحاضرات العلماء</h2></div>
          <span className="lab-count">مصادر مختارة</span>
        </div>
        <p className="lab-status">مواد من القنوات والمواقع المعروفة. اختر العالم لعرض مادته هنا، وإذا منع المصدر التضمين فستجد رابط المصدر الأصلي بوضوح.</p>
        <div className="lab-featured-grid">
          <article className="lab-featured-card">
            <b>الإمام محمد متولي الشعراوي</b>
            <p>تفسير القرآن والخواطر الإيمانية – من القناة الرسمية الموثقة.</p>
            <a href="https://www.youtube.com/@alsharawiofficial" target="_blank" rel="noreferrer">القناة الرسمية</a>
            <a href="https://www.youtube.com/watch?v=Gnwmzm9uXOE" target="_blank" rel="noreferrer">تفسير آيات الحج</a>
            <div className="lab-featured-frame"><iframe src="https://www.youtube-nocookie.com/embed/Gnwmzm9uXOE" title="تفسير الشعراوي - القناة الرسمية" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>
          </article>
          <article className="lab-featured-card">
            <b>الدكتور محمد راتب النابلسي</b>
            <p>دروس في الإيمان والخلق والتفسير والسيرة من موقع موسوعة النابلسي.</p>
            <a href="https://nabulsi.com/" target="_blank" rel="noreferrer">موسوعة النابلسي الرسمية</a>
            <a href="https://nabulsi.com/story/الإيمان%20هو%20الخلق50%20:%20مقومات%20التكليف%20:%20الاختيار%20-%20الأدلة%20النقلية%20والعقلية%20والحسية%20ـ%20مجتمع%20النمل3783" target="_blank" rel="noreferrer">درس: الإيمان هو الخلق</a>
            <div className="lab-featured-frame"><iframe src="https://nabulsi.com/story/الإيمان%20هو%20الخلق50%20:%20مقومات%20التكليف%20:%20الاختيار%20-%20الأدلة%20النقلية%20والعقلية%20والحسية%20ـ%20مجتمع%20النمل3783" title="درس للدكتور راتب النابلسي" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" /></div>
          </article>
          <article className="lab-featured-card">
            <b>إذاعة القرآن الكريم من القاهرة</b>
            <p>التراث الإذاعي وخواطر الشعراوي وبرامج علوم القرآن.</p>
            <a href="https://misrquran.gov.eg/programmes/details/b0bcd502-20c1-4b53-a342-3d3f2f99b3c8" target="_blank" rel="noreferrer">خواطر الشعراوي – الإذاعة الرسمية</a>
            <a href="https://misrquran.gov.eg/programmes/details/c5e0f123-b038-485e-b156-4bab84e0008f" target="_blank" rel="noreferrer">حديث الشعراوي – الإذاعة الرسمية</a>
          </article>
          <article className="lab-featured-card">
            <b>مكتبة الشعراوي الصوتية والمرئية</b>
            <p>تضم تفسير القرآن وبرامج الأحاديث القدسية وقصص القرآن والخواطر الإيمانية.</p>
            <a href="https://alkabbah.com/lessons" target="_blank" rel="noreferrer">تصفح دروس شبكة الكعبة</a>
            <a href="https://www.sharawe.com/" target="_blank" rel="noreferrer">موقع تراث الشيخ الشعراوي</a>
          </article>
        </div>
      </section>

      <section className="lab-results" aria-live="polite">
        <div className="lab-section-heading">
          <div><span className="lab-eyebrow">PLAYABLE AUDIO & VIDEO</span><h2>نتائج المكتبة</h2></div>
          <span className="lab-count">{items.length} مادة</span>
        </div>
        <p className="lab-status">{status}</p>
        <div className="lab-filter-row lab-library-tools"><input aria-label="بحث داخل النتائج" value={localSearch} onChange={(event) => setLocalSearch(event.target.value)} placeholder="تصفية النتائج بالعنوان أو المنتج أو السنة…" /><span>{visibleItems.length} نتيجة معروضة</span></div>
        <div className="lab-grid">
          {visibleItems.map((item) => (
            <article className="lab-card" key={item.identifier}>
              <div className="lab-card-art"><span>▶</span><small>{item.year}</small></div>
              <div className="lab-card-body">
                <h3>{item.title}</h3>
                <p>{item.description || "لا يوجد وصف متاح."}</p>
                <span className="lab-license">{item.mediaKind === "audio" ? "ملف صوتي مباشر" : "ملف فيديو مباشر"} · {(item.size / (1024 * 1024)).toFixed(1)} MB</span>
                {resumeAt[item.identifier] > 0 && <small className="lab-progress-label">متابعة من {Math.floor(resumeAt[item.identifier] / 60)} دقيقة</small>}
                <div className="lab-card-actions"><button className="lab-play" type="button" onClick={() => chooseItem(item)}>تشغيل داخل رسالة خير</button><button className="lab-favorite" type="button" aria-label="إضافة إلى المفضلة" onClick={() => toggleFavorite(item.identifier)}>{favorites.includes(item.identifier) ? "★" : "☆"}</button></div>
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
          <div className="lab-player-options"><label><input type="checkbox" checked={autoNext} onChange={(event) => setAutoNext(event.target.checked)} /> تشغيل المادة التالية تلقائيًا</label><button type="button" className="lab-chip" onClick={() => toggleFavorite(selected.identifier)}>{favorites.includes(selected.identifier) ? "★ أزل من المفضلة" : "☆ أضف إلى المفضلة"}</button>{resumeAt[selected.identifier] > 0 && <span>موضع محفوظ: {Math.floor(resumeAt[selected.identifier] / 60)} دقيقة</span>}</div>
          {selected.mediaKind === "audio" ? (
            <div className="lab-audio-shell">
              <div className="lab-audio-art">♫</div>
              <p>محاضرة أو درس صوتي</p>
          <audio
            key={selected.identifier}
            className="lab-audio"
            controls
            playsInline
            preload="metadata"
            src={selected.streamUrl}
            onLoadedMetadata={(event) => { const saved = resumeAt[selected.identifier]; if (saved > 5 && saved < event.currentTarget.duration - 5) event.currentTarget.currentTime = saved; }}
            onTimeUpdate={(event) => saveProgress(selected.identifier, event.currentTarget.currentTime)}
            onEnded={() => { if (!autoNext) return; const index = items.findIndex((item) => item.identifier === selected.identifier); const next = items[index + 1]; if (next) chooseItem(next); }}
            onLoadStart={() => setPlaybackStatus("جارٍ الاتصال بالتسجيل الصوتي…")}
            onCanPlay={() => setPlaybackStatus("التسجيل جاهز للتشغيل داخل المشغل.")}
            onPlaying={() => setPlaybackStatus("يعمل التسجيل الآن داخل رسالة خير.")}
            onError={() => setPlaybackStatus("تعذر تشغيل هذا الملف؛ قد يكون محذوفًا أو يمنع المصدر الوصول المباشر.")}
          />
            </div>
          ) : (
          <video
            key={selected.identifier}
            className="lab-video"
            controls
            playsInline
            preload="metadata"
            src={selected.streamUrl}
            onLoadedMetadata={(event) => { const saved = resumeAt[selected.identifier]; if (saved > 5 && saved < event.currentTarget.duration - 5) event.currentTarget.currentTime = saved; }}
            onTimeUpdate={(event) => saveProgress(selected.identifier, event.currentTarget.currentTime)}
            onEnded={() => { if (!autoNext) return; const index = items.findIndex((item) => item.identifier === selected.identifier); const next = items[index + 1]; if (next) chooseItem(next); }}
            onLoadStart={() => setPlaybackStatus("جارٍ الاتصال بملف الفيديو…")}
            onCanPlay={() => setPlaybackStatus("الفيديو جاهز للتشغيل داخل المشغل.")}
            onPlaying={() => setPlaybackStatus("يعمل الفيديو الآن داخل رسالة خير.")}
            onError={() => setPlaybackStatus("تعذر تشغيل هذا الملف؛ قد يكون محذوفًا أو يمنع المصدر الوصول المباشر.")}
          />
          )}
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
        <span>رسالة خير · مكتبة المرئيات والمحاضرات والدروس</span>
        <span>صفحة تجريبية مستقلة عن نسخة الإنتاج</span>
      </footer>
    </main>
  );
}
