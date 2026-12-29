"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

type Work = {
  id: string;
  episode?: number;
  series?: string;
  title: string;
  description: string;
  source: string;
  streamUrl?: string;
  embedUrl?: string;
  detailUrl?: string;
  rightsNote?: string;
  posterUrl?: string;
  category: "فيلم" | "مسلسل" | "وثائقي";
  license?: string;
  year?: string;
  format?: string;
};

function classify(title: string): Work["category"] {
  if (/episode|series|season|الحلقة|مسلسل|سلسلة/i.test(title)) return "مسلسل";
  if (/documentary|وثائقي/i.test(title)) return "وثائقي";
  return "فيلم";
}

export default function MoviesPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [works, setWorks] = useState<Work[]>([]);
  const [selected, setSelected] = useState<Work | null>(null);
  const [filter, setFilter] = useState("الكل");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/media/library", { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error("تعذر الاتصال بمكتبة المرئيات");
        return response.json();
      })
      .then((data: { items?: Array<Partial<Work> & { id: string; title: string; streamUrl?: string }>; message?: string }) => {
        if (!active) return;
        const playable: Work[] = (data.items ?? [])
          .filter((item) => (typeof item.streamUrl === "string" && /^https:\/\//i.test(item.streamUrl)) || (typeof item.embedUrl === "string" && /^https:\/\/www\.youtube-nocookie\.com\/embed\//i.test(item.embedUrl)))
          .map((item) => ({
            id: item.id,
            title: item.title,
            description: item.description || "عمل مرئي متاح من مصدر مفتوح.",
            source: item.source || "مكتبة مفتوحة",
            streamUrl: item.streamUrl,
            embedUrl: item.embedUrl,
            detailUrl: item.detailUrl,
            rightsNote: item.rightsNote,
            posterUrl: item.posterUrl,
            category: item.category || classify(item.title),\n            episode: item.episode,\n            series: item.series,
            license: item.license,
            year: item.year,
            format: item.format,
          }));
        setWorks(playable);
        setSelected(playable[0] ?? null);
        if (!playable.length && data.message) setError(data.message);
      })
      .catch(() => {
        if (active) setError("تعذر تحميل فهرس المرئيات الآن. تحقق من الاتصال ثم أعد المحاولة.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const visible = useMemo(() => works.filter((work) => {
    const matchesFilter = filter === "الكل" || (filter === "أفلام" ? work.category === "فيلم" : filter === "مسلسلات" ? work.category === "مسلسل" : work.category === "وثائقي");
    return matchesFilter && [work.title, work.description, work.source].join(" ").toLowerCase().includes(query.toLowerCase());
  }), [works, filter, query]);

  function chooseWork(work: Work) {
    setSelected(work);
    setPlaying(false);
    setError("");
  }

  return (
    <main dir="rtl" className="rk-cinema">
      <header className="cinema-head">
        <Link href="/" className="back">← رسالة خير</Link>
        <span className="eyebrow">RESALAT KHAIR · PRIVATE CINEMA</span>
        <h1>المرئيات الهادفة</h1>
        <p>أفلام ومسلسلات تاريخية هادفة، تُعرض داخل مشغّل الناشر الرسمي. تُضاف الأعمال تباعًا بعد مراجعة المصدر وحقوق العرض.</p>
      </header>

      <section className="player-section" aria-label="مشغل رسالة خير">
        <div className="player-top">
          <span className="player-mark">▶</span>
          <div><b>مشغل رسالة خير</b><small>RESALAT KHAIR PLAYER</small></div>
          <span className="live-state">{playing ? "قيد التشغيل" : selected ? "جاهز للمشاهدة" : "بانتظار المحتوى"}</span>
        </div>
        <div className="video-frame">
          {selected ? (
            selected.embedUrl ? (
              <iframe key={selected.id} src={selected.embedUrl} title={selected.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" onLoad={() => setError("")} />
            ) : (
              <video ref={videoRef} key={selected.id} src={selected.streamUrl} poster={selected.posterUrl} controls playsInline preload="metadata" onPlay={() => { setPlaying(true); setError(""); }} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => { setPlaying(false); setError("تعذر تشغيل الملف المباشر. قد يكون المصدر قد أوقفه أو لا يسمح بالتضمين؛ جرّب عملًا آخر."); }}>متصفحك لا يدعم تشغيل الفيديو.</video>
            )
          ) : (
            <div className="player-empty"><span>▶</span><b>{loading ? "جارٍ تجهيز مكتبة المشاهدة…" : "لا توجد أعمال قابلة للتشغيل حاليًا"}</b><small>{loading ? "يتم تحميل فهرس الأعمال وروابط المشغّل الرسمي" : "ستظهر هنا الأعمال المتاحة من المصادر الرسمية بعد تحميل الفهرس."}</small></div>
          )}
        </div>
        <div className="now-playing">
          <div className="now-copy">
            <span className="eyebrow">يُعرض الآن</span>
            <h2>{selected?.title ?? "لم يتم اختيار عمل"}</h2>
            {selected && <p>{selected.category}{selected.year ? ` · ${selected.year}` : ""}{selected.episode ? ` · الحلقة ${selected.episode}` : ""} · {selected.source}</p>}
          </div>
          {selected && <span className="format-tag">{selected.format || "فيديو"}</span>}
        </div>
        {error && <p className="player-error" role="alert">{error}</p>}
        {selected?.description && <p className="work-description">{selected.description}</p>}
        {selected?.rightsNote && <p className="work-description">{selected.rightsNote}</p>}
      </section>

      <section className="library-section">
        <div className="section-head">
          <div><span className="eyebrow">WATCH INSIDE THE PLATFORM</span><h2>مكتبة الأفلام والمسلسلات</h2></div>
          <span className="count">{works.length} أعمال في الفهرس</span>
        </div>
        <input className="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث عن فيلم أو مسلسل…" aria-label="البحث في المرئيات" />
        <div className="filters">{["الكل", "أفلام", "مسلسلات", "وثائقيات"].map((name) => <button type="button" key={name} className={filter === name ? "active" : ""} onClick={() => setFilter(name)}>{name}</button>)}</div>
        {loading ? <p className="empty">جارٍ تحميل المكتبة والتحقق من روابط التشغيل…</p> : visible.length ? (
          <div className="works-grid">
            {visible.map((work) => (
              <button type="button" key={work.id} className={`work-card ${selected?.id === work.id ? "selected" : ""}`} onClick={() => chooseWork(work)} aria-pressed={selected?.id === work.id}>
                <span className="poster" style={work.posterUrl ? { backgroundImage: `linear-gradient(0deg,#080705d9,#08070522),url("${work.posterUrl}")` } : undefined}><span>▶</span></span>
                <span className="work-copy"><b>{work.title}</b><small>{work.category}{work.year ? ` · ${work.year}` : ""}</small><em>{work.source}</em></span>
                <span className="play-symbol">▶</span>
              </button>
            ))}
          </div>
        ) : <p className="empty">{error || "لا توجد نتائج قابلة للتشغيل في هذا التصنيف حاليًا."}</p>}
      </section>

      <footer><Link href="/">الصفحة الرئيسية</Link><span>رسالة خير · مشاهدة هادفة</span></footer>

      <style jsx>{`
        .rk-cinema{min-height:100vh;max-width:1160px;margin:auto;padding:22px 24px 48px;background:#090908;color:#f3ead6}
        .cinema-head{padding:14px 2px 28px}.back{display:inline-block;color:#d7b96d;margin-bottom:24px;font-size:13px}.eyebrow{display:block;color:#c9a45d;font-size:10px;letter-spacing:1.5px}.cinema-head h1{color:#e8c879;font-size:clamp(30px,5vw,45px);margin:7px 0}.cinema-head p{color:#b8ad9a;margin:0;font-size:14px}
        .player-section{border:1px solid #72582e;border-radius:18px;overflow:hidden;background:linear-gradient(145deg,#17130d,#0e0d0a);box-shadow:0 18px 60px #0008}.player-top{display:flex;align-items:center;gap:12px;padding:14px 17px;border-bottom:1px solid #4a3920}.player-mark{display:grid;place-items:center;width:38px;height:38px;border:1px solid #b9914b;border-radius:50%;color:#f0d38c;font-size:14px}.player-top b{display:block;color:#f0d38c;font-size:14px}.player-top small{display:block;color:#93856b;font:9px Arial;letter-spacing:1.3px;margin-top:2px}.live-state{margin-inline-start:auto;border:1px solid #69532f;border-radius:30px;padding:5px 10px;color:#d7bd83;font-size:10px}
        .video-frame{background:#000;aspect-ratio:16/9;max-height:68vh;display:grid;place-items:center}.video-frame video,.video-frame iframe{display:block;width:100%;height:100%;max-height:68vh;background:#000;object-fit:contain;border:0}.player-empty{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:9px;text-align:center;padding:25px}.player-empty>span{display:grid;place-items:center;width:58px;height:58px;border:1px solid #b9914b;border-radius:50%;color:#e6c579;font-size:20px}.player-empty b{color:#e8d5a9;font-size:14px}.player-empty small{color:#968a75;font-size:11px}
        .now-playing{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:17px 20px 9px}.now-copy h2{color:#f2d797;font-size:20px;margin:4px 0}.now-copy p{color:#a99c83;font-size:11px;margin:0}.format-tag{border:1px solid #67512d;border-radius:8px;color:#d9bd7d;padding:5px 9px;font-size:10px;white-space:nowrap}.work-description{padding:0 20px 15px;margin:5px 0 0;color:#b5aa96;font-size:12px;line-height:1.8}.player-error{margin:10px 20px;padding:10px 12px;border:1px solid #8a4c3f;border-radius:9px;background:#281512;color:#ffd0c2;font-size:12px}
        .library-section{margin-top:32px}.section-head{display:flex;align-items:end;justify-content:space-between;gap:12px;margin-bottom:14px}.section-head h2{color:#e7c77b;font-size:23px;margin:4px 0}.count{color:#a99c83;font-size:11px}.search{width:100%;background:#13110d;border:1px solid #594729;border-radius:10px;color:#f4ead4;padding:12px;font:inherit;font-size:13px}.filters{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 16px}.filters button{border:1px solid #5a482a;border-radius:30px;padding:8px 16px;color:#d9c79d;background:#17140f;cursor:pointer;font:inherit;font-size:12px}.filters button.active{border-color:#d7b96d;background:#342817;color:#fff0c5}
        .works-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(245px,1fr));gap:11px}.work-card{display:flex;align-items:center;gap:12px;text-align:right;padding:11px;border:1px solid #493b25;border-radius:13px;background:#15120e;color:inherit;cursor:pointer;font:inherit;min-width:0}.work-card:hover,.work-card.selected{border-color:#d7b96d;background:#251e12}.poster{display:grid;place-items:center;flex:none;width:76px;height:83px;border:1px solid #98753c;border-radius:9px;background:linear-gradient(145deg,#322714,#090908);background-size:cover;background-position:center;color:#f3d58e;font-size:18px}.work-copy{display:grid;gap:5px;flex:1;min-width:0}.work-copy b{font-size:12px;color:#f0d99f;line-height:1.6}.work-copy small{color:#c8a45e;font-size:10px}.work-copy em{font-style:normal;color:#9e927b;font-size:9px;line-height:1.5}.play-symbol{color:#e3c477;font-size:12px}.empty{padding:22px;border:1px dashed #67512e;border-radius:12px;color:#b8ad9a;text-align:center;font-size:12px;line-height:1.8}
        footer{display:flex;justify-content:space-between;gap:15px;flex-wrap:wrap;margin:32px 0 0;padding-top:18px;border-top:1px solid #352b1c;color:#93856b;font-size:11px}footer a{color:#d7b96d}
        @media(max-width:600px){.rk-cinema{padding:16px 13px 35px}.cinema-head{padding-top:8px}.video-frame{aspect-ratio:16/10}.now-playing{padding:14px 12px 7px}.now-copy h2{font-size:17px}.work-description{padding-inline:12px}.section-head{align-items:flex-start;flex-direction:column;gap:3px}.works-grid{grid-template-columns:1fr}.poster{width:67px;height:74px}}
      `}</style>
    </main>
  );
}
