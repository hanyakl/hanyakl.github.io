"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

type Work = {
  id: string; title: string; description: string; source: string;
  detailUrl: string; posterUrl?: string; streamUrl?: string;
  category: "فيلم" | "مسلسل" | "وثائقي"; license?: string; year?: string;
};

const libraries = [
  { title: "يقين – مكتبة المشاهدة المجانية", description: "أكثر من 2000 فيديو وسلسلة إسلامية مجانية بالكامل، دون اشتراك أو دفع.", url: "https://yaqeeninstitute.org/watch", tag: "مجانية بالكامل" },
];

const featured: Work[] = [
  { id: "hijra", title: "هجرة الرسول ﷺ", description: "الفيلم التاريخي المصري المنشور على يوتيوب.", source: "IMedia Movies · YouTube", detailUrl: "https://www.youtube.com/watch?v=kokK9C6cNI0", posterUrl: "https://i.ytimg.com/vi/kokK9C6cNI0/hqdefault.jpg", category: "فيلم", year: "1964" },
  { id: "sultan", title: "السلطان والقديس", description: "وثائقي تاريخي من الجهة المنتجة.", source: "Unity Productions Foundation", detailUrl: "https://www.upf.tv/films/sultan-and-the-saint/", posterUrl: "https://i.ytimg.com/vi/53h52Vp0pus/hqdefault.jpg", category: "وثائقي", year: "2025" },
];

function youtubeId(url: string) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) return parsed.pathname.slice(1).split("/")[0];
    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname === "/watch") return parsed.searchParams.get("v") ?? "";
      const parts = parsed.pathname.split("/").filter(Boolean);
      if (["embed", "shorts", "live"].includes(parts[0])) return parts[1] ?? "";
    }
  } catch {}
  return "";
}

function category(title: string): Work["category"] {
  if (/episode|series|season|الحلقة|مسلسل|سلسلة/i.test(title)) return "مسلسل";
  if (/documentary|وثائقي/i.test(title)) return "وثائقي";
  return "فيلم";
}

