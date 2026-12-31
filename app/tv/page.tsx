"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { TV_CHANNELS, loadTVChannels, type TVChannel } from "../tv-channels";

const categories = ["الكل", "القرآن الكريم", "السنة النبوية والحديث", "الدعوة والدروس الشرعية", "قنوات الأطفال", "قنوات إسلامية عالمية"];
const islamicChannels = TV_CHANNELS.filter((channel) => categories.slice(1).includes(channel.category));

export default function TVPage() {
  const [channels, setChannels] = useState<TVChannel[]>(islamicChannels);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [selectedId, setSelectedId] = useState("saudi-quran");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("الكل");
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("اختر قناة من القائمة لتشغيل بثها داخل المنصة.");
  const screenRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const selected = channels.find((channel) => channel.id === selectedId) ?? channels[0];
  const selectedIndex = Math.max(0, channels.findIndex((channel) => channel.id === selected?.id));
  const switchChannel = (direction: -1 | 1) => {
    if (!channels.length) return;
    const nextIndex = (selectedIndex + direction + channels.length) % channels.length;
    setSelectedId(channels[nextIndex].id);
  };
  const filtered = useMemo(() => channels.filter((channel) => {
    const matchesQuery = [channel.name, channel.country, channel.language, channel.category, channel.provider].join(" ").toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "الكل" || channel.category.includes(category) || (category === "وثائقيات عالمية" && /وثائقي|documentary/i.test(channel.category));
    return matchesQuery && matchesCategory;
  }), [channels, query, category]);

  useEffect(() => {
    let active = true;
    loadTVChannels().then((items) => {
      if (!active) return;
      const available = items.filter((item) => categories.slice(1).includes(item.category));
      setChannels(available);
      setSelectedId((current) => available.some((item) => item.id === current) ? current : available[0]?.id ?? "");
      setNotice("تم تحميل دليل القنوات؛ يعتمد التشغيل على استمرار توفر مصدر البث.");
    }).catch(() => {
      if (active) setNotice("تظهر القنوات الرسمية المحفوظة للتشغيل داخل المنصة.");
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const sources = selected?.streamUrls?.length ? selected.streamUrls : selected?.embedUrl ? [selected.embedUrl] : [];
    if (!video || !sources.length) return;
    let hls: any = null;
    let cancelled = false;
    let sourceIndex = 0;
    let script: HTMLScriptElement | null = null;
    setNotice("جارٍ الاتصال بالبث المباشر…");
    video.pause();
    setIsPlaying(false);
    video.volume = volume;

    const tryNextSource = () => {
      if (cancelled) return;
      if (hls) { hls.destroy(); hls = null; }
      if (sourceIndex >= sources.length) {
        setNotice("لم يستجب أي رابط بث لهذه القناة حاليًا. جرّب قناة أخرى؛ بعض الناشرين يغيّرون روابط البث أو يقيّدونها جغرافيًا.");
        return;
      }
      const url = sources[sourceIndex++];
      video.pause();
      video.removeAttribute("src");
      video.load();
      const HlsConstructor = (window as any).Hls;
      if (HlsConstructor && HlsConstructor.isSupported()) {
        hls = new HlsConstructor({ enableWorker: true, lowLatencyMode: false, maxBufferLength: 30, backBufferLength: 30, manifestLoadingMaxRetry: 2, levelLoadingMaxRetry: 2, fragLoadingMaxRetry: 3 });
        hls.loadSource(url);
        hls.attachMedia(video);
        hls.on(HlsConstructor.Events.MANIFEST_PARSED, () => {
          if (!cancelled) setNotice("تم الاتصال بمصدر البث. اضغط تشغيل للمشاهدة.");
        });
        hls.on(HlsConstructor.Events.ERROR, (_event: unknown, data: any) => {
          if (data?.fatal && !cancelled) tryNextSource();
        });
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        const onReady = () => { if (!cancelled) setNotice("البث جاهز. اضغط تشغيل للمشاهدة."); };
        const onError = () => { video.removeEventListener("loadedmetadata", onReady); tryNextSource(); };
        video.addEventListener("loadedmetadata", onReady, { once: true });
        video.addEventListener("error", onError, { once: true });
        video.src = url;
      } else {
        setNotice("هذا المتصفح لا يدعم تشغيل بث HLS.");
      }
    };

    const begin = () => { if (!cancelled) tryNextSource(); };
    if ((window as any).Hls) begin();
    else {
      script = document.querySelector<HTMLScriptElement>('script[data-rk-hls="true"]');
      if (!script) {
        script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/npm/hls.js@1.6.15/dist/hls.min.js";
        script.async = true;
        script.dataset.rkHls = "true";
        document.head.appendChild(script);
      }
      script.addEventListener("load", begin, { once: true });
      script.addEventListener("error", () => {
        if (!cancelled) setNotice("تعذر تحميل مشغل البث HLS. تحقق من اتصال الإنترنت.");
      }, { once: true });
    }
    return () => {
      cancelled = true;
      if (hls) hls.destroy();
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [selected?.id]);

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
      <nav className="rk-tv-page-nav"><a className="back-link" href="/">← الرئيسية</a><a className="rk-tv-media-link" href="/media">🎬 مركز الميديا</a></nav>
      <header className="rk-tv-heading">
        <div className="rk-tv-brand-icon" aria-hidden="true">
          <svg viewBox="0 0 64 64"><path d="M20 8 32 19 44 8M32 19v7M10 26h44v29H10z" /><path d="M16 32h32v17H16z" /><path d="m25 37 13 4-13 4z" /></svg>
        </div>
        <div><p className="eyebrow">RESALAT KHAIR · TELEVISION</p><h1>تلفزيون رسالة خير</h1><p className="lead">مكتبة بث إسلامية سنية تضم قنوات القرآن والسنة والدعوة وقنوات إسلامية عالمية بلغات متعددة.</p><a className="rk-tv-download" href="/playlists/islamic-tv.m3u" download="resalat-khair-islamic-tv.m3u">↓ تحميل قائمة IPTV بصيغة M3U</a></div>
      </header>

      <section className="rk-tv-theater" aria-label="مشغل التلفزيون">
        <div className="rk-tv-topline"><span className="rk-tv-live-dot" /> <span>شاشة العرض</span><span className="rk-tv-channel-count">{channels.length} قناة</span></div>
        <div className="rk-tv-bezel" ref={screenRef}>
          <div className="rk-tv-screen">
            {selected?.embedUrl ? (
              <video ref={videoRef} key={selected.id} controls={false} playsInline preload="none" aria-label={selected.name} onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} />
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
        <div className="rk-tv-now rk-tv-now-under-video">
          <small>يُعرض الآن</small>
          <strong>{selected?.name ?? "لا توجد قناة محددة"}</strong>
          <span>{selected?.country} · {selected?.language}</span>
        </div>
        <div className="rk-tv-stand"><span /></div>
        <div className="rk-tv-controls">
          <div className="rk-tv-actions rk-tv-switch-actions">
            <button type="button" className="rk-tv-switch-btn" onClick={() => switchChannel(-1)} disabled={channels.length < 2} aria-label="القناة السابقة">‹ السابقة</button>
            <button type="button" className="rk-tv-play-btn" onClick={() => { const video = videoRef.current; if (!video) return; if (video.paused) void video.play().catch(() => setNotice("اضغط تشغيل مرة أخرى لبدء البث.")); else video.pause(); }}>{isPlaying ? "Ⅱ إيقاف مؤقت" : "▶ تشغيل البث"}</button>
            <button type="button" className="rk-tv-switch-btn" onClick={() => switchChannel(1)} disabled={channels.length < 2} aria-label="القناة التالية">التالية ›</button>
            <label className="rk-tv-volume">الصوت <input aria-label="مستوى الصوت" type="range" min="0" max="1" step="0.05" value={volume} onChange={(event) => { const next = Number(event.target.value); setVolume(next); if (videoRef.current) videoRef.current.volume = next; }} /></label>
            <button type="button" onClick={openFullscreen}>⛶ ملء الشاشة</button>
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
        {categories.filter((group) => group !== "الكل").map((group) => {
          const groupChannels = filtered.filter((channel) => channel.category === group);
          if (!groupChannels.length) return null;
          return (
            <section className="rk-tv-category-group" key={group} aria-label={group}>
              <div className="rk-tv-category-title"><h3>{group}</h3><span>{groupChannels.length} قناة</span></div>
              <div className="rk-tv-grid">
                {groupChannels.map((channel) => (
                  <button key={channel.id} type="button" onClick={() => setSelectedId(channel.id)} aria-pressed={selectedId === channel.id} className={selectedId === channel.id ? "rk-tv-card active" : "rk-tv-card"}>
                    <span className="rk-tv-card-icon" aria-hidden="true">▣</span>
                    <span className="rk-tv-card-copy"><b>{channel.name}</b><small>{channel.country} · {channel.language}</small><em>{channel.provider}</em></span>
                    <span className="rk-tv-card-arrow">‹</span>
                  </button>
                ))}
              </div>
            </section>
          );
        })}
        {!filtered.length && <p className="rk-tv-empty">لا توجد قناة تطابق البحث أو التصنيف.</p>}
      </section>
      <p role="status" aria-live="polite" className="rk-tv-status">{loading ? "جارٍ تحميل دليل القنوات…" : notice}</p>
      <p className="rk-tv-disclaimer">يعرض هذا القسم القنوات الإسلامية والقرآنية فقط، ويشغّل بث HLS داخل مشغّل رسالة خير. توفر البث يعتمد على الناشر والمنطقة، وقد تتوقف بعض الروابط أو تُقيّد جغرافيًا.</p>
      <footer className="footer"><a href="/">رسالة خير</a><span>نورٌ يُهدى وأثرٌ يبقى</span></footer>
      <style jsx>{`
        .rk-tv-page{max-width:1240px}\n        .rk-tv-page-nav{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}\n        .rk-tv-media-link{display:inline-flex;align-items:center;justify-content:center;padding:10px 16px;border:1px solid #c9a45e;border-radius:12px;background:linear-gradient(135deg,#e6c77e,#b98d43);color:#17130b;text-decoration:none;font-size:13px;font-weight:850;box-shadow:0 5px 18px #0005}\n        .rk-tv-media-link:focus-visible{outline:2px solid #f0d99f;outline-offset:3px}\n        .rk-tv-download{display:inline-flex;margin-top:12px;padding:9px 14px;border:1px solid #9d7b42;border-radius:9px;background:#211a0f;color:#e6c77f;text-decoration:none;font-size:12px;font-weight:800}
        .rk-tv-now-under-video{display:flex;flex-direction:column;align-items:center;gap:3px;margin:12px auto 14px;padding:10px 16px;text-align:center}
        .rk-tv-now-under-video small{color:#d2ad67;font-size:11px}
        .rk-tv-now-under-video strong{color:#f0d99f;font-size:clamp(16px,3vw,21px);font-weight:800;line-height:1.6}
        .rk-tv-now-under-video span{color:#b7ad9b;font-size:11px}
        .rk-tv-page .rk-tv-switch-actions button{border-color:#d2ad67;background:linear-gradient(135deg,#e4c47e,#b88b3d);color:#17130b;box-shadow:0 4px 14px rgba(210,173,103,.16)}
        .rk-tv-page .rk-tv-switch-actions button:hover:not(:disabled){background:linear-gradient(135deg,#f0d99f,#c69b4f);border-color:#f0d99f;color:#17130b}
        .rk-tv-page .rk-tv-switch-actions button:disabled{opacity:.45}
        .rk-tv-page .rk-tv-play-btn{background:linear-gradient(135deg,#f0d99f,#bd9147)!important;color:#17130b!important;border-color:#f0d99f!important;font-weight:800}
        .rk-tv-volume{display:flex;align-items:center;gap:8px;color:#e4cb91;font-size:12px;padding:0 8px}
        .rk-tv-volume input{width:90px;accent-color:#d2ad67;cursor:pointer}
        .rk-tv-bezel:fullscreen{display:flex;align-items:center;justify-content:center;padding:0;border:0;border-radius:0;background:#000}
        .rk-tv-bezel:fullscreen .rk-tv-screen{width:100vw;height:100vh;aspect-ratio:auto;border-radius:0}
        .rk-tv-page,.rk-tv-theater,.rk-tv-bezel{box-sizing:border-box;min-width:0;max-width:100%}
        .rk-tv-bezel{width:100%;margin:0 auto;overflow:hidden;padding:6px;border-radius:14px}
        .rk-tv-screen{position:relative;display:block;width:100%;height:0!important;padding:0 0 56.25%!important;aspect-ratio:auto!important;max-height:none!important;overflow:hidden;border-radius:8px;background:#000}
        .rk-tv-screen video,.rk-tv-screen iframe{position:absolute!important;inset:0!important;display:block!important;width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;margin:0!important;border:0!important;object-fit:contain!important;background:#000}
        .rk-tv-bezel:fullscreen{width:100vw;height:100dvh;padding:0;border:0;border-radius:0;background:#000}
        .rk-tv-bezel:fullscreen .rk-tv-screen{width:100%;height:100%!important;padding:0!important;border-radius:0}
        @media(max-width:620px){.rk-tv-page{width:100%;max-width:100%;padding-inline:12px}.rk-tv-theater{width:100%;padding:10px;border-radius:17px}.rk-tv-bezel{width:100%;max-width:100%;padding:4px}.rk-tv-screen{width:100%;padding-bottom:56.25%!important}.rk-tv-screen video,.rk-tv-screen iframe{object-fit:contain!important}.rk-tv-heading{align-items:flex-start;gap:12px}.rk-tv-brand-icon{width:57px;height:57px;border-radius:16px}.rk-tv-brand-icon svg{width:37px}.rk-tv-controls{align-items:flex-start;flex-direction:column}.rk-tv-actions{width:100%}.rk-tv-actions button,.rk-tv-actions a{flex:1;text-align:center}.rk-tv-filters{grid-template-columns:1fr}.rk-tv-grid{grid-template-columns:1fr}}
        @media(orientation:landscape) and (max-height:520px){.rk-tv-bezel:fullscreen .rk-tv-screen{padding:0!important}}

        @media(prefers-reduced-motion:reduce){.rk-tv-card{transition:none}}
      `}</style>
    </main>
  );
}
