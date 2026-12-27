"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { TV_CHANNELS, loadTVChannels, type TVChannel } from "../tv-channels";

const categories = ["الكل", "القرآن الكريم", "السنة النبوية", "دعوة وعلوم شرعية", "تعليم الأطفال"];

export default function TVPage() {
  const [channels, setChannels] = useState<TVChannel[]>(TV_CHANNELS);
  const [selectedId, setSelectedId] = useState("saudi-quran");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("الكل");
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("اختر قناة من القائمة لتشغيل بثها داخل المنصة.");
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
      <p role="status" aria-live="polite" className="rk-tv-status">{loading ? "جارٍ تحميل دليل القنوات…" : notice}</p>
      <p className="rk-tv-disclaimer">القائمة مقتصرة على قنوات إسلامية سنية ومصادر رسمية أو موثقة. التشغيل يتم داخل المشغّل هنا دون فتح صفحات خارجية. قد يتوقف البث مؤقتًا من جهة القناة أو يُقيّد جغرافيًا؛ عندها اختر قناة أخرى.</p>
      <footer className="footer"><a href="/">رسالة خير</a><span>نورٌ يُهدى وأثرٌ يبقى</span></footer>
      <style jsx>{`
        .rk-tv-page{max-width:1240px}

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
