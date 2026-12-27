"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { TV_CHANNELS, loadTVChannels, type TVChannel } from "../tv-channels";

const categories = ["الكل", "قرآن كريم", "السنة النبوية", "علوم شرعية", "قرآن وسنة ودعوة", "دعوة وعلوم شرعية"];

const featuredMedia = [
  {
    id: "film-alresalah",
    type: "فيلم ديني",
    title: "الرسالة",
    description: "الفيلم التاريخي للمخرج مصطفى العقاد عن بدايات الدعوة الإسلامية.",
    videoId: "daQadDM6kPg",
    source: "قناة الشرق على يوتيوب",
  },
  {
    id: "series-yusuf",
    type: "مسلسل تاريخي",
    title: "يوسف الصديق",
    description: "عمل درامي تاريخي يتناول قصة نبي الله يوسف عليه السلام.",
    videoId: "ua_Xv-ahQMg",
    source: "سلام ميديا – الحلقة الأولى",
  },
  {
    id: "series-khalid",
    type: "مسلسل تاريخي",
    title: "خالد بن الوليد",
    description: "مسلسل تاريخي عن سيرة القائد الإسلامي خالد بن الوليد رضي الله عنه.",
    videoId: "0HhIN6k3Ytc",
    source: "Almaha TV – الحلقة الأولى",
  },
];

