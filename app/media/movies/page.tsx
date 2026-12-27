"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

type Work = {
  id: string;
  title: string;
  description: string;
  source: string;
  streamUrl: string;
  detailUrl: string;
  posterUrl?: string;
  category: "فيلم" | "مسلسل" | "وثائقي";
  license?: string;
  year?: string;
  embedUrl?: string;
};

const localIds = ["cave", "mary", "egypt", "yusuf", "qamar"];
const officialLibraries = [
  { title: "قبس – أفلام قصص الأنبياء", description: "أفلام وحلقات رسوم إسلامية من الناشر.", url: "https://myqabas.com/episodes", tag: "أفلام وحلقات" },
  { title: "يقين – مكتبة المشاهدة", description: "سلاسل مرئية في السيرة والصحابة والقرآن.", url: "https://yaqeeninstitute.org/watch", tag: "سلاسل ودروس" },
  { title: "إسلام تشانل – الدراما", description: "أعمال درامية وسلاسل تاريخية من القناة.", url: "https://watch.islamchannel.tv/series/playlist/76", tag: "دراما تاريخية" },
  { title: "إسلام تشانل", description: "تصفح مكتبة البرامج والأعمال المنشورة رسميًا.", url: "https://watch.islamchannel.tv/", tag: "مكتبة مرئية" },
];

const featuredWorks: Work[] = [
  { id: "official-hijra", title: "هجرة الرسول ﷺ", description: "الفيلم التاريخي المصري (1964)، منشور على القناة الرسمية الموثقة لأي ميديا موفيز.", source: "IMedia Movies · قناة رسمية موثقة", streamUrl: "", embedUrl: "https://www.youtube-nocookie.com/embed/kokK9C6cNI0?rel=0", detailUrl: "https://www.youtube.com/watch?v=kokK9C6cNI0", posterUrl: "https://i.ytimg.com/vi/kokK9C6cNI0/hqdefault.jpg", category: "فيلم", year: "1964", license: "مشاهدة عبر تضمين الناشر الرسمي" },
  { id: "official-sultan-saint", title: "السلطان والقديس", description: "وثائقي تاريخي عن لقاء السلطان الكامل الأيوبي وفرانسيس الأسيزي سنة 1219، باللغة الإنجليزية.", source: "Unity Productions Foundation · الناشر الأصلي", streamUrl: "", embedUrl: "https://www.youtube-nocookie.com/embed/53h52Vp0pus?rel=0", detailUrl: "https://www.upf.tv/films/sultan-and-the-saint/", posterUrl: "https://i.ytimg.com/vi/53h52Vp0pus/hqdefault.jpg", category: "وثائقي", year: "2025", license: "مشاهدة عبر قناة الناشر الرسمية" },
  { id: "official-omar-1", title: "عمر – الحلقة الأولى", description: "صفحة الحلقة الأولى من المسلسل التاريخي على Apple TV؛ قد يتطلب التشغيل اشتراكًا وتختلف الإتاحة حسب البلد.", source: "Apple TV · صفحة العمل الرسمية", streamUrl: "", detailUrl: "https://tv.apple.com/jo/episode/%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9-1/umc.cmc.329vgo2hk3zxhi7unxchr0k6j?l=ar&showId=umc.cmc.4dfdqr387gqcaw9sbft0e34ct", posterUrl: "", category: "مسلسل", year: "2020", license: "قد يتطلب اشتراكًا لدى الناشر" },
];

function classify(title: string): Work["category"] {
  if (/episode|series|season|الحلقة|مسلسل|سلسلة/i.test(title)) return "مسلسل";
  if (/documentary|وثائقي|documentary/i.test(title)) return "وثائقي";
  return "فيلم";
}

