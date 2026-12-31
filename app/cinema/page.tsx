"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

type Film = {
  id: string; title: string; description: string; source: string;
  streamUrl?: string; youtubeId?: string; posterUrl?: string;
  category: "فيلم" | "مسلسل" | "وثائقي";
  year?: string; license?: string; format?: string;
};

const youtubeWorks: Film[] = [
  { id: "youtube-hijra", title: "هجرة الرسول ﷺ", description: "الفيلم التاريخي المنشور على قناة IMedia Movies.", source: "YouTube · IMedia Movies", youtubeId: "kokK9C6cNI0", posterUrl: "https://i.ytimg.com/vi/kokK9C6cNI0/hqdefault.jpg", category: "فيلم", year: "1964", license: "مشاهدة مضمّنة من YouTube" },
  { id: "youtube-sultan", title: "السلطان والقديس", description: "وثائقي تاريخي من Unity Productions Foundation.", source: "YouTube · Unity Productions Foundation", youtubeId: "53h52Vp0pus", posterUrl: "https://i.ytimg.com/vi/53h52Vp0pus/hqdefault.jpg", category: "وثائقي", year: "2025", license: "مشاهدة مضمّنة من YouTube" },
];

const officialLibraries = [
  { title: "قبس – أفلام قصص الأنبياء", description: "أفلام وحلقات رسوم إسلامية من الناشر.", url: "https://myqabas.com/episodes", tag: "أفلام وحلقات" },
  { title: "يقين – مكتبة المشاهدة", description: "سلاسل مرئية في السيرة والصحابة والقرآن.", url: "https://yaqeeninstitute.org/watch", tag: "سلاسل ودروس" },
  { title: "إسلام تشانل – الدراما", description: "أعمال درامية وسلاسل تاريخية من القناة.", url: "https://watch.islamchannel.tv/series/playlist/76", tag: "دراما تاريخية" },
  { title: "إسلام تشانل", description: "تصفح مكتبة البرامج والأعمال المنشورة رسميًا.", url: "https://watch.islamchannel.tv/", tag: "مكتبة مرئية" },
];