export default function MoviesPage() {
  const [works, setWorks] = useState<Work[]>(featured);
  const [filter, setFilter] = useState("الكل");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Work | null>(featured[0]);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [youtubeStarted, setYoutubeStarted] = useState(false);
  const [selectedLibrary, setSelectedLibrary] = useState<(typeof libraries)[number] | null>(null);
  const canControl = Boolean(selected?.streamUrl);

  useEffect(() => {
    let active = true;
    fetch("/api/media/library", { cache: "no-store" }).then(r => r.json()).then(data => {
      if (!active) return;
      const items: Work[] = (data.items ?? []).map((item: any) => ({
        id: "ia-" + item.id, title: item.title, description: item.description || "عمل مرئي من مصدر مفتوح.",
        source: item.source || "Internet Archive", detailUrl: item.detailUrl, posterUrl: item.posterUrl,
        streamUrl: item.streamUrl, category: category(item.title), license: item.license, year: item.year,
      }));
      setWorks([...featured, ...items]);
    }).catch(() => { if (active) setWorks(featured); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const visible = useMemo(() => works.filter(w => (filter === "الكل" || (filter === "أفلام" ? w.category === "فيلم" : filter === "مسلسلات" ? w.category === "مسلسل" : w.category === "وثائقي")) && [w.title,w.description,w.source].join(" ").toLowerCase().includes(query.toLowerCase())), [works,filter,query]);

  function selectWork(work: Work) {
    setSelectedLibrary(null);
    setSelected(work);
    setIsPlaying(false);
    setYoutubeStarted(false);
    if (videoRef.current) { videoRef.current.pause(); videoRef.current.removeAttribute("src"); videoRef.current.load(); }
  }

  function openLibrary(library: (typeof libraries)[number]) {
    setSelected(null);
    setSelectedLibrary(library);
    setIsPlaying(false);
    if (videoRef.current) { videoRef.current.pause(); videoRef.current.removeAttribute("src"); videoRef.current.load(); }
  }

  return <main className="sony" dir="rtl">
    <nav><Link href="/media">← مركز الميديا</Link><Link href="/">الرئيسية</Link></nav>
    <header className="hero"><span>RESALAT KHAIR · SONY THEATER</span><h1>مشغل رسالة خير</h1><p>سينما منزلية للأفلام والمسلسلات والمكتبات المرئية، بتجربة تشغيل موحدة داخل المنصة.</p></header>
    <section className="theater">
      <div className="screen">
        {selectedLibrary ? <iframe key={selectedLibrary.url} src={selectedLibrary.url} title={selectedLibrary.title} allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /> : selected?.streamUrl ? <video ref={videoRef} key={selected.id} src={selected.streamUrl} controls playsInline preload="metadata" muted={false} onLoadedMetadata={e => { e.currentTarget.muted = false; e.currentTarget.volume = 1; setIsMuted(false); }} onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} onEnded={() => setIsPlaying(false)} onVolumeChange={e => setIsMuted(e.currentTarget.muted)} /> : selected && youtubeId(selected.detailUrl) ? youtubeStarted ? <iframe key={selected.id} src={'https://www.youtube-nocookie.com/embed/' + youtubeId(selected.detailUrl) + '?autoplay=1&controls=1&mute=0&playsinline=1&rel=0&modestbranding=1'} title={selected.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /> : <button type="button" className="screen-play" onClick={() => setYoutubeStarted(true)} aria-label="تشغيل الفيديو"><span>▶</span><b>تشغيل الفيديو</b></button> : <div className="screen-empty"><b>رسالة خير</b><span>{selected ? "هذا العمل لا يوفر رابط بث مباشر متوافقًا." : "اختر مكتبة أو عملًا من القائمة"}</span></div>}
      </div>
      <div className="now"><b>{selectedLibrary?.title ?? selected?.title ?? "اختر مكتبة أو فيلمًا"}</b><small>{selectedLibrary ? "عرض المكتبة داخل مشغل رسالة خير" : selected?.source ?? "مشغل رسالة خير"}</small></div>
      <div className="player-controls">
        <button aria-label="السابق" onClick={() => { const i=visible.findIndex(w=>w.id===selected?.id); if(i>0) selectWork(visible[i-1]); }}>السابق</button>
        <button className="play" aria-label={isPlaying ? "إيقاف مؤقت" : "تشغيل"} disabled={!canControl} onClick={() => { const video=videoRef.current; if(!video) return; if(video.paused) void video.play().catch(() => setIsPlaying(false)); else video.pause(); }}>{isPlaying ? "⏸ إيقاف مؤقت" : "▶ تشغيل"}</button>
        <button aria-label="التالي" onClick={() => { const i=visible.findIndex(w=>w.id===selected?.id); if(i>=0 && i<visible.length-1) selectWork(visible[i+1]); }}>التالي</button>
        <button aria-label={isMuted ? "تشغيل الصوت" : "كتم الصوت"} disabled={!canControl} onClick={() => { const video=videoRef.current; if(!video) return; video.muted=!video.muted; setIsMuted(video.muted); }}>{isMuted ? "🔇 مكتوم" : "🔊 الصوت"}</button>
      </div>
      <p className="hint">{selectedLibrary ? "إذا ظهرت صفحة فارغة أو رسالة منع، فالمصدر يمنع العرض داخل المواقع الأخرى؛ استخدم زر فتح المصدر أسفل المشغل." : "اختر إحدى المكتبات أدناه لعرضها داخل شاشة المشغل. أزرار التحكم تعمل مع ملفات الفيديو المباشرة فقط."}</p>{selectedLibrary && <a className="source-link" href={selectedLibrary.url} target="_blank" rel="noopener noreferrer">فتح المصدر الرسمي في نافذة مستقلة ↗</a>}
    </section>
    <section className="catalog-section"><div className="heading"><div><small>UNIFIED LIBRARY</small><h2>المكتبة الموحدة للأفلام والمسلسلات</h2></div><span>{works.length} عملًا</span></div>
      <div className="search"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث عن فيلم أو مسلسل…" aria-label="بحث"/><div>{["الكل","أفلام","مسلسلات","وثائقيات"].map(x=><button key={x} className={filter===x?"active":""} onClick={()=>setFilter(x)}>{x}</button>)}</div></div>
      {loading ? <p className="empty">جارٍ تحميل المكتبة…</p> : <div className="grid">{visible.map(w=><button className={selected?.id===w.id?"work active":"work"} key={w.id} onClick={()=>selectWork(w)}><span className="poster" style={w.posterUrl?{backgroundImage:`linear-gradient(0deg,#000b,#0002),url(${w.posterUrl})`}:undefined}>▶</span><span className="copy"><b>{w.title}</b><small>{w.category}{w.year?" · "+w.year:""}</small><em>{w.source}</em><em>{w.streamUrl?"تشغيل مباشر داخل المشغل":"لا يتوفر بث مباشر داخل المشغل"}</em></span></button>)}</div>}
      {!loading && !visible.length && <p className="empty">لا توجد نتائج مطابقة.</p>}
    </section>
    <section className="libraries"><div className="heading"><div><small>OFFICIAL LIBRARIES</small><h2>المكتبات الموحدة</h2></div></div><div className="library-grid">{libraries.map(l=><button type="button" key={l.title} className={selectedLibrary?.url===l.url?"library-card active":"library-card"} onClick={()=>openLibrary(l)}><small>{l.tag}</small><b>{l.title}</b><p>{l.description}</p><strong>عرض داخل المشغل ←</strong></button>)}</div></section>
    <footer><Link href="/media">مركز الميديا</Link><Link href="/">رسالة خير</Link></footer>
    <style jsx>{`
      .sony{min-height:100vh;max-width:1200px;margin:auto;padding:20px clamp(14px,4vw,42px);background:#090908;color:#f4ead4}
      nav,footer{display:flex;justify-content:space-between;gap:16px}nav a,footer a{color:#d8b96d;text-decoration:none;font-size:13px}
      .hero{text-align:center;padding:38px 8px 25px}.hero>span,.heading small{font-size:10px;letter-spacing:.16em;color:#c8a45e}.hero h1{font-size:clamp(30px,5vw,48px);color:#e8ca80;margin:10px 0}.hero p{color:#b8ad9a;line-height:1.9;font-size:14px}
      .theater{padding:14px;border:1px solid #6b532c;border-radius:18px;background:linear-gradient(145deg,#211a10,#100f0c);box-shadow:0 18px 55px #0008}
      .screen{position:relative;width:100%;aspect-ratio:16/9;background:#000;border:5px solid #342918;border-radius:12px;overflow:hidden;display:grid;place-items:center}.screen video,.screen iframe{width:100%;height:100%;border:0;object-fit:contain;background:#000}.screen-play{position:absolute;inset:0;margin:auto;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;border:0;background:radial-gradient(ellipse at center,#211a10 0%,#090908 72%);color:#f0d99f;cursor:pointer}.screen-play span{display:grid;place-items:center;width:76px;height:76px;border:2px solid #e2c477;border-radius:50%;padding-right:4px;background:linear-gradient(145deg,#efd58f,#a9782e);color:#17120a;font-size:30px;box-shadow:0 0 35px #d6b66d55;transition:transform .2s}.screen-play:hover span{transform:scale(1.08)}.screen-play b{font-size:14px;letter-spacing:.03em}.source-link{display:block;text-align:center;color:#e8ca80;font-size:12px;margin:10px auto;text-decoration:underline}.screen-empty{display:grid;gap:10px;text-align:center;color:#d7bd7e}.screen-empty b{font-size:clamp(24px,5vw,42px)}.screen-empty span{font-size:13px;color:#9d927d}
      .now{display:flex;flex-direction:column;align-items:center;gap:5px;padding:13px}.now b{color:#f0d99f}.now small,.hint{color:#a99c83;font-size:11px;text-align:center;line-height:1.8}
      .player-controls{display:flex;justify-content:center;align-items:center;gap:9px;flex-wrap:wrap;margin:10px auto}.player-controls button{border:1px solid #806638;border-radius:30px;padding:10px 18px;background:#17130d;color:#e8ca80;font-weight:700;cursor:pointer}.player-controls .play{background:linear-gradient(135deg,#efd58f,#b88a3c);color:#17130b;min-width:120px}.player-controls button:disabled{opacity:.42;cursor:not-allowed;filter:grayscale(1)}.search input{min-width:0;flex:1;background:#0c0b09;border:1px solid #65502c;border-radius:9px;padding:12px;color:#fff;font-size:13px}.hint{margin:7px 0 0}
      .catalog-section,.libraries{margin-top:34px}.heading{display:flex;justify-content:space-between;align-items:end;gap:12px}.heading h2{font-size:22px;color:#e8ca80;margin:6px 0}.heading>span{color:#a99c83;font-size:11px}.search{display:grid;gap:10px;margin:14px 0}.search>div{display:flex;gap:7px;flex-wrap:wrap}.search button{border:1px solid #5d4929;background:#17130d;color:#ddc994;padding:8px 15px;border-radius:30px;cursor:pointer}.search button.active{background:#d6b66d;color:#17130b}
      .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:11px}.work{display:flex;align-items:center;gap:11px;text-align:right;padding:10px;border:1px solid #493b25;border-radius:13px;background:#14110d;color:inherit;cursor:pointer}.work.active,.work:hover{border-color:#d7b96d;background:#241c11}.poster{flex:none;width:76px;height:82px;border-radius:9px;border:1px solid #735b31;background:linear-gradient(145deg,#342714,#090908);background-size:cover;background-position:center;display:grid;place-items:center;color:#e8ca80;font-size:23px}.copy{display:grid;gap:5px;min-width:0}.copy b{font-size:13px;color:#f0d99f}.copy small{font-size:11px;color:#c8a45e}.copy em{font-size:10px;color:#a99c83;font-style:normal}
      .library-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-top:14px}.library-card{display:flex;flex-direction:column;align-items:stretch;text-align:right;gap:9px;padding:17px;border:1px solid #514126;border-radius:13px;background:#17130e;color:inherit;min-height:150px;cursor:pointer}.library-card.active,.library-card:hover{border-color:#d7b96d;background:#241c11}.library-grid small,.library-grid strong{color:#d7b96d;font-size:11px}.library-grid b{color:#f0d99f}.library-grid p{font-size:12px;line-height:1.8;color:#b8ad9a;margin:0;flex:1}footer{justify-content:center;margin:36px 0 8px}
      .empty{padding:20px;text-align:center;color:#b8ad9a;border:1px dashed #67512e;border-radius:12px}
      @media(max-width:600px){.player-controls{gap:6px}.player-controls button{padding:9px 13px}.heading{align-items:flex-start;flex-direction:column}.grid{grid-template-columns:1fr}}
    `}</style>
  </main>;
}
