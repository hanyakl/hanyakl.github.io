"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

type Work = {
  id: string; title: string; description: string; source: string;
  detailUrl: string; posterUrl?: string; streamUrl?: string;
  category: "فيلم" | "مسلسل" | "وثائقي"; license?: string; year?: string;
};

type Library = { id: string; title: string; description: string; url: string; externalUrl?: string; tag: string; kind: "iframe" | "hls" };

const libraries: Library[] = [
  { id: "qabas", title: "قبس – مكتبة الدروس العلمية", description: "سلاسل ودروس شرعية مرتبة حسب الموضوع والمحاضر، مع مسارات تعليمية.", url: "https://qabas.tv/", tag: "مكتبة تعليمية مجانية", kind: "iframe" },
  { id: "yaqeen", title: "يقين – مكتبة المشاهدة", description: "أحدث مكتبة فيديوهات معهد يقين الرسمية داخل المشغل، مع رابط للمكتبة الكاملة.", url: "https://www.youtube.com/embed/videoseries?list=UU3vHW2h22WE-pNi5WJtRIjg&playsinline=1&controls=1&rel=0", externalUrl: "https://yaqeeninstitute.org/watch", tag: "محتوى مجاني", kind: "iframe" },
  { id: "islam-channel", title: "Islam Channel – البث المباشر", description: "البث الإنجليزي لقناة إسلام تشانل داخل شاشة المشغل.", url: "https://live.islamchannel.tv/live7/islamtv_english/bitrate1.isml/live.m3u8", tag: "بث مباشر", kind: "hls" },
];

