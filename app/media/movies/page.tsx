"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

type MediaSource = { label: string; url: string; kind: "file" | "hls" };
type MediaItem = {
  id: string;
  title: string;
  category: "فيلم" | "مسلسل" | "وثائقي";
  description: string;
  sources: MediaSource[];
};

const items: MediaItem[] = [
  { id: "cave", title: "أصحاب الكهف", category: "فيلم", description: "عمل تاريخي ديني يتناول قصة الفتية الذين آمنوا بربهم. النسخة المرئية المرخصة لم تُربط بعد.", sources: [] },
  { id: "mary", title: "مريم المقدسة", category: "فيلم", description: "عمل عن سيرة السيدة مريم عليها السلام. النسخة المرئية المرخصة لم تُربط بعد.", sources: [] },
  { id: "egypt", title: "فتح مصر", category: "وثائقي", description: "وثائقي تاريخي عن الفتح الإسلامي لمصر. النسخة المرئية المرخصة لم تُربط بعد.", sources: [] },
  { id: "yusuf", title: "يوسف الصديق", category: "مسلسل", description: "مسلسل تاريخي عن قصة النبي يوسف عليه السلام. الحلقات المرئية لم تُربط بعد.", sources: [] },
  { id: "qamar", title: "قمر بني هاشم", category: "مسلسل", description: "عمل درامي عن السيرة النبوية. الحلقات المرئية المرخصة لم تُربط بعد.", sources: [] },
];

const filters = ["الكل", "أفلام", "مسلسلات", "وثائقيات"];

const officialLibraries = [
  { title: "عمر بن الخطاب رضي الله عنه", type: "مسلسلات", description: "مسلسل تاريخي عن سيرة الفاروق رضي الله عنه؛ متاح ضمن مكتبة إسلام تشانل حسب المنطقة.", url: "https://watch.islamchannel.tv/page/home", badge: "مسلسل إسلامي" },
  { title: "The Chronicles of Ibrahim", type: "مسلسلات", description: "سلسلة رسوم متحركة عن قصة نبي الله إبراهيم عليه السلام، ضمن مكتبة Film & Drama.", url: "https://watch.islamchannel.tv/series/playlist/76", badge: "14 حلقة ظاهرة" },
  { title: "Commanders of the Faithful", type: "مسلسلات", description: "سلسلة تاريخية عن قادة من تاريخ المسلمين، ضمن مكتبة إسلام تشانل.", url: "https://watch.islamchannel.tv/series/playlist/76", badge: "26 حلقة ظاهرة" },
  { title: "The Great Judges", type: "مسلسلات", description: "سلسلة عن قضاة تركوا أثرًا في التاريخ الإسلامي.", url: "https://watch.islamchannel.tv/series/playlist/76", badge: "22 حلقة ظاهرة" },
  { title: "الإمام أحمد بن حنبل", type: "مسلسلات", description: "دراما تاريخية عن حياة الإمام أحمد بن حنبل؛ ضمن مكتبة Alchemiya.", url: "https://watch.alchemiya.com/drama-series", badge: "دراما تاريخية" },
  { title: "جيل صلاح الدين – The Salahuddin Generation", type: "مسلسلات", description: "سلسلة عن شخصيات وأحداث من التاريخ الإسلامي، ضمن مكتبة يقين.", url: "https://yaqeeninstitute.org/watch", badge: "مشاهدة مجانية" },
  { title: "مكتبة الأفلام التاريخية الإسلامية", type: "أفلام", description: "أفلام تاريخية عن الحضارة الإسلامية وشخصيات من العالم الإسلامي؛ راجع تفاصيل كل عمل قبل المشاهدة.", url: "https://www.theislamicseries.com/", badge: "أفلام تاريخية" },
  { title: "The Sultan and the Saint", type: "وثائقيات", description: "فيلم وثائقي تاريخي عن السلطان الكامل والقديس فرنسيس، من Unity Productions Foundation.", url: "https://upf.tv/", badge: "وثائقي تاريخي" },
  { title: "مكتبة إسلام تشانل – أفلام ودراما", type: "أفلام ومسلسلات", description: "مكتبة مختارة من الأفلام والمسلسلات والوثائقيات الإسلامية من أنحاء العالم.", url: "https://watch.islamchannel.tv/series/playlist/76", badge: "مكتبة متخصصة" },
  { title: "مكتبة Alchemiya", type: "أفلام ومسلسلات", description: "منصة متخصصة في الأفلام والدراما والوثائقيات عن العالم الإسلامي.", url: "https://watch.alchemiya.com/drama-series", badge: "منصة متخصصة" },
  { title: "مكتبة يقين المرئية", type: "وثائقيات", description: "أكثر من ألفي مادة مرئية تعليمية وسلاسل متعددة عن القرآن والسيرة والتاريخ الإسلامي.", url: "https://yaqeeninstitute.org/watch", badge: "مجانية" },
];