export default function TVPage() {
  const [channels, setChannels] = useState<TVChannel[]>(TV_CHANNELS);
  const [selectedId, setSelectedId] = useState("saudi-quran");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("الكل");
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("اختر قناة من القائمة لتشغيل بثها داخل المنصة.");
  const [selectedMedia, setSelectedMedia] = useState(featuredMedia[0]);
  const screenRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const selected = channels.find((channel) => channel.id === selectedId) ?? channels[0];
  const filtered = useMemo(() => channels.filter((channel) => {
    const matchesQuery = [channel.name, channel.country, channel.language, channel.category, channel.provider].join(" ").toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "الكل" || channel.category.includes(category) || (category === "وثائقيات عالمية" && /وثائقي|documentary/i.test(channel.category));
    return matchesQuery && matchesCategory;
  }), [channels, query, category]);

  useEffect(() => {
    let active = true;
    loadTVChannels().then((items) => {
      if (!active) return;
      setChannels(items);
      setSelectedId((current) => items.some((item) => item.id === current) ? current : items[0]?.id ?? "");
      setNotice("قنوات سنية من مصادرها الرسمية؛ التشغيل داخل شاشة رسالة خير.");
    }).catch(() => {
      if (active) setNotice("تظهر القنوات الرسمية المحفوظة للتشغيل داخل المنصة.");
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const streamUrl = selected?.embedUrl;
    if (!video || !streamUrl) return;
    let hls: any = null;
    let cancelled = false;
    setNotice("جارٍ الاتصال ببث القناة داخل المشغل…");
    video.pause();
    video.removeAttribute("src");
    video.load();
    const startHls = () => {
      if (cancelled) return;
      const HlsConstructor = (window as any).Hls;
      if (HlsConstructor && HlsConstructor.isSupported()) {
        hls = new HlsConstructor({ enableWorker: true, lowLatencyMode: false, maxBufferLength: 30, backBufferLength: 30, manifestLoadingMaxRetry: 4, levelLoadingMaxRetry: 4, fragLoadingMaxRetry: 6 });
        hls.loadSource(streamUrl);
        hls.attachMedia(video);
        hls.on(HlsConstructor.Events.MANIFEST_PARSED, () => {
          if (!cancelled) setNotice("تم تحميل بث القناة. اضغط تشغيل إذا لم يبدأ تلقائيًا.");
        });
        hls.on(HlsConstructor.Events.ERROR, (_event: unknown, data: any) => {
          if (data?.fatal && !cancelled) {
            setNotice("تعذر تحميل البث داخل المشغل من هذا المصدر. جرّب القناة الأخرى.");
            hls?.destroy();
            hls = null;
          }
        });
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = streamUrl;
        video.addEventListener("loadedmetadata", () => {
          if (!cancelled) setNotice("البث جاهز داخل مشغل رسالة خير.");
        }, { once: true });
      } else {
        setNotice("هذا المتصفح لا يدعم تشغيل بث HLS.");
      }
    };
    if ((window as any).Hls) startHls();
    else {
      let script = document.querySelector<HTMLScriptElement>('script[data-rk-hls="true"]');
      if (!script) {
        script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/npm/hls.js@1.6.15/dist/hls.min.js";
        script.async = true;
        script.dataset.rkHls = "true";
        document.head.appendChild(script);
      }
      script.addEventListener("load", startHls, { once: true });
      script.addEventListener("error", () => {
        if (!cancelled) setNotice("تعذر تحميل مكتبة تشغيل البث. تحقق من اتصال الإنترنت.");
      }, { once: true });
    }
    return () => {
      cancelled = true;
      if (hls) hls.destroy();
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [selected?.embedUrl]);

  const openFullscreen = async () => {
    try {
      if (screenRef.current && !document.fullscreenElement) {
        await screenRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      setNotice("وضع ملء الشاشة غير مدعوم في هذا المتصفح.");
    }
  };

  return (
    <main className="content-shell radio-page rk-tv-page" dir="rtl">
      <a className="back-link" href="/">← الرئيسية</a>
      <header className="rk-tv-heading">
        <div className="rk-tv-brand-icon" aria-hidden="true">
          <svg viewBox="0 0 64 64"><path d="M20 8 32 19 44 8M32 19v7M10 26h44v29H10z" /><path d="M16 32h32v17H16z" /><path d="m25 37 13 4-13 4z" /></svg>
        </div>
        <div><p className="eyebrow">RESALAT KHAIR · TELEVISION</p><h1>تلفزيون رسالة خير</h1><p className="lead">قنوات إسلامية سنية موثوقة؛ اختر القناة وسيبدأ بثها داخل شاشة المنصة.</p></div>
      </header>

      <section className="rk-tv-theater" aria-label="مشغل التلفزيون">
        <div className="rk-tv-topline"><span className="rk-tv-live-dot" /> <span>شاشة العرض</span><span className="rk-tv-channel-count">{channels.length} قناة</span></div>
        <div className="rk-tv-bezel" ref={screenRef}>
          <div className="rk-tv-screen">
            {selected?.embedUrl ? (
              <video ref={videoRef} key={selected.id} controls playsInline preload="none" autoPlay aria-label={selected.name} />
            ) : (
              <div className="rk-tv-placeholder">
                <div className="rk-tv-play-mark">▶</div>
                <span className="rk-tv-overline">RESALAT KHAIR TV</span>
                <b>{selected?.name ?? "اختر قناة من الدليل"}</b>
                <p>اختر قناة من القائمة لعرض البث داخل هذه الشاشة.</p>
              </div>
            )}
          </div>
        </div>
        <div className="rk-tv-stand"><span /></div>
        <div className="rk-tv-controls">
          <div className="rk-tv-now"><small>يُعرض الآن</small><strong>{selected?.name ?? "لا توجد قناة محددة"}</strong><span>{selected?.country} · {selected?.language}</span></div>
          <div className="rk-tv-actions">
            <button type="button" onClick={openFullscreen}>{typeof document !== "undefined" && document.fullscreenElement ? "إنهاء ملء الشاشة" : "⛶ ملء الشاشة"}</button>
          </div>
        </div>
      </section>

      <section className="rk-tv-directory">
        <div className="rk-tv-directory-head"><div><p className="eyebrow">CHANNEL GUIDE</p><h2>دليل القنوات</h2></div><span>{filtered.length} نتيجة</span></div>
        <div className="rk-tv-filters">
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث باسم القناة أو الدولة أو اللغة…" aria-label="البحث في القنوات" />
          <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="تصنيف القنوات">
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
        <div className="rk-tv-grid">
          {filtered.map((channel) => (
            <button key={channel.id} type="button" onClick={() => setSelectedId(channel.id)} aria-pressed={selectedId === channel.id} className={selectedId === channel.id ? "rk-tv-card active" : "rk-tv-card"}>
              <span className="rk-tv-card-icon" aria-hidden="true">▣</span>
              <span className="rk-tv-card-copy"><b>{channel.name}</b><small>{channel.country} · {channel.language}</small><em>{channel.category}</em></span>
              <span className="rk-tv-card-arrow">‹</span>
            </button>
          ))}
        </div>
        {!filtered.length && <p className="rk-tv-empty">لا توجد قناة تطابق البحث أو التصنيف.</p>}
      </section>
      <section className="rk-media-library" aria-label="الأفلام والمسلسلات الدينية والتاريخية">
        <div className="rk-tv-directory-head"><div><p className="eyebrow">ISLAMIC CINEMA & SERIES</p><h2>أفلام ومسلسلات هادفة</h2><p className="rk-media-intro">اختر العمل وسيبدأ تشغيله هنا مباشرة داخل رسالة خير.</p></div><span>{featuredMedia.length} أعمال</span></div>
        <div className="rk-media-player">
          <div className="rk-media-player-title"><b>{selectedMedia.title}</b><small>{selectedMedia.type} · {selectedMedia.source}</small></div>
          <div className="rk-media-video">
            <iframe key={selectedMedia.videoId} src={`https://www.youtube-nocookie.com/embed/${selectedMedia.videoId}?autoplay=1&rel=0`} title={selectedMedia.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
          </div>
          <p>{selectedMedia.description}</p>
        </div>
        <div className="rk-media-grid">
          {featuredMedia.map((item) => (
            <button type="button" className={selectedMedia.id === item.id ? "rk-media-card active" : "rk-media-card"} key={item.id} onClick={() => setSelectedMedia(item)} aria-pressed={selectedMedia.id === item.id}>
              <span className="rk-media-type">{item.type}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <small>{item.source}</small>
              <em>▶ تشغيل داخل المنصة</em>
            </button>
          ))}
        </div>
      </section>
      <p role="status" aria-live="polite" className="rk-tv-status">{loading ? "جارٍ تحميل دليل القنوات…" : notice}</p>
      <p className="rk-tv-disclaimer">القائمة مقتصرة على قنوات إسلامية سنية ومصادر رسمية أو موثقة. التشغيل يتم داخل المشغّل هنا دون فتح صفحات خارجية. قد يتوقف البث مؤقتًا من جهة القناة أو يُقيّد جغرافيًا؛ عندها اختر قناة أخرى.</p>
      <footer className="footer"><a href="/">رسالة خير</a><span>نورٌ يُهدى وأثرٌ يبقى</span></footer>
      <style jsx>{`
        .rk-tv-page{max-width:1240px}
        .rk-media-player{margin:14px 0 18px;padding:14px;border:1px solid #8f713d;border-radius:18px;background:linear-gradient(145deg,#211b11,#0b0b09)}
        .rk-media-player-title{display:flex;justify-content:space-between;gap:10px;align-items:center;color:#f0d99f;margin-bottom:12px}
        .rk-media-player-title small{color:#b99a5c}
        .rk-media-video{position:relative;width:100%;aspect-ratio:16/9;background:#000;border-radius:12px;overflow:hidden}
        .rk-media-video iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
        .rk-media-player>p{color:#b7ad9b;font-size:12px;margin:10px 2px 0}
        .rk-media-card{width:100%;text-align:right;cursor:pointer;color:inherit}
        .rk-media-card.active{border-color:#d7b96d;background:linear-gradient(140deg,#302514,#12110e)}
        .rk-media-card em{display:inline-block;margin-top:8px;color:#e7c77b;font-style:normal;font-size:12px}

        .rk-tv-heading{display:flex;align-items:center;gap:18px;margin:20px 0 28px}
        .rk-tv-heading h1{margin:4px 0;color:#f0d99f;font-size:clamp(27px,4vw,42px)}
        .rk-tv-heading .lead{margin:0;color:#b7ad9b}
        .rk-tv-brand-icon{width:76px;height:76px;flex:none;display:grid;place-items:center;border:1px solid #c7a15b;border-radius:22px;background:radial-gradient(circle at 30% 20%,#4a3820,#11100d 72%);box-shadow:0 0 35px #c39a4b22,inset 0 0 0 5px #d5b36a12}
        .rk-tv-brand-icon svg{width:48px;fill:none;stroke:#e7c77b;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
        .rk-tv-theater{padding:17px;border:1px solid #8f713d;border-radius:22px;background:linear-gradient(145deg,#211b11,#0b0b09 72%);box-shadow:0 22px 65px #0008,inset 0 1px #f0d99f24}
        .rk-tv-topline{display:flex;align-items:center;gap:9px;color:#e4ca8e;font-size:12px;margin:0 4px 13px}
        .rk-tv-live-dot{width:8px;height:8px;border-radius:50%;background:#d7b96d;box-shadow:0 0 10px #d7b96d}
        .rk-tv-channel-count{margin-inline-start:auto;color:#a99a79}
        .rk-tv-bezel{padding:10px;border:2px solid #4b463b;border-radius:17px;background:linear-gradient(145deg,#292929,#080808 50%,#24211b);box-shadow:0 12px 30px #000,inset 0 1px #ffffff22}
        .rk-tv-screen{position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;border-radius:8px;background:#020202;display:grid;place-items:center}
        .rk-tv-screen iframe,.rk-tv-screen video{position:absolute;inset:0;width:100%;height:100%;border:0;background:#000;object-fit:contain}
        .rk-tv-placeholder{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;text-align:center;background:radial-gradient(ellipse at center,#292216 0,#10100e 45%,#030303 100%);color:#f2e6ca}
        .rk-tv-play-mark{display:grid;place-items:center;width:58px;height:58px;margin-bottom:13px;padding-inline-start:4px;border:1px solid #d7b96d;border-radius:50%;color:#e8ca83;font-size:22px;box-shadow:0 0 30px #d7b96d2b}
        .rk-tv-overline{color:#b99a5c;font-size:9px;letter-spacing:.28em}
        .rk-tv-placeholder b{margin:8px 0;font-size:clamp(16px,2.5vw,25px)}
        .rk-tv-placeholder p{max-width:520px;margin:0;color:#b7ad9b;font-size:12px;line-height:1.8}
        .rk-tv-placeholder a,.rk-tv-actions a{display:inline-block;margin-top:13px;padding:9px 18px;border:1px solid #c9a45f;border-radius:30px;color:#f0d99f;text-decoration:none;font-size:12px}
        .rk-tv-stand{height:13px;display:flex;justify-content:center}
        .rk-tv-stand span{width:18%;height:100%;border-inline:14px solid transparent;border-bottom:9px solid #29251d;filter:drop-shadow(0 5px 3px #000)}
        .rk-tv-controls{display:flex;justify-content:space-between;align-items:center;gap:15px;padding:12px 5px 0}
        .rk-tv-now{display:grid;gap:4px;min-width:0}
        .rk-tv-now small{color:#b99a5c;font-size:10px}
        .rk-tv-now strong{color:#f0d99f;font-size:15px}
        .rk-tv-now span{color:#aaa18f;font-size:11px}
        .rk-tv-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
        .rk-tv-actions a{margin:0}
        .rk-tv-actions button{padding:10px 15px;border:1px solid #c9a45f;border-radius:30px;background:#c9a45f;color:#17120a;font-weight:800;cursor:pointer}
        .rk-tv-directory{margin-top:34px}
        .rk-tv-directory-head{display:flex;justify-content:space-between;align-items:end;gap:12px}
        .rk-tv-directory-head h2{margin:3px 0;color:#f0d99f}
        .rk-tv-directory-head>span{color:#b7ad9b;font-size:12px}
        .rk-tv-filters{display:grid;grid-template-columns:1fr 230px;gap:10px;margin:15px 0}
        .rk-tv-filters input,.rk-tv-filters select{width:100%;min-width:0;padding:13px;border:1px solid #65532e;border-radius:11px;background:#151515;color:#fff}
        .rk-tv-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(245px,1fr));gap:10px}
        .rk-tv-card{display:flex;align-items:center;gap:12px;min-width:0;padding:14px;border:1px solid #39332a;border-radius:13px;background:linear-gradient(145deg,#191711,#11110f);color:#fff;text-align:right;cursor:pointer;transition:border-color .2s,background .2s,transform .2s}
        .rk-tv-card:hover{transform:translateY(-2px);border-color:#b99a5c}
        .rk-tv-card.active{border-color:#d7b96d;background:linear-gradient(145deg,#302515,#17140f);box-shadow:inset 0 0 0 1px #d7b96d22}
        .rk-tv-card-icon{display:grid;place-items:center;width:39px;height:39px;flex:none;border:1px solid #8c7040;border-radius:11px;color:#e3c27d;background:#2a2114;font-size:20px}
        .rk-tv-card-copy{display:grid;gap:4px;min-width:0}
        .rk-tv-card-copy b{color:#ead39a;font-size:13px}
        .rk-tv-card-copy small,.rk-tv-card-copy em{color:#aaa18f;font-size:10px;font-style:normal}
        .rk-tv-card-arrow{margin-inline-start:auto;color:#d7b96d;font-size:23px}
        .rk-tv-empty,.rk-tv-status{color:#b7ad9b;font-size:12px}
        .rk-tv-disclaimer{margin-top:20px;color:#888;font-size:11px;line-height:1.9}
        .rk-media-library{margin-top:38px;padding-top:26px;border-top:1px solid #51432b}
        .rk-media-intro{margin:7px 0 0;color:#aaa18f;font-size:12px}
        .rk-media-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:13px;margin-top:16px}
        .rk-media-card{display:flex;flex-direction:column;align-items:flex-start;min-height:205px;padding:18px;border:1px solid #5b4829;border-radius:15px;background:linear-gradient(145deg,#211a10,#11110f);box-shadow:inset 0 1px #f0d99f12}
        .rk-media-type{padding:5px 10px;border:1px solid #8c7040;border-radius:20px;color:#e4c982;font-size:10px}
        .rk-media-card h3{margin:13px 0 5px;color:#f0d99f;font-size:18px}
        .rk-media-card p{margin:0;color:#b7ad9b;font-size:12px;line-height:1.8}
        .rk-media-card small{margin-top:9px;color:#8f846e;font-size:10px}
        .rk-media-card a{margin-top:auto;padding-top:14px;color:#e4c982;text-decoration:none;font-size:12px;font-weight:700}
        .rk-media-card a:hover{text-decoration:underline}

        .rk-tv-bezel:fullscreen{display:flex;align-items:center;justify-content:center;padding:0;border:0;border-radius:0;background:#000}
        .rk-tv-bezel:fullscreen .rk-tv-screen{width:100vw;height:100vh;aspect-ratio:auto;border-radius:0}
        @media(orientation:portrait){.rk-tv-screen{aspect-ratio:9/16;max-height:72vh}.rk-tv-bezel{max-width:520px;margin-inline:auto}.rk-tv-screen iframe{object-fit:contain}}
        @media(orientation:landscape){.rk-tv-screen{aspect-ratio:16/9;max-height:72vh}}
        @media(max-width:620px){.rk-tv-heading{align-items:flex-start;gap:12px}.rk-tv-brand-icon{width:57px;height:57px;border-radius:16px}.rk-tv-brand-icon svg{width:37px}.rk-tv-theater{padding:10px;border-radius:17px}.rk-tv-bezel{padding:6px;border-radius:12px}.rk-tv-screen{border-radius:6px}.rk-tv-controls{align-items:flex-start;flex-direction:column}.rk-tv-actions{width:100%}.rk-tv-actions button,.rk-tv-actions a{flex:1;text-align:center}.rk-tv-filters{grid-template-columns:1fr}.rk-tv-grid{grid-template-columns:1fr}}
        @media(prefers-reduced-motion:reduce){.rk-tv-card{transition:none}}
      `}</style>
    </main>
  );
}