const featured: Work[] = [
  { id: "hijra", title: "هجرة الرسول ﷺ", description: "الفيلم التاريخي المصري المنشور على يوتيوب.", source: "IMedia Movies · YouTube", detailUrl: "https://www.youtube.com/watch?v=kokK9C6cNI0", posterUrl: "https://i.ytimg.com/vi/kokK9C6cNI0/hqdefault.jpg", category: "فيلم", year: "1964" },
  { id: "sultan", title: "السلطان والقديس", description: "وثائقي تاريخي من الجهة المنتجة.", source: "Unity Productions Foundation · YouTube الرسمي", detailUrl: "https://www.youtube.com/watch?v=53h52Vp0pus", posterUrl: "https://i.ytimg.com/vi/53h52Vp0pus/hqdefault.jpg", category: "وثائقي", year: "2025" },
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
  const [volume, setVolume] = useState(0.85);
  const [notice, setNotice] = useState("اختر فيلمًا من القائمة لبدء المشاهدة داخل المنصة.");
  const [youtubeStarted, setYoutubeStarted] = useState(false);
  const screenRef = useRef<HTMLDivElement>(null);
  const youtubeFrameRef = useRef<HTMLIFrameElement>(null);
  const [selectedLibrary, setSelectedLibrary] = useState<Library | null>(null);
  const libraryVideoRef = useRef<HTMLVideoElement>(null);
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

  useEffect(() => {
    if (!selectedLibrary || selectedLibrary.kind !== "hls") return;
    const video = libraryVideoRef.current;
    if (!video) return;
    let hls: any = null;
    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      const Hls = (window as any).Hls;
      if (Hls?.isSupported()) {
        hls = new Hls({ enableWorker: true, lowLatencyMode: false });
        hls.loadSource(selectedLibrary.url);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, () => { if (!cancelled) setNotice("بث إسلام تشانل جاهز. اضغط تشغيل."); });
        hls.on(Hls.Events.ERROR, (_: unknown, data: any) => { if (data?.fatal && !cancelled) setNotice("تعذر استقبال بث إسلام تشانل حاليًا؛ قد يكون المصدر مقيدًا أو متوقفًا."); });
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = selectedLibrary.url;
        video.addEventListener("loadedmetadata", () => { if (!cancelled) setNotice("بث إسلام تشانل جاهز. اضغط تشغيل."); }, { once: true });
        video.addEventListener("error", () => { if (!cancelled) setNotice("تعذر تشغيل البث من المصدر حاليًا."); }, { once: true });
      } else {
        setNotice("هذا المتصفح لا يدعم تشغيل بث HLS.");
      }
    };
    if ((window as any).Hls) start();
    else {
      let script = document.querySelector<HTMLScriptElement>('script[data-rk-hls="true"]');
      if (!script) {
        script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/npm/hls.js@1.6.15/dist/hls.min.js";
        script.async = true;
        script.dataset.rkHls = "true";
        document.head.appendChild(script);
      }
      script.addEventListener("load", start, { once: true });
      script.addEventListener("error", () => { if (!cancelled) setNotice("تعذر تحميل مكتبة تشغيل البث."); }, { once: true });
    }
    return () => { cancelled = true; if (hls) hls.destroy(); video.pause(); video.removeAttribute("src"); video.load(); };
  }, [selectedLibrary?.id]);

  function selectWork(work: Work) {
    setSelectedLibrary(null);
    setSelected(work);
    setIsPlaying(false);
    setNotice(work.streamUrl || youtubeId(work.detailUrl) ? "الفيديو جاهز. اضغط تشغيل للمشاهدة." : "هذا العمل لا يحتوي على رابط تشغيل مباشر.");
    setYoutubeStarted(false);
    if (videoRef.current) { videoRef.current.pause(); videoRef.current.removeAttribute("src"); videoRef.current.load(); }
  }

  const openFullscreen = async () => {
    try {
      if (screenRef.current && !document.fullscreenElement) await screenRef.current.requestFullscreen();
      else if (document.fullscreenElement) await document.exitFullscreen();
    } catch { setNotice("وضع ملء الشاشة غير مدعوم في هذا المتصفح."); }
  };

  function openLibrary(library: Library) {
    setSelected(null);
    setSelectedLibrary(library);
    setIsPlaying(false);
    setNotice(library.kind === "hls" ? "جارٍ تجهيز بث إسلام تشانل داخل المشغل…" : "جارٍ فتح المكتبة داخل شاشة رسالة خير؛ قد تمنع سياسة المصدر التضمين.");
    if (videoRef.current) { videoRef.current.pause(); videoRef.current.removeAttribute("src"); videoRef.current.load(); }
  }

  return <main className="sony" dir="rtl">
    <nav><Link href="/media">← مركز الميديا</Link><Link href="/">الرئيسية</Link></nav>
    <header className="hero"><span>RESALAT KHAIR · SONY THEATER</span><h1>مشغل رسالة خير</h1><p>سينما منزلية للأفلام والمسلسلات والمكتبات المرئية، بتجربة تشغيل موحدة داخل المنصة.</p></header>
    <section className="theater rk-tv-theater" aria-label="مشغل الأفلام">
      <div className="rk-tv-topline"><span className="rk-tv-live-dot" /> <span>شاشة العرض</span><span className="rk-tv-channel-count">مشغل الأفلام والمسلسلات</span></div>
      <div className="rk-tv-bezel" ref={screenRef}>
        <div className="rk-tv-screen">
          {selectedLibrary ? selectedLibrary.kind === "hls" ? <video ref={libraryVideoRef} key={selectedLibrary.id} controls={false} playsInline preload="metadata" onPlay={() => { setIsPlaying(true); setNotice("يعمل بث إسلام تشانل الآن."); }} onPause={() => setIsPlaying(false)} onError={() => setNotice("تعذر تشغيل بث إسلام تشانل من المصدر حاليًا.")} /> : <iframe key={selectedLibrary.url} src={selectedLibrary.url} title={selectedLibrary.title} allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /> : selected?.streamUrl ? <video ref={videoRef} key={selected.id} src={selected.streamUrl} controls={false} playsInline preload="metadata" muted={false} onLoadedMetadata={e => { e.currentTarget.volume=volume; e.currentTarget.muted=false; setIsMuted(false); }} onPlay={() => {setIsPlaying(true);setNotice("يعمل الفيديو الآن.");}} onPause={() => setIsPlaying(false)} onEnded={() => {setIsPlaying(false);setNotice("انتهى الفيديو.");}} onError={() => {setIsPlaying(false);setNotice("تعذر تشغيل هذا الملف من مصدره حاليًا.");}} onVolumeChange={e => setIsMuted(e.currentTarget.muted)} /> : selected && youtubeId(selected.detailUrl) ? youtubeStarted ? <iframe ref={youtubeFrameRef} key={selected.id} src={'https://www.youtube.com/embed/' + youtubeId(selected.detailUrl) + '?autoplay=1&controls=1&mute=0&playsinline=1&rel=0&enablejsapi=1&origin=' + encodeURIComponent(window.location.origin)} title={selected.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen; web-share" allowFullScreen loading="eager" referrerPolicy="origin-when-cross-origin" /> : <div className="rk-tv-placeholder"><div className="rk-tv-play-mark">▶</div><span className="rk-tv-overline">RESALAT KHAIR · MOVIES</span><b>{selected.title}</b><p>اضغط تشغيل لبدء عرض الفيلم.</p></div> : <div className="rk-tv-placeholder"><div className="rk-tv-play-mark">▶</div><span className="rk-tv-overline">RESALAT KHAIR · MOVIES</span><b>{selected ? selected.title : "اختر فيلمًا من الدليل"}</b><p>{selected ? "لا يتوفر رابط بث مباشر متوافق لهذا العمل." : "اختر فيلمًا أو مسلسلًا من القائمة لعرضه هنا."}</p></div>}
        </div>
      </div>
      <div className="rk-tv-now rk-tv-now-under-video">
        <small>يُعرض الآن</small>
        <strong>{selectedLibrary?.title ?? selected?.title ?? "لا يوجد فيلم محدد"}</strong>
        <span>{selectedLibrary ? "مكتبة خارجية" : selected?.source ?? "رسالة خير"}</span>
      </div>
      <div className="rk-tv-stand"><span /></div>
      <div className="rk-tv-controls">
        <div className="rk-tv-actions rk-tv-switch-actions">
          <button type="button" className="rk-tv-switch-btn" onClick={() => {const i=visible.findIndex(w=>w.id===selected?.id);if(i>0)selectWork(visible[i-1]);}} disabled={!selected || visible.findIndex(w=>w.id===selected?.id)<=0}>‹ السابق</button>
          <button type="button" className="rk-tv-play-btn" onClick={() => {if(selectedLibrary){if(selectedLibrary.kind === "hls" && libraryVideoRef.current){const v=libraryVideoRef.current;if(v.paused)void v.play().catch(()=>setNotice("تعذر تشغيل البث؛ جرّب مرة أخرى."));else v.pause();}return;} if(selected && youtubeId(selected.detailUrl) && !selected.streamUrl){if(!youtubeStarted){setYoutubeStarted(true);setIsPlaying(true);setNotice("جارٍ بدء فيديو YouTube داخل الشاشة.");}else{const nextPlaying=!isPlaying;youtubeFrameRef.current?.contentWindow?.postMessage(JSON.stringify({event:"command",func:nextPlaying?"playVideo":"pauseVideo",args:[]}),"*");setIsPlaying(nextPlaying);}return;}const video=videoRef.current;if(!video)return;if(video.paused)void video.play().then(()=>setNotice("يعمل الفيديو الآن.")).catch(()=>setNotice("تعذر التشغيل. تحقق من توفر الفيديو أو جرّب عملًا آخر."));else video.pause();}} disabled={!selected && !selectedLibrary || Boolean(selectedLibrary && selectedLibrary.kind !== "hls")}>{isPlaying ? "Ⅱ إيقاف مؤقت" : selectedLibrary?.kind === "hls" ? "▶ تشغيل البث" : "▶ تشغيل الفيديو"}</button>
          <button type="button" className="rk-tv-switch-btn" onClick={() => {const i=visible.findIndex(w=>w.id===selected?.id);if(i>=0&&i<visible.length-1)selectWork(visible[i+1]);}} disabled={!selected || visible.findIndex(w=>w.id===selected?.id)<0 || visible.findIndex(w=>w.id===selected?.id)>=visible.length-1}>التالي ›</button>
          <label className="rk-tv-volume">الصوت <input aria-label="مستوى الصوت" type="range" min="0" max="1" step="0.05" value={volume} onChange={event=>{const next=Number(event.target.value);setVolume(next);if(videoRef.current)videoRef.current.volume=next;if(libraryVideoRef.current)libraryVideoRef.current.volume=next;}} /></label>
          <button type="button" onClick={openFullscreen}>⛶ ملء الشاشة</button>
        </div>
      </div>
      <p role="status" aria-live="polite" className="rk-tv-status">{notice}</p>
      {selectedLibrary && <a className="source-link" href={selectedLibrary.externalUrl ?? selectedLibrary.url} target="_blank" rel="noopener noreferrer">فتح المصدر الرسمي عند تعذر التضمين ↗</a>}{selected && <a className="source-link" href={selected.detailUrl} target="_blank" rel="noopener noreferrer">فتح العمل لدى المصدر الأصلي ↗</a>}
    </section>
    <section className="catalog-section"><div className="heading"><div><small>UNIFIED LIBRARY</small><h2>المكتبة الموحدة للأفلام والمسلسلات</h2></div><span>{works.length} عملًا</span></div>
      <div className="search"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث عن فيلم أو مسلسل…" aria-label="بحث"/><div>{["الكل","أفلام","مسلسلات","وثائقيات"].map(x=><button key={x} className={filter===x?"active":""} onClick={()=>setFilter(x)}>{x}</button>)}</div></div>
      {loading ? <p className="empty">جارٍ تحميل المكتبة…</p> : <div className="grid">{visible.map(w=><button className={selected?.id===w.id?"work active":"work"} key={w.id} onClick={()=>selectWork(w)}><span className="poster" style={w.posterUrl?{backgroundImage:`linear-gradient(0deg,#000b,#0002),url(${w.posterUrl})`}:undefined}>▶</span><span className="copy"><b>{w.title}</b><small>{w.category}{w.year?" · "+w.year:""}</small><em>{w.source}</em><em>{w.streamUrl?"تشغيل مباشر داخل المشغل":"لا يتوفر بث مباشر داخل المشغل"}</em></span></button>)}</div>}
      {!loading && !visible.length && <p className="empty">لا توجد نتائج مطابقة.</p>}
    </section>
    <section className="libraries"><div className="heading"><div><small>OFFICIAL LIBRARIES</small><h2>المكتبات الموحدة</h2></div></div><div className="library-grid">{libraries.map(l=><button type="button" key={l.title} className={selectedLibrary?.url===l.url?"library-card active":"library-card"} onClick={()=>openLibrary(l)}><small>{l.tag}</small><b>{l.title}</b><p>{l.description}</p><strong>عرض داخل المشغل ←</strong></button>)}</div></section>
    <footer><Link href="/media">مركز الميديا</Link><Link href="/">رسالة خير</Link></footer>
    <style jsx>{`
      .theater.rk-tv-theater{padding:18px;border:1px solid #6b532c;border-radius:18px;background:linear-gradient(145deg,#211a10,#100f0c);box-shadow:0 18px 55px #0008}
      .rk-tv-topline{display:flex;align-items:center;gap:9px;color:#e8ca80;font-size:13px;margin:0 0 12px}
      .rk-tv-live-dot{width:8px;height:8px;border-radius:50%;background:#d9b765;box-shadow:0 0 10px #d9b765}
      .rk-tv-channel-count{margin-inline-start:auto;color:#b8ad9a;font-size:11px}
      .rk-tv-bezel{width:100%;margin:0 auto;overflow:hidden;padding:6px;border:1px solid #5a4526;border-radius:14px;background:#080807;box-sizing:border-box}
      .rk-tv-screen{position:relative;width:100%;height:0!important;padding:0 0 56.25%!important;overflow:hidden;border-radius:8px;background:#000}
      .rk-tv-screen video,.rk-tv-screen iframe{position:absolute!important;inset:0!important;display:block!important;width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;margin:0!important;border:0!important;object-fit:contain!important;background:#000}
      .rk-tv-placeholder{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:radial-gradient(ellipse at center,#211a10,#050505 75%);color:#f0d99f;text-align:center;padding:12px}
      .rk-tv-play-mark{display:grid;place-items:center;width:62px;height:62px;border:2px solid #d7b66d;border-radius:50%;background:linear-gradient(145deg,#e7c477,#9c712e);color:#211707;font-size:25px}
      .rk-tv-overline{font-size:10px;letter-spacing:.14em;color:#c8a45e}.rk-tv-placeholder b{font-size:clamp(15px,3vw,22px)}.rk-tv-placeholder p{font-size:11px;color:#b8ad9a;margin:0}
      .rk-tv-now-under-video{display:flex;flex-direction:column;align-items:center;gap:3px;margin:12px auto 14px;padding:10px 16px;text-align:center}
      .rk-tv-now-under-video small{color:#d2ad67;font-size:11px}.rk-tv-now-under-video strong{color:#f0d99f;font-size:clamp(16px,3vw,21px);font-weight:800;line-height:1.6}.rk-tv-now-under-video span{color:#b7ad9b;font-size:11px}
      .rk-tv-stand{width:34%;height:8px;margin:-5px auto 12px;border-radius:0 0 12px 12px;background:linear-gradient(90deg,#17120b,#a17a3b,#17120b)}
      .rk-tv-controls{display:flex;justify-content:center}.rk-tv-actions{display:flex;align-items:center;justify-content:center;gap:9px;flex-wrap:wrap}
      .rk-tv-switch-actions button{border:1px solid #d2ad67;border-radius:30px;padding:10px 17px;background:linear-gradient(135deg,#e4c47e,#b88b3d);color:#17130b;box-shadow:0 4px 14px #d2ad6729;font-weight:800;cursor:pointer}
      .rk-tv-switch-actions button:hover:not(:disabled){background:linear-gradient(135deg,#f0d99f,#c69b4f);border-color:#f0d99f}
      .rk-tv-switch-actions button:disabled{opacity:.42;cursor:not-allowed}
      .rk-tv-switch-actions .rk-tv-play-btn{background:linear-gradient(135deg,#f0d99f,#bd9147);color:#17130b;border-color:#f0d99f;min-width:145px}
      .rk-tv-volume{display:flex;align-items:center;gap:8px;color:#e4cb91;font-size:12px;padding:0 8px}.rk-tv-volume input{width:90px;accent-color:#d2ad67;cursor:pointer}
      .rk-tv-status{margin:12px 0 0;text-align:center;color:#b8ad9a;font-size:11px;line-height:1.8}
      .rk-tv-bezel:fullscreen{width:100vw;height:100dvh;padding:0;border:0;border-radius:0;background:#000}.rk-tv-bezel:fullscreen .rk-tv-screen{width:100%;height:100%!important;padding:0!important;border-radius:0}
      @media(max-width:620px){.theater.rk-tv-theater{padding:10px}.rk-tv-bezel{padding:4px}.rk-tv-controls{align-items:flex-start;flex-direction:column}.rk-tv-actions{width:100%}.rk-tv-actions button{flex:1;text-align:center}.rk-tv-volume{width:100%;justify-content:center}.rk-tv-volume input{flex:1;max-width:150px}}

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