const libraryFilters = ["الكل", "أفلام", "مسلسلات", "وثائقيات", "أفلام ومسلسلات"];


export default function MoviesPage() {
  const [selected, setSelected] = useState<MediaItem>(items[0]);
  const [filter, setFilter] = useState("الكل");
  const [libraryFilter, setLibraryFilter] = useState("الكل");
  const [sourceIndex, setSourceIndex] = useState(0);
  const [sourcesById, setSourcesById] = useState<Record<string, MediaSource[]>>({});
  const [playerMessage, setPlayerMessage] = useState("يجري فحص مصادر الفيديو المتاحة...");
  const videoRef = useRef<HTMLVideoElement>(null);

  const visible = useMemo(() => items.filter((item) => {
    if (filter === "أفلام") return item.category === "فيلم";
    if (filter === "مسلسلات") return item.category === "مسلسل";
    if (filter === "وثائقيات") return item.category === "وثائقي";
    return true;
  }), [filter]);

  const selectItem = (item: MediaItem) => {
    setSelected(item);
    setSourceIndex(0);
    setPlayerMessage("يجري فحص مصادر الفيديو المتاحة...");
    void loadSources(item);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.removeAttribute("src");
      videoRef.current.load();
    }
  };

  const currentSources = sourcesById[selected.id] ?? [];
  const currentSource = currentSources[sourceIndex];

  const loadSources = async (item: MediaItem) => {
    setPlayerMessage("يجري فحص السيرفر الأساسي والاحتياطية...");
    try {
      const response = await fetch(`/api/media/${item.id}/sources`, { cache: "no-store" });
      const result = await response.json();
      const sources: MediaSource[] = Array.isArray(result.sources) ? result.sources : [];
      setSourcesById((previous) => ({ ...previous, [item.id]: sources }));
      setSourceIndex(0);
      setPlayerMessage(sources.length ? "تم العثور على مصدر فيديو متاح." : "لا يوجد ملف فيديو مرفوع ومتاح لهذا العمل حتى الآن.");
    } catch {
      setPlayerMessage("تعذّر الوصول إلى خدمة فحص مصادر الفيديو.");
    }
  };

  useEffect(() => { void loadSources(items[0]); }, []);

  const handleSourceError = () => {
    if (sourceIndex + 1 < currentSources.length) {
      setSourceIndex((index) => index + 1);
      setPlayerMessage("تعذّر تشغيل المصدر الحالي؛ جارٍ تجربة السيرفر الاحتياطي...");
    } else {
      setPlayerMessage("تعذّر تشغيل جميع المصادر المرتبطة بهذا العمل.");
    }
  };

  return (
    <main dir="rtl" className="cinema">
      <Link href="/media" className="back">← العودة إلى مركز الميديا</Link>

      <header className="hero">
        <span className="eyebrow">RESALAT KHAIR · PRIVATE CINEMA</span>
        <h1>سينما رسالة خير</h1>
        <p>سينما للأفلام والمسلسلات التاريخية والإسلامية والوثائقيات الهادفة، مع مشغّل داخلي للأعمال المضافة ومكتبات مشاهدة متخصصة.</p>
        <div className="hero-meta"><span>مشغّل داخلي</span><span>دعم مصادر احتياطية</span><span>مصادر مشاهدة متخصصة</span></div>
      </header>

      <section className="watch" aria-label="مشغل رسالة خير">
        <div className="watch-head">
          <div><small>شاشة المشاهدة</small><h2>{selected.title}</h2></div>
          <span className={currentSource ? "status ready" : "status pending"}>{currentSource ? "مصدر مرتبط" : "بانتظار النسخة المرئية"}</span>
        </div>
        <div className="screen">
          {currentSource ? (
            <video
              ref={videoRef}
              key={selected.id + "-" + sourceIndex}
              controls
              playsInline
              preload="metadata"
              onCanPlay={() => setPlayerMessage("المصدر جاهز للتشغيل.")}
              onError={handleSourceError}
            >
              <source src={currentSource.url} type={currentSource.kind === "hls" ? "application/vnd.apple.mpegurl" : "video/mp4"} />
              متصفحك لا يدعم تشغيل هذا الملف.
            </video>
          ) : (
            <div className="empty-player">
              <span className="play-mark">▶</span>
              <b>مشغّل رسالة خير</b>
              <p>{playerMessage}</p>
              <small>لن نعرض فيديو وهميًا أو رابطًا خارجيًا على أنه تشغيل داخلي.</small>
            </div>
          )}
          <div className="watermark">رسالة خير <span>✦</span></div>
        </div>
        <p className="description">{selected.description}</p>
        {currentSources.length > 1 && <div className="source-note">المصدر {sourceIndex + 1} من {currentSources.length} · يتم الانتقال للمصدر التالي عند تعذّر التشغيل.</div>}
      </section>

      <div className="library-title"><div><span className="eyebrow">LIBRARY</span><h2>مكتبة المشاهدة</h2></div><span className="count">{items.length} أعمال مفهرسة · حالة الفيديو تُفحص تلقائيًا</span></div>
      <nav className="filters" aria-label="تصنيف المكتبة">
        {filters.map((name) => <button key={name} type="button" className={filter === name ? "active" : ""} onClick={() => setFilter(name)}>{name}</button>)}
      </nav>

      <section className="catalog">
        {visible.map((item) => (
          <button key={item.id} type="button" onClick={() => selectItem(item)} className={selected.id === item.id ? "work active" : "work"}>
            <span className="poster"><span>▶</span></span>
            <span className="work-copy"><b>{item.title}</b><small>{item.category}</small><em>{(sourcesById[item.id]?.length ?? 0) ? "مصدر فيديو متاح" : "بانتظار رفع النسخة المرخّصة"}</em></span>
            <span className="work-arrow">←</span>
          </button>
        ))}
      </section>

      <section className="official-section" aria-label="مكتبات المشاهدة">
        <div className="library-title"><div><span className="eyebrow">WATCH LIBRARIES</span><h2>مكتبة الأفلام والمسلسلات الإسلامية</h2></div><span className="count">{officialLibraries.length} مصادر</span></div>
        <p className="official-intro">اختر القسم المناسب. تضم هذه القائمة أعمالًا تاريخية وإسلامية ومكتبات متخصصة. بعض المنصات تتطلب اشتراكًا أو قد تختلف إتاحتها حسب الدولة.</p>
        <nav className="filters" aria-label="تصنيف مكتبات المشاهدة">
          {libraryFilters.map((name) => <button key={name} type="button" className={libraryFilter === name ? "active" : ""} onClick={() => setLibraryFilter(name)}>{name}</button>)}
        </nav>
        <div className="official-grid">
          {officialLibraries.filter((item) => libraryFilter === "الكل" || item.type === libraryFilter || (libraryFilter === "أفلام ومسلسلات" && item.type === "أفلام ومسلسلات")).map((item) => (
            <a className="official-card" href={item.url} target="_blank" rel="noopener noreferrer" key={item.title}>
              <span className="official-badge">{item.badge}</span>
              <b>{item.title}</b>
              <small>{item.type}</small>
              <p>{item.description}</p>
              <strong>فتح المكتبة ↗</strong>
            </a>
          ))}
        </div>
      </section>

      <section className="roadmap">
        <h2>أقسام المكتبة</h2>
        <div className="categories">
          {["الأفلام الإسلامية والتاريخية", "المسلسلات", "الوثائقيات", "السيرة النبوية والصحابة", "قصص الأنبياء", "البرامج والدروس المرئية"].map((name) => <span key={name}>{name}</span>)}
        </div>
        <p>هذه أقسام الفهرسة المستهدفة. لن نضع أرقامًا أو عناوين على أنها متاحة قبل إضافة نسخة مرخّصة وفحص تشغيلها.</p>
      </section>

      <footer><Link href="/tv">تلفزيون رسالة خير</Link><Link href="/radio">راديو رسالة خير</Link><Link href="/">الرئيسية</Link></footer>

      <style jsx>{`
        .cinema{max-width:1120px;margin:auto;padding:24px;color:#f4ead4;min-height:100vh;background:#090908}
        .back,footer a{color:#d7b96d;text-decoration:none}
        .hero{padding:42px 6px 26px}.eyebrow{color:#c8a45e;letter-spacing:.15em;font-size:10px}
        h1{font-size:clamp(32px,6vw,48px);color:#e7c77b;margin:10px 0}
        .hero p,.description,.roadmap p{color:#b8ad9a;line-height:1.9}
        .hero-meta{display:flex;gap:9px;flex-wrap:wrap;margin-top:17px}.hero-meta span,.status{border:1px solid #69532f;border-radius:30px;padding:7px 11px;color:#d8c18c;font-size:11px}
        .watch{padding:15px;border:1px solid #70572f;border-radius:19px;background:linear-gradient(135deg,#211a0e,#10100e);box-shadow:0 18px 55px #0008}
        .watch-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:2px 3px 13px}.watch-head small{color:#c8a45e}.watch-head h2{font-size:20px;margin:4px 0;color:#f0d99f}
        .status.pending{border-color:#655b47;color:#c1b69e}.status.ready{border-color:#58734b;color:#b6d5a5}
        .screen{position:relative;aspect-ratio:16/9;min-height:210px;background:radial-gradient(ellipse at center,#211b11,#050505 72%);border-radius:13px;overflow:hidden;display:grid;place-items:center}
        video{width:100%;height:100%;background:#000;object-fit:contain}.empty-player{display:grid;justify-items:center;text-align:center;padding:20px}.play-mark{display:grid;place-items:center;width:64px;height:64px;border:1px solid #b99751;border-radius:50%;color:#e7c77b;font-size:23px;margin-bottom:12px}.empty-player b{font-size:18px;color:#e7c77b}.empty-player p{color:#ddd0b4;margin:8px 0}.empty-player small{color:#918773;font-size:11px}
        .watermark{position:absolute;bottom:12px;right:14px;color:#e2c47c;text-shadow:0 2px 8px #000;font-size:12px;pointer-events:none}.watermark span{color:#f4df9f}
        .description{font-size:13px;margin:12px 3px 2px}.source-note{color:#c8a45e;font-size:11px;margin:8px 3px}
        .library-title{display:flex;align-items:end;justify-content:space-between;gap:12px;margin:32px 2px 12px}.library-title h2,.roadmap h2{font-size:23px;color:#e7c77b;margin:5px 0}.count{color:#a99c83;font-size:11px}
        .filters{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}.filters button{border:1px solid #5a482a;border-radius:30px;padding:9px 17px;color:#d9c79d;background:#17140f;cursor:pointer}.filters button.active{border-color:#d7b96d;background:#342817;color:#fff0c5}
        .catalog{display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:11px}.work{display:flex;align-items:center;gap:12px;text-align:right;padding:12px;border:1px solid #493b25;border-radius:14px;background:#15120e;color:inherit;cursor:pointer}.work.active{border-color:#d7b96d;background:#2a2113}
        .poster{display:grid;place-items:center;flex:none;width:62px;height:72px;border:1px solid #987744;border-radius:10px;background:radial-gradient(circle,#4b3920,#10100e 72%);color:#e7c77b}.poster span{font-size:20px}
        .work-copy{display:grid;gap:6px;flex:1}.work-copy b{color:#f0d99f}.work-copy small{color:#c8a45e;font-size:11px}.work-copy em{color:#9e927c;font-size:10px;font-style:normal}.work-arrow{color:#d7b96d}
        .drive-library{margin-top:28px;padding:17px;border:1px solid #5b4828;border-radius:17px;background:#12100c}
        .drive-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
        .drive-heading h2{font-size:21px;color:#e7c77b;margin:6px 0}
        .drive-heading a{color:#d7b96d;text-decoration:none;font-size:12px}
        .drive-library>p{color:#b8ad9a;font-size:12px;line-height:1.8}
        .drive-library iframe{display:block;width:100%;height:560px;border:1px solid #453820;border-radius:12px;background:#090908}

        .official-section{margin-top:34px;padding:18px;border:1px solid #5b4828;border-radius:17px;background:linear-gradient(145deg,#17130d,#0e0d0b)}
        .official-intro{color:#b8ad9a;font-size:12px;line-height:1.9}
        .official-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:11px}
        .official-card{display:flex;flex-direction:column;gap:7px;min-height:154px;padding:15px;border:1px solid #493b25;border-radius:13px;background:#15120e;color:inherit;text-decoration:none;transition:border-color .18s ease,transform .18s ease}
        .official-card:hover,.official-card:focus-visible{border-color:#d7b96d;transform:translateY(-2px);outline:none}
        .official-card b{color:#f0d99f;font-size:15px}
        .official-card small{color:#c8a45e;font-size:11px}
        .official-card p{color:#b8ad9a;font-size:11px;line-height:1.8;margin:0;flex:1}
        .official-card strong{color:#d7b96d;font-size:11px}
        .official-badge{align-self:flex-start;border:1px solid #6c542e;border-radius:20px;padding:4px 8px;color:#e0c57f;font-size:9px}
        .roadmap{margin-top:30px;padding:18px;border:1px solid #4b3c25;border-radius:16px;background:#11100d}.categories{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:9px}.categories span{padding:12px;border:1px solid #3e3322;border-radius:10px;color:#e3d1a7;background:#17140f;font-size:12px}.roadmap p{font-size:11px;margin-bottom:0}
        footer{display:flex;gap:20px;flex-wrap:wrap;margin:30px 0;font-size:13px}
        @media(max-width:640px){.cinema{padding:17px}.hero{padding:32px 3px 20px}.watch{padding:10px}.screen{min-height:190px}.watch-head h2{font-size:17px}.count{max-width:120px;text-align:left;line-height:1.6}.library-title h2{font-size:20px}}
      `}</style>
    </main>
  );
}
