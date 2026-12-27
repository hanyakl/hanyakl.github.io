"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Work = {
  id: string;
  title: string;
  category: "فيلم" | "مسلسل";
  description: string;
  duration: string;
  publisher: string;
  videoId: string;
  language: string;
};

const works: Work[] = [
  {
    id: "yusuf",
    title: "يوسف الصديق – الفيلم الكامل",
    category: "فيلم",
    description: "فيلم رسوم متحركة يروي قصة نبي الله يوسف عليه السلام كما وردت في سورة يوسف.",
    duration: "33 دقيقة",
    publisher: "Qabas Anime – القناة الرسمية",
    videoId: "qBZ5mERPVlQ",
    language: "لغات وترجمة متعددة",
  },
  {
    id: "bilal",
    title: "قصة بلال بن رباح رضي الله عنه",
    category: "فيلم",
    description: "قصة صبر بلال وثباته على التوحيد، من إنتاج قناة قبس للرسوم الإسلامية.",
    duration: "نحو 18 دقيقة",
    publisher: "Qabas Anime – القناة الرسمية",
    videoId: "7p3d_-d16LE",
    language: "لغات وترجمة متعددة",
  },
  {
    id: "omar",
    title: "عمر بن الخطاب – الحلقة الأولى",
    category: "مسلسل",
    description: "بداية المسلسل التاريخي عن سيرة الفاروق رضي الله عنه، منشورة على القناة الرسمية لتلفزيون قطر.",
    duration: "حلقة كاملة",
    publisher: "تلفزيون قطر – القناة الرسمية",
    videoId: "cu68afTJVlk",
    language: "العربية",
  },
];

const officialLibraries = [
  {
    title: "قبس – أفلام قصص الأنبياء والحديث",
    description: "مكتبة حلقات وأفلام رسوم إسلامية، مع مصادر الآيات والأحاديث لكل قصة.",
    url: "https://myqabas.com/episodes",
    tag: "أفلام وحلقات",
  },
  {
    title: "قناة قبس الرسمية",
    description: "الأفلام والحلقات المنشورة رسميًا على قناة Qabas Anime.",
    url: "https://www.youtube.com/@qabasanime",
    tag: "مشاهدة رسمية",
  },
  {
    title: "يقين – مكتبة المشاهدة",
    description: "سلاسل مرئية في السيرة والصحابة والتاريخ والقرآن، ومحتوى تعليمي مجاني.",
    url: "https://yaqeeninstitute.org/watch",
    tag: "سلاسل ووثائقيات",
  },
  {
    title: "إسلام تشانل – Film & Drama",
    description: "أعمال درامية وسلاسل تاريخية، منها سلسلة إبراهيم والقضاة وقادة المسلمين.",
    url: "https://watch.islamchannel.tv/series/playlist/76",
    tag: "دراما تاريخية",
  },
  {
    title: "إسلام تشانل – الصفحة الرئيسية",
    description: "تصفح قسم Film & Drama وبقية البرامج المرئية المنشورة من القناة.",
    url: "https://watch.islamchannel.tv/",
    tag: "مكتبة مرئية",
  },
];

const filters = ["الكل", "أفلام", "مسلسلات"];

