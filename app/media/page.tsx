"use client";

import { useEffect, useRef, useState } from "react";

declare global { interface Window { Hls?: any } }

type MediaItem = { title: string; url: string; type?: "hls" | "file" };
const demoItems: MediaItem[] = [];

export default function MediaPlayerPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<any>(null);
  const [items, setItems] = useState<MediaItem[]>(demoItems);
  const [active, setActive] = useState(-1);
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("مشغل رسالة خير");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function cleanup() {
    if (hlsRef.current) { hlsRef.current.destroy(); hlsRef.current = null; }
    const video = videoRef.current;
    if (video) { video.pause(); video.removeAttribute("src"); video.load(); }
  }

  async function play(source: string, label: string) {
    const video = videoRef.current;
    if (!video || !source.trim()) return;
    setBusy(true); setError(""); setTitle(label || "مقطع مرئي");
    cleanup();
    const isHls = /\.m3u8(?:$|\?)/i.test(source);
    try {
      if (isHls && video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = source;
      } else if (isHls) {
        let Hls = window.Hls;
        if (!Hls) {
          await new Promise<void>((resolve, reject) => {
            const script = document.createElement("script");
            script.src = "https://cdn.jsdelivr.net/npm/hls.js@1.6.15/dist/hls.min.js";
            script.onload = () => resolve();
            script.onerror = () => reject(new Error("تعذر تحميل محرك HLS."));
            document.head.appendChild(script);
          });
          Hls = window.Hls;
        }
        if (!Hls?.isSupported()) throw new Error("هذا المتصفح لا يدعم بث HLS.");
        const instance = new Hls({ enableWorker: true, capLevelToPlayerSize: true });
        hlsRef.current = instance;
        instance.loadSource(source);
        instance.attachMedia(video);
        instance.on(Hls.Events.ERROR, (_: unknown, data: { fatal?: boolean }) => {
          if (data.fatal) setError("تعذر تشغيل البث. تحقق من الرابط أو توفر المصدر.");
        });
        await new Promise<void>((resolve, reject) => {
          instance.once(Hls.Events.MANIFEST_PARSED, () => resolve());
          instance.once(Hls.Events.ERROR, (_: unknown, data: { fatal?: boolean }) => {
            if (data.fatal) reject(new Error("تعذر تحميل البث."));
          });
        });
      } else {
        video.src = source;
      }
      await video.play();
      setUrl(source);
      setBusy(false);
    } catch (e) {
      setBusy(false);
      setError(e instanceof Error ? e.message : "تعذر تشغيل المحتوى. قد يكون الرابط غير صالح أو يمنع المصدر التشغيل المضمن.");
    }
  }

  useEffect(() => () => cleanup(), []);

  function addByUrl() {
    const source = url.trim();
    if (!/^https:\/\//i.test(source)) { setError("أدخل رابط HTTPS مباشرًا لملف فيديو أو بث M3U8."); return; }
    const item = { title: title.trim() || "مقطع مرئي", url: source, type: /\.m3u8(?:$|\?)/i.test(source) ? "hls" as const : "file" as const };
    setItems(old => [...old, item]);
    setActive(items.length);
    void play(item.url, item.title);
  }

  function choose(index: number) {
    const item = items[index];
    setActive(index);
    void play(item.url, item.title);
  }

  function step(delta: number) {
    if (!items.length) return;
    const next = active < 0 ? 0 : (active + delta + items.length) % items.length;
    choose(next);
  }

  return <main dir="rtl" className="rk-media">
    <style jsx global>{`
      .rk-media{min-height:100vh;background:#080807;color:#f5eddd;padding:28px 16px 60px;font-family:system-ui,Tahoma,sans-serif}
      .rk-media *{box-sizing:border-box}.rk-media-shell{max-width:980px;margin:auto}
      .rk-media-head{text-align:center;margin:8px 0 24px}.rk-media-head small{color:#d4af62;letter-spacing:2px}
      .rk-media-head h1{font-family:Georgia,serif;color:#e8ca88;font-size:clamp(30px,5vw,46px);margin:8px 0}
      .rk-media-head p{color:#b9ae9a;font-size:14px}
      .rk-video-frame{border:1px solid #806638;border-radius:16px;overflow:hidden;background:#000;box-shadow:0 18px 55px #0009}
      .rk-video-frame video{display:block;width:100%;aspect-ratio:16/9;background:#000;object-fit:contain}
      .rk-now{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:13px 16px;border-top:1px solid #3d3321;color:#e8ca88}
      .rk-now span:last-child{color:#f28b82;font-size:12px}
      .rk-controls{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:16px 0}
      .rk-controls button,.rk-add button{background:linear-gradient(120deg,#e8ca88,#b88a3b);border:0;border-radius:24px;color:#17120a;padding:10px 20px;font-weight:700;cursor:pointer}
      .rk-controls button:disabled{opacity:.45;cursor:not-allowed}
      .rk-add,.rk-playlist{border:1px solid #493b24;background:#11100d;border-radius:14px;padding:18px;margin-top:16px}
      .rk-add h2,.rk-playlist h2{font-size:17px;color:#e8ca88;margin:0 0 14px}
      .rk-fields{display:grid;grid-template-columns:1fr 2fr auto;gap:9px}
      .rk-fields input{min-width:0;background:#080807;color:#f5eddd;border:1px solid #51442c;border-radius:8px;padding:11px;font:inherit}
      .rk-playlist ol{padding:0 22px 0 0;margin:0;display:grid;gap:8px}
      .rk-playlist li button{width:100%;text-align:right;background:#1a1812;border:1px solid #39301f;color:#eee2c9;border-radius:8px;padding:11px;cursor:pointer}
      .rk-playlist li button[aria-current=true]{border-color:#d4af62;color:#e8ca88}
      .rk-error{color:#ff9c91;font-size:13px;margin-top:10px}
      @media(max-width:650px){.rk-fields{grid-template-columns:1fr}.rk-now{align-items:flex-start;flex-direction:column}}
    `}</style>
    <div className="rk-media-shell">
      <header className="rk-media-head"><small>رسالة خير · المشغل الداخلي</small><h1>مشغل رسالة خير</h1><p>مشغل موحد للفيديوهات والبث المباشر داخل المنصة</p></header>
      <section className="rk-video-frame">
        <video ref={videoRef} controls playsInline preload="metadata" crossOrigin="anonymous" />
        <div className="rk-now"><strong>{title}</strong><span>{busy ? "جارٍ التحميل…" : error ? "تعذر التشغيل" : url ? "المحتوى محدد" : "جاهز للتشغيل"}</span></div>
      </section>
      <div className="rk-controls">
        <button type="button" onClick={() => step(-1)} disabled={!items.length}>السابق</button>
        <button type="button" onClick={() => { const v=videoRef.current; if(v?.paused) void v.play().catch(()=>setError("تعذر بدء التشغيل.")); else v?.pause(); }}>تشغيل / إيقاف</button>
        <button type="button" onClick={() => step(1)} disabled={!items.length}>التالي</button>
        <button type="button" onClick={() => { cleanup(); setUrl(""); setTitle("مشغل رسالة خير"); setError(""); }}>إيقاف</button>
      </div>
      {error && <p className="rk-error" role="alert">{error}</p>}
      <section className="rk-add">
        <h2>إضافة فيديو أو بث مباشر</h2>
        <div className="rk-fields">
          <input value={title} onChange={e=>setTitle(e.target.value)} aria-label="اسم المحتوى" placeholder="اسم الفيديو أو القناة" />
          <input value={url} onChange={e=>setUrl(e.target.value)} aria-label="رابط الفيديو" placeholder="رابط HTTPS مباشر / .m3u8 / .mp4" dir="ltr" />
          <button type="button" onClick={addByUrl}>إضافة وتشغيل</button>
        </div>
        <p style={{color:"#a99d87",fontSize:12,lineHeight:1.8}}>يجب أن يكون الرابط مباشرًا ويسمح المصدر بالتشغيل المضمن. لا تتضمن هذه الصفحة قوائم بث أو محتوى غير مرخص تلقائيًا.</p>
      </section>
      <section className="rk-playlist"><h2>قائمة التشغيل ({items.length})</h2>{items.length ? <ol>{items.map((item,index)=><li key={item.url+index}><button type="button" aria-current={active===index} onClick={()=>choose(index)}>{item.title} · {item.type==="hls"?"بث مباشر":"فيديو"}</button></li>)}</ol> : <p style={{color:"#a99d87",fontSize:13}}>لا توجد عناصر بعد. أضف رابط فيديو مباشرًا لتبدأ.</p>}</section>
    </div>
  </main>;
}