export default function MoviesPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [works, setWorks] = useState<Work[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [filter, setFilter] = useState("الكل");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [message, setMessage] = useState("جارٍ فحص مكتبة رسالة خير والمصادر المفتوحة المرخّصة…");
  const [duration, setDuration] = useState(0);
  const [current, setCurrent] = useState(0);
  const [volume, setVolume] = useState(0.9);
  const [manualSource, setManualSource] = useState("");
  const [urlDraft, setUrlDraft] = useState("");
  const selected = works.find((work) => work.id === selectedId) ?? null;
  const activeStream = manualSource || selected?.streamUrl || "";

  useEffect(() => {
    let active = true;
    const load = async () => {
      const [archiveResult, localResults] = await Promise.all([
        fetch("/api/media/library", { cache: "no-store" }).then((response) => response.json()).catch(() => ({ items: [] })),
        Promise.all(localIds.map(async (id) => {
          try {
            const response = await fetch(`/api/media/${id}/sources`, { cache: "no-store" });
            const data = await response.json();
            const source = data.sources?.[0];
            if (!source?.url) return null;
            return {
              id: `r2-${id}`,
              title: ({ cave: "محتوى إسلامي – الكهف", mary: "محتوى إسلامي – مريم", egypt: "محتوى تاريخي – مصر", yusuf: "قصة يوسف عليه السلام", qamar: "محتوى مرئي – قمر" } as Record<string, string>)[id] ?? id,
              description: "ملف فيديو مرفوع إلى مكتبة رسالة خير الخاصة.",
              source: source.label ?? "مكتبة رسالة خير",
              streamUrl: source.url,
              detailUrl: source.url,
              category: "فيلم" as const,
              license: "ملف المنصة",
            };
          } catch { return null; }
        })),
      ]);
      if (!active) return;
      const archiveItems: Work[] = (archiveResult.items ?? []).map((item: any) => ({
        id: `ia-${item.id}`,
        title: item.title,
        description: item.description || "عمل مرئي من مصدر مفتوح.",
        source: item.source,
        streamUrl: item.streamUrl,
        detailUrl: item.detailUrl,
        posterUrl: item.posterUrl,
        category: classify(item.title),
        license: item.license,
        year: item.year,
      }));
      const localItems = localResults.filter(Boolean) as Work[];
      const combined = [...featuredWorks, ...localItems, ...archiveItems];
      setWorks(combined);
      setSelectedId(combined[0]?.id ?? "");
      setMessage(combined.length ? "المكتبة جاهزة. اختر عملًا لعرضه داخل مشغّل رسالة خير." : "لا توجد ملفات فيديو مرفوعة حاليًا، ولم يظهر محتوى مفتوح مرخّص في الفهرس الآن. تصفح مكتبات الناشرين الرسميين أدناه.");
      setLoading(false);
    };
    void load();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    setPlaying(false);
    setCurrent(0);
    setDuration(0);
    video.volume = volume;
    video.load();
  }, [activeStream]);

  const visible = useMemo(() => works.filter((work) => {
    const matchesFilter = filter === "الكل" || (filter === "أفلام" ? work.category === "فيلم" : filter === "مسلسلات" ? work.category === "مسلسل" : work.category === "وثائقي");
    return matchesFilter && [work.title, work.description, work.source].join(" ").toLowerCase().includes(query.toLowerCase());
  }), [works, filter, query]);

  const playPause = async () => {
    const video = videoRef.current;
    if (!video || !selected) return;
    if (video.paused) {
      try { await video.play(); } catch { setMessage("تعذر التشغيل من هذا المصدر أو أن الناشر يمنع البث المباشر."); }
    } else video.pause();
  };
  const seek = (seconds: number) => {
    const video = videoRef.current;
    if (video && Number.isFinite(video.duration)) video.currentTime = Math.max(0, Math.min(video.duration, video.currentTime + seconds));
  };
  const format = (value: number) => {
    if (!Number.isFinite(value)) return "00:00";
    const total = Math.floor(value);
    return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
  };
  const loadDirectUrl = () => {
    const value = urlDraft.trim();
    if (!/^https?:\/\//i.test(value) || !/\.(mp4|webm|ogg)(\?.*)?$/i.test(value)) {
      setMessage("أدخل رابط ملف فيديو مباشرًا بصيغة MP4 أو WebM أو OGG؛ روابط صفحات المواقع لا تعمل كمصدر فيديو.");
      return;
    }
    setSelectedId("");
    setManualSource(value);
    setMessage("تم تجهيز رابط الفيديو. اضغط تشغيل لبدء المشاهدة.");
  };
  const loadLocalFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("video/")) { setMessage("الملف المختار ليس ملف فيديو."); return; }
    setSelectedId("");
    setManualSource(URL.createObjectURL(file));
    setUrlDraft("");
    setMessage(`تم تحميل ${file.name} محليًا داخل مشغّل رسالة خير.`);
  };

  const fullscreen = async () => {
    const screen = document.getElementById("rk-cinema-screen");
    if (!screen) return;
    if (document.fullscreenElement) await document.exitFullscreen();
    else await screen.requestFullscreen();
  };

  return (
    <main dir="rtl" className="cinema">
      <Link href="/media" className="back">← العودة إلى مركز الميديا</Link>
      <header className="hero">
        <span className="eyebrow">RESALAT KHAIR · CINEMA</span>
        <h1>سينما رسالة خير</h1>
        <p>أفلام ومسلسلات موثقة من ناشريها، تُعرض داخل مشغّل رسالة خير كلما سمح الناشر بالتضمين، مع مصادر مفتوحة مرخّصة.</p>
        <div className="hero-meta"><span>مشغّل داخلي ومصادر الناشرين</span><span>مصادر مرخّصة</span><span>واجهة سوداء وذهبية</span></div>
        <Link href="/media/player" className="player-cta">▶ افتح مشغّل السينما المستقل</Link>
      </header>

      <section className="watch" aria-label="مشغل سينما رسالة خير">
        <div className="watch-head">
          <div><small>{selected ? `${selected.category} · ${selected.source}` : "شاشة العرض"}</small><h2>{selected?.title ?? "شاشة سينما رسالة خير"}</h2></div>
          <span className="status">{selected ? (selected.embedUrl ? "مشاهدة من الناشر داخل المنصة" : activeStream ? "مصدر فيديو مباشر" : "صفحة الناشر الرسمية") : "بانتظار اختيار عمل"}</span>
        </div>
        <div className="screen" id="rk-cinema-screen">
          {selected?.embedUrl ? <iframe src={selected.embedUrl} title={selected.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /> : activeStream ? <video ref={videoRef} src={activeStream} playsInline preload="metadata" onTimeUpdate={(event) => setCurrent(event.currentTarget.currentTime)} onLoadedMetadata={(event) => { setDuration(event.currentTarget.duration); setMessage("الفيديو جاهز للمشاهدة."); }} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => setMessage("تعذر تحميل هذا الفيديو. قد يكون المصدر متوقفًا أو لا يسمح بالتشغيل المباشر.")} /> : <div className="empty-screen"><span>✦</span><b>رسالة خير</b><small>{selected ? "افتح صفحة الناشر من تفاصيل العمل" : "اختر فيلمًا أو حلقة من المكتبة"}</small></div>}
          <div className="watermark">رسالة خير ✦</div>
        </div>
        {selected?.embedUrl ? <p className="message">المحتوى يُشغّل من مشغّل الناشر الرسمي داخل المنصة. قد تختلف الإتاحة حسب البلد وسياسة الناشر.</p> : <div className="controls">
          <div className="timeline"><span>{format(current)}</span><input aria-label="موضع الفيديو" type="range" min="0" max={duration || 0} step="0.1" value={Math.min(current, duration || 0)} onChange={(event) => { const next = Number(event.target.value); if (videoRef.current) videoRef.current.currentTime = next; setCurrent(next); }} /><span>{format(duration)}</span></div>
          <div className="control-row">
            <button className="round" onClick={() => seek(-10)} disabled={!activeStream}>−10</button>
            <button className="main-play" onClick={playPause} disabled={!activeStream}>{playing ? "Ⅱ" : "▶"}</button>
            <button className="round" onClick={() => seek(10)} disabled={!activeStream}>＋10</button>
            <span className="spacer" />
            <label className="volume">الصوت <input aria-label="مستوى الصوت" type="range" min="0" max="1" step="0.05" value={volume} onChange={(event) => { const value = Number(event.target.value); setVolume(value); if (videoRef.current) videoRef.current.volume = value; }} /></label>
            <button className="fullscreen" onClick={fullscreen}>⛶</button>
          </div>
        </div>}
        <div className="source-tools">
          <div className="source-title">إضافة فيديو للمشاهدة</div>
          <div className="source-input"><input value={urlDraft} onChange={(event) => setUrlDraft(event.target.value)} placeholder="رابط MP4 أو WebM مباشر…" aria-label="رابط فيديو مباشر" inputMode="url" /><button onClick={loadDirectUrl}>تشغيل الرابط</button></div>
          <input ref={fileRef} type="file" accept="video/*" hidden onChange={loadLocalFile} />
          <button className="file-pick" onClick={() => fileRef.current?.click()}>＋ اختيار فيديو من الهاتف</button>
          <small>يمكنك تشغيل ملف فيديو من جهازك أو رابط مباشر مصرح به. روابط صفحات المواقع لا تعمل كرابط فيديو.</small>
        </div>
        <p className="message" role="status" aria-live="polite">{loading ? "جارٍ تحميل المكتبة…" : message}</p>
        {selected && <div className="selected-meta"><span>{selected.year || "—"}</span><span>{selected.license || "مصدر المنصة"}</span><a href={selected.detailUrl} target="_blank" rel="noreferrer">صفحة المصدر والتفاصيل ↗</a></div>}
      </section>

      <section className="catalog-section">
        <div className="section-head"><div><span className="eyebrow">VIDEO LIBRARY</span><h2>مكتبة المشاهدة</h2></div><span className="count">{works.length} عملًا في الفهرس</span></div>
        <div className="search-row"><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث عن فيلم أو مسلسل أو وثائقي…" aria-label="بحث في مكتبة الفيديو" /><div className="filters">{["الكل", "أفلام", "مسلسلات", "وثائقيات"].map((name) => <button key={name} className={filter === name ? "active" : ""} onClick={() => setFilter(name)}>{name}</button>)}</div></div>
        {loading ? <p className="empty-state">جارٍ فحص مصادر الفيديو…</p> : visible.length ? <div className="catalog">{visible.map((work) => <button key={work.id} type="button" onClick={() => { setManualSource(""); setSelectedId(work.id); setMessage("تم اختيار العمل. جارٍ تجهيز الفيديو…"); }} className={selectedId === work.id ? "work active" : "work"}><span className="poster" style={work.posterUrl ? { backgroundImage: `linear-gradient(0deg,#080705d9,#08070522),url(${work.posterUrl})` } : undefined}><span>▶</span></span><span className="work-copy"><b>{work.title}</b><small>{work.category}{work.year ? ` · ${work.year}` : ""}</small><em>{work.source}</em></span><span className="arrow">←</span></button>)}</div> : <p className="empty-state">لا توجد نتائج في هذا التصنيف حاليًا. لا نعرض أعمالًا وهمية أو فيديوهات بلا مصدر.</p>}
      </section>

      <section className="official-section">
        <div className="section-head"><div><span className="eyebrow">OFFICIAL PUBLISHERS</span><h2>مكتبات الناشرين الرسميين</h2></div><span className="count">مصادر إضافية</span></div>
        <p className="official-intro">تضم هذه الجهات أعمالًا وسلاسل إضافية. روابطها تفتح لدى الناشر، ولا نعرضها على أنها ملفات داخلية ما لم يوفر الناشر بثًا مباشرًا مسموحًا.</p>
        <div className="official-grid">{officialLibraries.map((library) => <a className="official-card" href={library.url} target="_blank" rel="noopener noreferrer" key={library.title}><span>{library.tag}</span><b>{library.title}</b><p>{library.description}</p><strong>تصفح المكتبة ↗</strong></a>)}</div>
      </section>
      <footer><Link href="/tv">تلفزيون رسالة خير</Link><Link href="/radio">راديو رسالة خير</Link><Link href="/">الرئيسية</Link></footer>
      <style jsx>{`
        .cinema{max-width:1120px;margin:auto;padding:24px;color:#f4ead4;min-height:100vh;background:#090908}.back,footer a{color:#d7b96d;text-decoration:none}.hero{padding:42px 6px 26px}.eyebrow{color:#c8a45e;letter-spacing:.15em;font-size:10px}h1{font-size:clamp(32px,6vw,48px);color:#e7c77b;margin:10px 0}.hero p,.official-intro{color:#b8ad9a;line-height:1.9}.hero-meta{display:flex;gap:9px;flex-wrap:wrap;margin-top:17px}.hero-meta span,.status{border:1px solid #69532f;border-radius:30px;padding:7px 11px;color:#d8c18c;font-size:11px}.player-cta{display:inline-flex;margin-top:20px;padding:12px 19px;border-radius:10px;background:linear-gradient(120deg,#d8b86d,#a77d35);color:#171109;text-decoration:none;font-weight:800;font-size:13px}
        .watch{padding:15px;border:1px solid #70572f;border-radius:19px;background:linear-gradient(135deg,#211a0e,#10100e);box-shadow:0 18px 55px #0008}.watch-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:2px 3px 13px}.watch-head small{color:#c8a45e}.watch-head h2{font-size:20px;margin:4px 0;color:#f0d99f}.screen{position:relative;aspect-ratio:16/9;min-height:210px;background:#000;border-radius:13px;overflow:hidden}.screen video,.screen iframe{position:absolute;inset:0;width:100%;height:100%;border:0;object-fit:contain;background:#000}.empty-screen{height:100%;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;color:#d9bd7b;background:radial-gradient(ellipse at center,#332714,#080807 70%)}.empty-screen span{font-size:36px}.empty-screen b{font-size:25px}.empty-screen small{color:#a99d88}.watermark{position:absolute;bottom:12px;right:14px;color:#e2c47c;text-shadow:0 2px 8px #000;font-size:12px;pointer-events:none}
        .controls{padding:12px 3px 3px}.timeline{display:flex;align-items:center;gap:10px;color:#bca875;font:11px Arial}.timeline input,.volume input{accent-color:#d6b568;flex:1;min-width:0}.control-row{display:flex;align-items:center;gap:10px;margin-top:10px}.control-row button{cursor:pointer}.round,.fullscreen{background:#211a0f;border:1px solid #8b6c37;color:#edcf87;border-radius:50%;width:42px;height:42px;font-weight:700}.main-play{background:linear-gradient(145deg,#f0d89c,#b88b3d);border:0;color:#171108;border-radius:50%;width:49px;height:49px;font-size:19px}.control-row button:disabled{opacity:.35;cursor:not-allowed}.spacer{flex:1}.volume{display:flex;align-items:center;gap:6px;color:#cbb77e;font-size:10px}.volume input{width:75px}.fullscreen{font-size:22px}.source-tools{margin:14px 2px 4px;padding:13px;border:1px solid #594729;border-radius:12px;background:#11100d;display:grid;gap:9px}.source-title{color:#e6c77f;font-size:12px;font-weight:700}.source-input{display:flex;gap:8px}.source-input input{flex:1;min-width:0;background:#090908;border:1px solid #594729;border-radius:8px;color:#f4ead4;padding:10px;font-size:12px}.source-input button,.file-pick{border:1px solid #98753c;border-radius:8px;background:linear-gradient(120deg,#d8b86d,#a77d35);color:#171109;padding:9px 13px;font-weight:800;font-size:11px;cursor:pointer}.file-pick{background:#241d11;color:#e5c87f;border-color:#826536}.source-tools small{color:#958b79;font-size:10px;line-height:1.7}.message{margin:10px 3px 0;color:#a99d88;font-size:11px;line-height:1.7}.selected-meta{display:flex;gap:14px;flex-wrap:wrap;margin:10px 3px 0;color:#b8ad9a;font-size:11px}.selected-meta a{color:#e2c47c;text-decoration:none}
        .catalog-section,.official-section{margin-top:34px}.section-head{display:flex;align-items:end;justify-content:space-between;gap:12px;margin:0 2px 12px}.section-head h2{font-size:23px;color:#e7c77b;margin:5px 0}.count{color:#a99c83;font-size:11px}.search-row{display:grid;gap:12px;margin:14px 0}.search-row>input{width:100%;background:#11100d;border:1px solid #594729;border-radius:10px;color:#f4ead4;padding:12px;font-size:13px}.filters{display:flex;gap:8px;flex-wrap:wrap}.filters button{border:1px solid #5a482a;border-radius:30px;padding:9px 17px;color:#d9c79d;background:#17140f;cursor:pointer}.filters button.active{border-color:#d7b96d;background:#342817;color:#fff0c5}
        .catalog{display:grid;grid-template-columns:repeat(auto-fit,minmax(245px,1fr));gap:11px}.work{display:flex;align-items:center;gap:12px;text-align:right;padding:12px;border:1px solid #493b25;border-radius:14px;background:#15120e;color:inherit;cursor:pointer}.work.active{border-color:#d7b96d;background:#2a2113}.poster{display:grid;place-items:center;flex:none;width:78px;height:78px;border:1px solid #98753c;border-radius:10px;background:linear-gradient(145deg,#322714,#090908);background-size:cover;background-position:center;color:#f3d58e;font-size:21px;text-shadow:0 2px 8px #000}.work-copy{display:grid;gap:6px;flex:1;min-width:0}.work-copy b{font-size:13px;color:#f0d99f}.work-copy small{color:#c8a45e;font-size:11px}.work-copy em{font-style:normal;color:#9e927b;font-size:10px}.arrow{color:#d7b96d}.empty-state{padding:25px;border:1px dashed #67512e;border-radius:12px;color:#b8ad9a;text-align:center;line-height:1.8}
        .official-intro{font-size:13px;margin:8px 2px 16px}.official-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}.official-card{display:flex;flex-direction:column;gap:9px;padding:17px;border:1px solid #514126;border-radius:14px;background:linear-gradient(145deg,#1d180f,#10100e);text-decoration:none;color:inherit;min-height:160px}.official-card span{align-self:flex-start;border:1px solid #765e34;border-radius:30px;padding:5px 9px;color:#d7b96d;font-size:10px}.official-card b{color:#f0d99f;font-size:15px}.official-card p{color:#b8ad9a;font-size:12px;line-height:1.8;margin:0;flex:1}.official-card strong{color:#d7b96d;font-size:12px}footer{display:flex;justify-content:center;gap:24px;flex-wrap:wrap;margin:40px 0 10px;font-size:12px}
        @media(max-width:640px){.source-input{flex-direction:column}.source-input button{min-height:40px}.cinema{padding:18px}.hero{padding:34px 4px 22px}.watch{padding:10px}.screen{min-height:190px}.section-head{align-items:flex-start;flex-direction:column;gap:4px}.catalog{grid-template-columns:1fr}.poster{width:70px;height:74px}}@media(prefers-reduced-motion:reduce){.work{transition:none}}
      `}</style>
    </main>
  );
}
