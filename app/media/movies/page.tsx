"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

type MediaKind = "درس" | "محاضرة" | "خطبة" | "برنامج";
type MediaItem = { id: string; title: string; description?: string; kind: MediaKind; speaker?: string; duration?: string; fileUrl: string; downloadUrl: string; mediaType?: "audio" | "video"; size?: number };

const FILTERS = ["الكل", "دروس", "محاضرات", "خطب", "برامج"] as const;
const kindFor = (filter: string) => ({ دروس: "درس", محاضرات: "محاضرة", خطب: "خطبة", برامج: "برنامج" } as Record<string, string>)[filter];

export default function MoviesPage() {
  const player = useRef<HTMLMediaElement>(null);
  const [items, setItems] = useState<MediaItem[]>([]);
  const [selected, setSelected] = useState<MediaItem | null>(null);
  const [filter, setFilter] = useState("الكل");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let live = true;
    fetch("/api/media/library", { cache: "no-store" })
      .then(async response => {
        if (!response.ok) throw new Error("تعذر الاتصال بمكتبة رسالة خير");
        return response.json();
      })
      .then((data: { items?: MediaItem[]; message?: string }) => {
        if (!live) return;
        const valid = (data.items ?? []).filter(item => item && item.id && item.fileUrl?.startsWith("/api/media/") && item.downloadUrl?.startsWith("/api/media/"));
        setItems(valid);
        setSelected(valid[0] ?? null);
        setError(data.message ?? "");
      })
      .catch(() => live && setError("تعذر تحميل المكتبة. أعد المحاولة بعد قليل."))
      .finally(() => live && setLoading(false));
    return () => { live = false; };
  }, []);

  useEffect(() => {
    const mediaSession = typeof navigator !== "undefined" ? navigator.mediaSession : undefined;
    const media = player.current;
    if (!mediaSession || !selected || !media) return;
    if ("MediaMetadata" in window) {
      mediaSession.metadata = new MediaMetadata({
        title: selected.title,
        artist: selected.speaker || "رسالة خير",
        album: selected.kind,
      });
    }
    const actions: Array<[MediaSessionAction, MediaSessionActionHandler]> = [
      ["play", () => { void media.play(); }],
      ["pause", () => media.pause()],
      ["seekbackward", details => { media.currentTime = Math.max(0, media.currentTime - (details.seekOffset || 10)); }],
      ["seekforward", details => { media.currentTime = Math.min(media.duration || Infinity, media.currentTime + (details.seekOffset || 10)); }],
    ];
    for (const [action, handler] of actions) {
      try { mediaSession.setActionHandler(action, handler); } catch { /* action unsupported by this browser */ }
    }
    return () => {
      for (const [action] of actions) {
        try { mediaSession.setActionHandler(action, null); } catch { /* action unsupported by this browser */ }
      }
      mediaSession.metadata = null;
    };
  }, [selected]);

  const visible = useMemo(() => items.filter(item => {
    const matchesKind = filter === "الكل" || item.kind === kindFor(filter);
    return matchesKind && [item.title, item.description, item.speaker].join(" ").toLowerCase().includes(query.toLowerCase());
  }), [items, filter, query]);

  function selectItem(item: MediaItem) {
    if (player.current) { player.current.pause(); player.current.currentTime = 0; }
    setSelected(item);
    setError("");
  }

  return (
    <main dir="rtl" className="rk-media">
      <header className="head">
        <Link href="/" className="back">← رسالة خير</Link>
        <span className="eyebrow">RESALAT KHAIR · MEDIA LIBRARY</span>
        <h1>مكتبة رسالة خير</h1>
        <p>دروس ومحاضرات وخطب وبرامج دينية — تشغيل مباشر داخل المنصة وتنزيل للملفات المتاحة.</p>
      </header>

      <section className="player">
        <div className="player-head"><span className="mark">▶</span><div><b>مشغّل رسالة خير</b><small>تشغيل داخلي · بدون مشغلات خارجية</small></div><span className="status">{selected ? "جاهز للتشغيل" : "المكتبة"}</span></div>
        <div className="screen">
          {selected ? (selected.mediaType === "audio" ? <div className="audio-player"><span className="audio-icon">♫</span><b>مشغّل الصوت الداخلي</b><audio ref={node => { player.current = node; }} key={selected.id} src={selected.fileUrl} controls preload="metadata" onError={() => setError("تعذر تشغيل الملف الصوتي. تحقق من وجود الملف في التخزين.")} /></div> : <video ref={node => { player.current = node; }} key={selected.id} src={selected.fileUrl} controls playsInline preload="metadata" onError={() => setError("تعذر تشغيل الملف. تحقق من وجود الملف في تخزين رسالة خير.")}>المتصفح لا يدعم تشغيل الفيديو.</video>) :
            <div className="empty-screen"><span>▶</span><b>{loading ? "جارٍ فحص مكتبة الملفات…" : "لا توجد ملفات مرفوعة بعد"}</b><small>{loading ? "يتم التحقق من الملفات الموجودة في تخزين رسالة خير" : "ستظهر هنا الدروس والمحاضرات والخطب والبرامج فور رفع ملفاتها إلى مكتبة المنصة."}</small></div>}
        </div>
        <div className="now"><div><span className="eyebrow">المحتوى المحدد</span><h2>{selected?.title ?? "لم يتم اختيار مادة"}</h2><p>{selected ? [selected.kind, selected.speaker, selected.duration].filter(Boolean).join(" · ") : "مشغّل داخلي لملفات المنصة"}</p></div>
          {selected && <a className="download" href={selected.downloadUrl} download>↓ تنزيل الملف</a>}
        </div>
        {error && <p className="error" role="alert">{error}</p>}
        {selected?.description && <p className="description">{selected.description}</p>}
      </section>

      <section className="library">
        <div className="section-title"><div><span className="eyebrow">YOUR KNOWLEDGE LIBRARY</span><h2>المكتبة الدينية</h2></div><span className="count">{items.length} مادة</span></div>
        <input className="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="ابحث عن درس أو محاضرة أو خطبة…" aria-label="البحث في المكتبة" />
        <div className="filters">{FILTERS.map(name => <button key={name} type="button" onClick={() => setFilter(name)} className={filter === name ? "active" : ""}>{name}</button>)}</div>
        {loading ? <p className="empty-list">جارٍ تحميل المكتبة…</p> : visible.length ? <div className="grid">{visible.map(item => <article key={item.id} className={selected?.id === item.id ? "item chosen" : "item"}><button type="button" className="item-main" onClick={() => selectItem(item)}><span className="poster">▶</span><span className="item-copy"><b>{item.title}</b><small>{item.kind}{item.speaker ? " · " + item.speaker : ""}</small></span></button><a className="download-small" href={item.downloadUrl} download aria-label={"تنزيل " + item.title}>↓</a></article>)}</div> : <p className="empty-list">{error || "المكتبة فارغة حاليًا؛ لا توجد ملفات فعلية في التخزين لعرضها أو تنزيلها."}</p>}
      </section>
      <footer><Link href="/">الصفحة الرئيسية</Link><span>رسالة خير · علم نافع ومحتوى هادف</span></footer>
      <style jsx>{`
        .rk-media{min-height:100vh;max-width:1160px;margin:auto;padding:22px 24px 48px;background:#090908;color:#f3ead6}.head{padding:12px 2px 27px}.back{display:inline-block;color:#d7b96d;margin-bottom:23px;font-size:13px}.eyebrow{display:block;color:#c9a45d;font-size:10px;letter-spacing:1.2px}.head h1{color:#e8c879;font-size:clamp(30px,5vw,45px);margin:7px 0}.head p{color:#b8ad9a;margin:0;font-size:14px}.player{border:1px solid #72582e;border-radius:18px;overflow:hidden;background:linear-gradient(145deg,#17130d,#0e0d0a);box-shadow:0 18px 60px #0008}.player-head{display:flex;align-items:center;gap:12px;padding:14px 17px;border-bottom:1px solid #4a3920}.mark{display:grid;place-items:center;width:38px;height:38px;border:1px solid #b9914b;border-radius:50%;color:#f0d38c}.player-head b{display:block;color:#f0d38c;font-size:14px}.player-head small{display:block;color:#93856b;font-size:10px;margin-top:3px}.status{margin-inline-start:auto;color:#d7bd83;font-size:11px}.screen{background:#000;aspect-ratio:16/9;max-height:68vh;display:grid;place-items:center}.screen video{width:100%;height:100%;max-height:68vh;object-fit:contain;background:#000}.audio-player{width:100%;min-height:220px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:18px;background:radial-gradient(ellipse at center,#292012,#080807 70%);color:#e8c879}.audio-icon{display:grid;place-items:center;width:76px;height:76px;border:1px solid #b9914b;border-radius:50%;font-size:34px}.audio-player audio{width:min(88%,560px)}.empty-screen{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:10px;text-align:center;padding:25px}.empty-screen>span{display:grid;place-items:center;width:58px;height:58px;border:1px solid #b9914b;border-radius:50%;color:#e6c579;font-size:20px}.empty-screen b{color:#e8d5a9;font-size:14px}.empty-screen small{color:#968a75;font-size:11px;line-height:1.8}.now{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:17px 20px}.now h2{color:#f2d797;font-size:20px;margin:4px 0}.now p{color:#a99c83;font-size:11px;margin:0}.download,.download-small{display:inline-flex;align-items:center;justify-content:center;border:1px solid #b9914b;border-radius:9px;color:#f3d58e;text-decoration:none;padding:9px 13px;font-size:12px;white-space:nowrap}.error{margin:5px 20px 15px;padding:10px;border:1px solid #8a4c3f;border-radius:9px;color:#ffd0c2;font-size:12px}.description{padding:0 20px 15px;margin:0;color:#b5aa96;font-size:12px;line-height:1.8}.library{margin-top:32px}.section-title{display:flex;align-items:end;justify-content:space-between;margin-bottom:14px}.section-title h2{color:#e7c77b;font-size:23px;margin:4px 0}.count{color:#a99c83;font-size:11px}.search{width:100%;background:#13110d;border:1px solid #594729;border-radius:10px;color:#f4ead4;padding:12px;font:inherit;font-size:13px}.filters{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 16px}.filters button{border:1px solid #5a482a;border-radius:30px;padding:8px 16px;color:#d9c79d;background:#17140f;cursor:pointer;font:inherit;font-size:12px}.filters button.active{border-color:#d7b96d;background:#342817;color:#fff0c5}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(245px,1fr));gap:11px}.item{display:flex;align-items:center;gap:8px;padding:9px;border:1px solid #493b25;border-radius:13px;background:#15120e}.item.chosen{border-color:#d7b96d;background:#251e12}.item-main{display:flex;align-items:center;gap:12px;flex:1;min-width:0;text-align:right;border:0;background:none;color:inherit;cursor:pointer;font:inherit}.poster{display:grid;place-items:center;flex:none;width:60px;height:62px;border:1px solid #98753c;border-radius:9px;background:linear-gradient(145deg,#322714,#090908);color:#f3d58e}.item-copy{display:grid;gap:6px;min-width:0}.item-copy b{font-size:12px;color:#f0d99f;line-height:1.6}.item-copy small{font-size:10px;color:#c8a45e}.download-small{padding:8px 10px}.empty-list{padding:22px;border:1px dashed #67512e;border-radius:12px;color:#b8ad9a;text-align:center;font-size:12px;line-height:1.9}footer{display:flex;justify-content:space-between;gap:15px;flex-wrap:wrap;margin:32px 0 0;padding-top:18px;border-top:1px solid #352b1c;color:#93856b;font-size:11px}footer a{color:#d7b96d}@media(max-width:600px){.rk-media{padding:16px 13px 35px}.screen{aspect-ratio:16/10}.now{padding:14px 12px}.now h2{font-size:17px}.grid{grid-template-columns:1fr}.section-title{align-items:flex-start;flex-direction:column;gap:3px}}
      `}</style>
    </main>
  );
}