export default function MoviesPage() {
  const [selectedId, setSelectedId] = useState(works[0].id);
  const [filter, setFilter] = useState("الكل");
  const selected = works.find((work) => work.id === selectedId) ?? works[0];
  const visible = useMemo(
    () => works.filter((work) => filter === "الكل" || (filter === "أفلام" ? work.category === "فيلم" : work.category === "مسلسل")),
    [filter],
  );

  return (
    <main dir="rtl" className="cinema">
      <Link href="/media" className="back">← العودة إلى مركز الميديا</Link>

      <header className="hero">
        <span className="eyebrow">RESALAT KHAIR · CINEMA</span>
        <h1>سينما رسالة خير</h1>
        <p>أفلام ومسلسلات إسلامية وتاريخية حقيقية من قنواتها وناشريها الرسميين، مع تشغيل الفيديو داخل المنصة.</p>
        <div className="hero-meta"><span>مصادر رسمية</span><span>مشغّل مستقل</span><span>واجهة ذهبية</span></div>
        <Link href="/media/player" className="player-cta">▶ افتح مشغّل سينما رسالة خير المستقل</Link>
      </header>

      <section className="watch" aria-label="مشغل سينما رسالة خير">
        <div className="watch-head">
          <div><small>{selected.category} · {selected.publisher}</small><h2>{selected.title}</h2></div>
          <span className="status">فيديو حقيقي</span>
        </div>
        <div className="screen">
          <iframe
            key={selected.videoId}
            src={`https://www.youtube-nocookie.com/embed/${selected.videoId}?rel=0&modestbranding=1`}
            title={selected.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <div className="watermark">رسالة خير <span>✦</span></div>
        </div>
        <p className="description">{selected.description}</p>
        <div className="video-meta"><span>{selected.duration}</span><span>{selected.language}</span><a href={`https://www.youtube.com/watch?v=${selected.videoId}`} target="_blank" rel="noopener noreferrer">فتح المصدر الرسمي ↗</a></div>
      </section>

      <section className="catalog-section">
        <div className="section-head"><div><span className="eyebrow">REAL TITLES</span><h2>الأفلام والمسلسلات المتاحة</h2></div><span className="count">{works.length} أعمال مرتبطة بفيديو فعلي</span></div>
        <nav className="filters" aria-label="تصفية الأعمال">
          {filters.map((name) => <button key={name} type="button" className={filter === name ? "active" : ""} onClick={() => setFilter(name)}>{name}</button>)}
        </nav>
        <div className="catalog">
          {visible.map((work) => (
            <button key={work.id} type="button" onClick={() => setSelectedId(work.id)} className={selectedId === work.id ? "work active" : "work"}>
              <span className="poster" style={{ backgroundImage: `linear-gradient(0deg,#080705d9,#08070522),url(https://img.youtube.com/vi/${work.videoId}/hqdefault.jpg)` }}><span>▶</span></span>
              <span className="work-copy"><b>{work.title}</b><small>{work.category} · {work.duration}</small><em>{work.publisher}</em></span>
              <span className="work-arrow">←</span>
            </button>
          ))}
        </div>
      </section>

      <section className="official-section">
        <div className="section-head"><div><span className="eyebrow">VERIFIED LIBRARIES</span><h2>مكتبات أفلام ومسلسلات إضافية</h2></div><span className="count">مصادر ناشرين</span></div>
        <p className="official-intro">هذه مكتبات حقيقية تضم أعمالًا وحلقات متعددة. تفتح صفحة العمل لدى الناشر الرسمي؛ وقد تختلف الإتاحة أو تتطلب بعض الأعمال اشتراكًا أو شراءً.</p>
        <div className="official-grid">
          {officialLibraries.map((library) => (
            <a className="official-card" href={library.url} target="_blank" rel="noopener noreferrer" key={library.title}>
              <span className="official-badge">{library.tag}</span>
              <b>{library.title}</b>
              <p>{library.description}</p>
              <strong>تصفح الأعمال ↗</strong>
            </a>
          ))}
        </div>
      </section>

      <footer><Link href="/tv">تلفزيون رسالة خير</Link><Link href="/radio">راديو رسالة خير</Link><Link href="/">الرئيسية</Link></footer>

      <style jsx>{`
        .cinema{max-width:1120px;margin:auto;padding:24px;color:#f4ead4;min-height:100vh;background:#090908}
        .back,footer a{color:#d7b96d;text-decoration:none}
        .hero{padding:42px 6px 26px}.eyebrow{color:#c8a45e;letter-spacing:.15em;font-size:10px}
        h1{font-size:clamp(32px,6vw,48px);color:#e7c77b;margin:10px 0}
        .hero p,.description,.official-intro{color:#b8ad9a;line-height:1.9}
        .hero-meta{display:flex;gap:9px;flex-wrap:wrap;margin-top:17px}.player-cta{display:inline-flex;margin-top:20px;padding:12px 19px;border-radius:10px;background:linear-gradient(120deg,#d8b86d,#a77d35);color:#171109;text-decoration:none;font-weight:800;font-size:13px}.hero-meta span,.status{border:1px solid #69532f;border-radius:30px;padding:7px 11px;color:#d8c18c;font-size:11px}
        .watch{padding:15px;border:1px solid #70572f;border-radius:19px;background:linear-gradient(135deg,#211a0e,#10100e);box-shadow:0 18px 55px #0008}
        .watch-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:2px 3px 13px}.watch-head small{color:#c8a45e}.watch-head h2{font-size:20px;margin:4px 0;color:#f0d99f}
        .screen{position:relative;aspect-ratio:16/9;min-height:210px;background:#000;border-radius:13px;overflow:hidden}
        iframe{width:100%;height:100%;position:absolute;inset:0;border:0}
        .watermark{position:absolute;bottom:12px;right:14px;color:#e2c47c;text-shadow:0 2px 8px #000;font-size:12px;pointer-events:none}.watermark span{color:#f4df9f}
        .description{font-size:13px;margin:12px 3px 8px}
        .video-meta{display:flex;gap:16px;align-items:center;flex-wrap:wrap;color:#b8ad9a;font-size:11px}.video-meta a{color:#dfc27c;text-decoration:none}
        .catalog-section,.official-section{margin-top:34px}
        .section-head{display:flex;align-items:end;justify-content:space-between;gap:12px;margin:0 2px 12px}.section-head h2{font-size:23px;color:#e7c77b;margin:5px 0}.count{color:#a99c83;font-size:11px}
        .filters{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}.filters button{border:1px solid #5a482a;border-radius:30px;padding:9px 17px;color:#d9c79d;background:#17140f;cursor:pointer}.filters button.active{border-color:#d7b96d;background:#342817;color:#fff0c5}
        .catalog{display:grid;grid-template-columns:repeat(auto-fit,minmax(245px,1fr));gap:11px}.work{display:flex;align-items:center;gap:12px;text-align:right;padding:12px;border:1px solid #493b25;border-radius:14px;background:#15120e;color:inherit;cursor:pointer}.work.active{border-color:#d7b96d;background:#2a2113}
        .poster{display:grid;place-items:center;flex:none;width:78px;height:78px;border:1px solid #98753c;border-radius:10px;background-size:cover;background-position:center;color:#f3d58e;font-size:21px;text-shadow:0 2px 8px #000}
        .work-copy{display:grid;gap:6px;flex:1}.work-copy b{font-size:13px;color:#f0d99f}.work-copy small{color:#c8a45e;font-size:11px}.work-copy em{font-style:normal;color:#9e927b;font-size:10px}.work-arrow{color:#d7b96d}
        .official-intro{font-size:13px;margin:8px 2px 16px}.official-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}
        .official-card{display:flex;flex-direction:column;gap:9px;padding:17px;border:1px solid #514126;border-radius:14px;background:linear-gradient(145deg,#1d180f,#10100e);text-decoration:none;color:inherit;min-height:160px}
        .official-badge{align-self:flex-start;border:1px solid #765e34;border-radius:30px;padding:5px 9px;color:#d7b96d;font-size:10px}.official-card b{color:#f0d99f;font-size:15px}.official-card p{color:#b8ad9a;font-size:12px;line-height:1.8;margin:0;flex:1}.official-card strong{color:#d7b96d;font-size:12px}
        footer{display:flex;justify-content:center;gap:24px;flex-wrap:wrap;margin:40px 0 10px;font-size:12px}
        @media(max-width:640px){.cinema{padding:18px}.hero{padding:34px 4px 22px}.watch{padding:10px}.screen{min-height:190px}.section-head{align-items:flex-start;flex-direction:column;gap:4px}.catalog{grid-template-columns:1fr}.poster{width:70px;height:74px}}
      `}</style>
    </main>
  );
}