export default function CinemaPlayerPage() {
  const [films, setFilms] = useState<Film[]>(youtubeWorks);
  const [currentId, setCurrentId] = useState(youtubeWorks[0].id);
  const [filter, setFilter] = useState("الكل");
  const [query, setQuery] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("اختر فيلمًا من مكتبة يوتيوب أو انتظر تحميل مكتبة التشغيل المباشر.");
  const videoRef = useRef<HTMLVideoElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const current = films.find((film) => film.id === currentId) ?? films[0];
  const currentIndex = Math.max(0, films.findIndex((film) => film.id === current?.id));
  const visible = useMemo(() => films.filter((film) =>
    (filter === "الكل" || (filter === "أفلام" ? film.category === "فيلم" : filter === "مسلسلات" ? film.category === "مسلسل" : film.category === "وثائقي")) &&
    [film.title, film.description, film.source].join(" ").toLowerCase().includes(query.toLowerCase())
  ), [films, filter, query]);

  useEffect(() => {
    let active = true;
    fetch("/api/media/library", { cache: "no-store" })
      .then((response) => response.json())
      .then((data) => {
        if (!active) return;
        const items: Film[] = (data.items ?? []).filter((item: any) => typeof item.streamUrl === "string" && /^https:\/\//i.test(item.streamUrl))
          .map((item: any) => ({
            id: String(item.id), title: item.title || "عمل مرئي",
            description: item.description || "عمل مرئي متاح للتشغيل المباشر.",
            source: item.source || "Internet Archive",
            streamUrl: item.streamUrl, posterUrl: item.posterUrl,
            category: /documentary|وثائقي/i.test(item.title || "") ? "وثائقي" : /episode|series|الحلقة|مسلسل|سلسلة/i.test(item.title || "") ? "مسلسل" : "فيلم",
            year: item.year, license: item.license, format: item.format,
          }));
        const combined = [...youtubeWorks, ...items];
        setFilms(combined);
        setCurrentId((old) => old || combined[0]?.id || "");
        setNotice(items.length ? "تمت استعادة يوتيوب وإضافة الأعمال المتاحة للتشغيل المباشر." : "يوتيوب والمكتبات ظاهرة؛ لا توجد حاليًا ملفات فيديو مباشرة إضافية.");
      })
      .catch(() => { if (active) setNotice("تعذر تحميل المكتبة المفتوحة؛ ما زالت قائمة يوتيوب والمكتبات متاحة."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !current?.streamUrl) return;
    video.pause();
    video.src = current.streamUrl;
    video.load();
    video.volume = volume;
    setIsPlaying(false);
    setNotice("تم تجهيز الفيديو داخل المشغّل. اضغط تشغيل.");
    return () => { video.pause(); video.removeAttribute("src"); video.load(); };
  }, [current?.id]);

  const playPause = async () => {
    const video = videoRef.current;
    if (!video || !current?.streamUrl) return;
    if (video.paused) {
      try { await video.play(); setNotice("يعمل الفيديو داخل رسالة خير."); }
      catch { setNotice("تعذر التشغيل؛ قد يكون المصدر قد أوقف الرابط أو لا يسمح بالتشغيل المباشر."); }
    } else video.pause();
  };
  const move = (direction: -1 | 1) => {
    if (!films.length) return;
    setCurrentId(films[(currentIndex + direction + films.length) % films.length].id);
  };
  const fullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await screenRef.current?.requestFullscreen();
    } catch { setNotice("ملء الشاشة غير مدعوم في هذا المتصفح."); }
  };

  return (
    <main className="rk-cinema" dir="rtl">
      <nav className="nav"><Link href="/">✦ رسالة خير</Link><Link href="/media">مركز الميديا</Link><Link href="/tv">التلفزيون</Link></nav>
      <header className="hero"><span>RESALAT KHAIR · CINEMA</span><h1>سينما رسالة خير</h1><p>يوتيوب ومكتبات الناشرين، إلى جانب تشغيل الملفات المباشرة داخل المنصة.</p></header>
      <section className="theater">
        <div className="screen-head"><span>● شاشة السينما</span><b>{current?.title ?? "مكتبة المشاهدة"}</b></div>
        <div className="screen" ref={screenRef}>
          {current?.youtubeId ? <iframe key={current.id} src={`https://www.youtube-nocookie.com/embed/${current.youtubeId}?autoplay=0&rel=0&modestbranding=1`} title={current.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /> :
            current?.streamUrl ? <video ref={videoRef} playsInline preload="metadata" controls={false} onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} onEnded={() => setIsPlaying(false)} poster={current.posterUrl} /> :
            <div className="empty-screen"><strong>✦ رسالة خير</strong><span>{loading ? "جارٍ تحميل مكتبة الفيديو…" : "اختر عملًا من المكتبة."}</span></div>}
        </div>
        <div className="now"><small>يعرض الآن</small><strong>{current?.title ?? "لم يتم اختيار فيديو"}</strong><span>{current?.source ?? ""}</span></div>
        <div className="controls">
          <button onClick={() => move(-1)} disabled={films.length < 2}>‹ السابق</button>
          <button className="main-control" onClick={playPause} disabled={!current?.streamUrl}>{isPlaying ? "Ⅱ إيقاف مؤقت" : "▶ تشغيل"}</button>
          <button onClick={() => move(1)} disabled={films.length < 2}>التالي ›</button>
          <label>الصوت <input type="range" min="0" max="1" step="0.05" value={volume} disabled={!current?.streamUrl} onChange={(e) => { const v = Number(e.target.value); setVolume(v); if (videoRef.current) videoRef.current.volume = v; }} /></label>
          <button onClick={fullscreen}>⛶ ملء الشاشة</button>
        </div>
        <p className="status" role="status">{current?.youtubeId ? "تشغيل يوتيوب مضمّن داخل الشاشة؛ استخدم أزرار يوتيوب للتحكم بالصوت والتشغيل." : notice}</p>
        {current?.license && <small className="license">الترخيص/الإتاحة: {current.license}</small>}
      </section>
      <section className="library">
        <div className="library-head"><div><span>VIDEO LIBRARY</span><h2>مكتبة المشاهدة</h2></div><b>{visible.length} عمل</b></div>
        <input className="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ابحث عن فيلم أو مسلسل…" />
        <div className="filters">{["الكل", "أفلام", "مسلسلات", "وثائقيات"].map((x) => <button key={x} className={filter === x ? "active" : ""} onClick={() => setFilter(x)}>{x}</button>)}</div>
        {loading ? <p className="empty">جارٍ تحميل المكتبة…</p> : visible.length ? <div className="grid">{visible.map((film) =>
          <button key={film.id} className={current?.id === film.id ? "item active" : "item"} onClick={() => { setCurrentId(film.id); }}>
            <span className="poster" style={film.posterUrl ? { backgroundImage: `linear-gradient(0deg,#000b,#0002),url("${film.posterUrl}")` } : undefined}>▶</span>
            <span className="copy"><b>{film.title}</b><small>{film.category}{film.year ? ` · ${film.year}` : ""}</small><em>{film.source}</em></span>
          </button>
        )}</div> : <p className="empty">لا توجد أعمال في هذا التصنيف حاليًا.</p>}
      </section>
      <section className="publishers">
        <div className="library-head"><div><span>OFFICIAL PUBLISHERS</span><h2>مكتبات الناشرين الرسمية</h2></div><b>مصادر مشاهدة إضافية</b></div>
        <p className="status">هذه المكتبات عادت إلى الصفحة. يفتح محتواها لدى الناشر عندما لا يوفر تضمينًا أو رابط تشغيل مباشرًا مسموحًا.</p>
        <div className="publisher-grid">{officialLibraries.map((item) => <a className="publisher" href={item.url} target="_blank" rel="noopener noreferrer" key={item.title}><small>{item.tag}</small><b>{item.title}</b><span>{item.description}</span><strong>زيارة المكتبة ↗</strong></a>)}</div>
      </section>
      <footer><Link href="/">الرئيسية</Link><span>مشاهدة نافعة وأثر طيب</span></footer>
      <style jsx>{`
        .rk-cinema{min-height:100vh;max-width:1200px;margin:auto;padding:22px 18px 45px;background:#090908;color:#f2ead8;font-family:inherit}
        .nav{display:flex;justify-content:space-between;gap:12px;padding:12px 2px 18px;border-bottom:1px solid #44351f}.nav a{color:#d9b76f;text-decoration:none;font-size:13px;font-weight:700}
        .hero{text-align:center;padding:35px 10px 25px}.hero>span,.library-head span{font:10px Arial;letter-spacing:2px;color:#c8a45e}.hero h1{font-size:clamp(30px,5vw,48px);color:#e8ca83;margin:9px}.hero p{font-size:13px;color:#aaa08e}
        .theater{padding:14px;border:1px solid #72572f;border-radius:17px;background:linear-gradient(145deg,#1d1911,#10100e);box-shadow:0 20px 55px #0008}.screen-head{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:2px 4px 12px;color:#d9b76f;font-size:12px}.screen-head b{color:#f0d99f}
        .screen{position:relative;width:100%;height:0;padding-bottom:56.25%;overflow:hidden;background:#000;border-radius:10px}.screen video,.screen iframe{position:absolute;inset:0;width:100%;height:100%;border:0;object-fit:contain;background:#000}.empty-screen{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:13px;background:radial-gradient(circle,#292116,#080807 70%);color:#d9b76f}.empty-screen strong{font-size:28px}.empty-screen span{font-size:12px;color:#b9ad98}
        .screen:fullscreen{width:100vw;height:100vh;padding:0;border-radius:0}.screen:fullscreen video,.screen:fullscreen iframe{width:100%;height:100%}
        .now{display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;padding:13px}.now small{color:#d2ad67}.now strong{font-size:clamp(15px,3vw,21px);color:#f0d99f}.now span{font-size:11px;color:#a99d88}
        .controls{display:flex;justify-content:center;align-items:center;gap:9px;flex-wrap:wrap}.controls button{border:1px solid #c9a45e;border-radius:28px;padding:10px 15px;background:linear-gradient(135deg,#e4c47e,#b88b3d);color:#17130b;font:inherit;font-size:12px;font-weight:800;cursor:pointer}.controls button:disabled{opacity:.4;cursor:not-allowed}.controls .main-control{background:linear-gradient(135deg,#f0d99f,#bd9147)}.controls label{display:flex;align-items:center;gap:7px;color:#e4cb91;font-size:12px}.controls input{width:90px;accent-color:#d2ad67}.status{text-align:center;color:#b5a78e;font-size:11px;line-height:1.8;margin:13px 0 0}.license{display:block;text-align:center;color:#8e826c;font-size:10px;margin-top:6px}
        .library,.publishers{padding:35px 2px 10px}.library-head{display:flex;justify-content:space-between;align-items:end;gap:12px}.library-head h2{color:#e6c77f;font-size:24px;margin:5px 0}.library-head>b{font-size:11px;color:#a99c83}.search{box-sizing:border-box;width:100%;margin:14px 0 10px;padding:12px;border:1px solid #594729;border-radius:10px;background:#11100d;color:#f4ead4;font:inherit;font-size:13px}.filters{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}.filters button{border:1px solid #5a482a;border-radius:30px;padding:8px 16px;color:#d9c79d;background:#17140f;cursor:pointer}.filters button.active{background:#c8a45e;color:#17130b}
        .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:11px}.item{display:flex;align-items:center;gap:12px;text-align:right;padding:10px;border:1px solid #493b25;border-radius:13px;background:#15120e;color:inherit;cursor:pointer;min-width:0}.item.active,.item:hover{border-color:#d7b96d;background:#261e12}.poster{display:grid;place-items:center;flex:none;width:90px;height:72px;border-radius:8px;background-color:#292116;background-size:cover;background-position:center;color:#f4d58e}.copy{display:grid;gap:5px;min-width:0}.copy b{font-size:12px;color:#f0d99f;line-height:1.6}.copy small,.copy em{font-size:10px;color:#a99b7f;font-style:normal}
        .publisher-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:15px}.publisher{display:flex;flex-direction:column;gap:9px;padding:17px;border:1px solid #514126;border-radius:14px;background:linear-gradient(145deg,#1d180f,#10100e);text-decoration:none;color:inherit;min-height:145px}.publisher small{align-self:flex-start;border:1px solid #765e34;border-radius:30px;padding:5px 9px;color:#d7b96d;font-size:10px}.publisher b{color:#f0d99f;font-size:15px}.publisher span{color:#b8ad9a;font-size:12px;line-height:1.8;flex:1}.publisher strong{color:#d7b96d;font-size:12px}
        footer{display:flex;justify-content:space-between;margin-top:35px;padding-top:15px;border-top:1px solid #332b1e;color:#948873;font-size:11px}footer a{color:#d7b66d;text-decoration:none}
        @media(max-width:620px){.rk-cinema{padding:15px 10px 35px}.theater{padding:8px}.controls{gap:6px}.controls button{padding:9px 10px;font-size:10px}.controls label{width:100%;justify-content:center}.grid{grid-template-columns:1fr}.poster{width:82px}.nav a{font-size:11px}.library-head{align-items:flex-start;flex-direction:column}}
      `}</style>
    </main>
  );
}
