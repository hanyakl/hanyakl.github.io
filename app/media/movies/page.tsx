"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Work = {
  id: string;
  title: string;
  description: string;
  source: string;
  detailUrl: string;
  posterUrl?: string;
  category: "فيلم" | "مسلسل" | "وثائقي";
  license?: string;
  year?: string;
};

const officialLibraries = [
  { title: "قبس – أفلام قصص الأنبياء", description: "أفلام وحلقات رسوم إسلامية من الناشر.", url: "https://myqabas.com/episodes", tag: "أفلام وحلقات" },
  { title: "يقين – مكتبة المشاهدة", description: "سلاسل مرئية في السيرة والصحابة والقرآن.", url: "https://yaqeeninstitute.org/watch", tag: "سلاسل ودروس" },
  { title: "إسلام تشانل – الدراما", description: "أعمال درامية وسلاسل تاريخية من القناة.", url: "https://watch.islamchannel.tv/series/playlist/76", tag: "دراما تاريخية" },
  { title: "إسلام تشانل", description: "تصفح مكتبة البرامج والأعمال المنشورة رسميًا.", url: "https://watch.islamchannel.tv/", tag: "مكتبة مرئية" },
];

const featuredWorks: Work[] = [
  { id: "official-hijra", title: "هجرة الرسول ﷺ", description: "الفيلم التاريخي المصري (1964)، منشور على القناة الرسمية الموثقة لأي ميديا موفيز.", source: "IMedia Movies · قناة رسمية موثقة", detailUrl: "https://www.youtube.com/watch?v=kokK9C6cNI0", posterUrl: "https://i.ytimg.com/vi/kokK9C6cNI0/hqdefault.jpg", category: "فيلم", year: "1964", license: "مشاهدة لدى الناشر الرسمي" },
  { id: "official-sultan-saint", title: "السلطان والقديس", description: "وثائقي تاريخي عن لقاء السلطان الكامل الأيوبي وفرانسيس الأسيزي سنة 1219، باللغة الإنجليزية.", source: "Unity Productions Foundation · الناشر الأصلي", detailUrl: "https://www.upf.tv/films/sultan-and-the-saint/", posterUrl: "https://i.ytimg.com/vi/53h52Vp0pus/hqdefault.jpg", category: "وثائقي", year: "2025", license: "قد تتطلب بعض خيارات المشاهدة اشتراكًا" },
  { id: "official-omar-1", title: "عمر – الحلقة الأولى", description: "صفحة الحلقة الأولى من المسلسل التاريخي على Apple TV؛ قد يتطلب التشغيل اشتراكًا وتختلف الإتاحة حسب البلد.", source: "Apple TV · صفحة العمل الرسمية", detailUrl: "https://tv.apple.com/jo/episode/%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9-1/umc.cmc.329vgo2hk3zxhi7unxchr0k6j?l=ar&showId=umc.cmc.4dfdqr387gqcaw9sbft0e34ct", category: "مسلسل", year: "2020", license: "قد يتطلب اشتراكًا لدى الناشر" },
];

function classify(title: string): Work["category"] {
  if (/episode|series|season|الحلقة|مسلسل|سلسلة/i.test(title)) return "مسلسل";
  if (/documentary|وثائقي/i.test(title)) return "وثائقي";
  return "فيلم";
}

export default function MoviesPage() {
  const [works, setWorks] = useState<Work[]>(featuredWorks);
  const [filter, setFilter] = useState("الكل");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/media/library", { cache: "no-store" })
      .then((response) => response.json())
      .then((data) => {
        if (!active) return;
        const archiveItems: Work[] = (data.items ?? []).map((item: any) => ({
          id: `ia-${item.id}`,
          title: item.title,
          description: item.description || "عمل مرئي من مصدر مفتوح.",
          source: item.source || "Internet Archive",
          detailUrl: item.detailUrl,
          posterUrl: item.posterUrl,
          category: classify(item.title),
          license: item.license,
          year: item.year,
        }));
        setWorks([...featuredWorks, ...archiveItems]);
      })
      .catch(() => {
        if (active) setWorks(featuredWorks);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const visible = useMemo(() => works.filter((work) => {
    const matchesFilter = filter === "الكل" || (filter === "أفلام" ? work.category === "فيلم" : filter === "مسلسلات" ? work.category === "مسلسل" : work.category === "وثائقي");
    return matchesFilter && [work.title, work.description, work.source].join(" ").toLowerCase().includes(query.toLowerCase());
  }), [works, filter, query]);

  return (
    <main dir="rtl" className="cinema">
      <Link href="/media" className="back">← العودة إلى مركز الميديا</Link>
      <header className="hero">
        <span className="eyebrow">RESALAT KHAIR · CINEMA</span>
        <h1>أفلام ومسلسلات هادفة</h1>
        <p>دليل للمحتوى الديني والتاريخي والوثائقي من مصادره وناشريه الرسميين. اختر العمل لفتح صفحة المشاهدة لدى الناشر.</p>
        <div className="hero-meta"><span>روابط الناشرين الرسميين</span><span>مصادر موثقة</span><span>واجهة سوداء وذهبية</span></div>
      </header>

      <section className="catalog-section">
        <div className="section-head"><div><span className="eyebrow">VIDEO LIBRARY</span><h2>مكتبة المشاهدة</h2></div><span className="count">{works.length} عملًا في الفهرس</span></div>
        <div className="search-row">
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث عن فيلم أو مسلسل أو وثائقي…" aria-label="بحث في مكتبة الفيديو" />
          <div className="filters">{["الكل", "أفلام", "مسلسلات", "وثائقيات"].map((name) => <button key={name} className={filter === name ? "active" : ""} onClick={() => setFilter(name)}>{name}</button>)}</div>
        </div>
        {loading ? <p className="empty-state">جارٍ تحميل فهرس الأعمال…</p> : visible.length ? (
          <div className="catalog">{visible.map((work) => (
            <a key={work.id} href={work.detailUrl} target="_blank" rel="noopener noreferrer" className="work">
              <span className="poster" style={work.posterUrl ? { backgroundImage: `linear-gradient(0deg,#080705d9,#08070522),url(${work.posterUrl})` } : undefined}><span>↗</span></span>
              <span className="work-copy"><b>{work.title}</b><small>{work.category}{work.year ? ` · ${work.year}` : ""}</small><em>{work.source}</em><em>{work.license || "صفحة الناشر"}</em></span>
              <span className="arrow">↗</span>
            </a>
          ))}</div>
        ) : <p className="empty-state">لا توجد نتائج في هذا التصنيف حاليًا.</p>}
      </section>

      <section className="official-section">
        <div className="section-head"><div><span className="eyebrow">OFFICIAL PUBLISHERS</span><h2>مكتبات الناشرين الرسميين</h2></div><span className="count">مصادر إضافية</span></div>
        <p className="official-intro">هذه روابط لمكتبات الناشرين. تفتح المشاهدة لدى الجهة المالكة للمحتوى، وقد تختلف الإتاحة أو تتطلب اشتراكًا.</p>
        <div className="official-grid">{officialLibraries.map((library) => <a className="official-card" href={library.url} target="_blank" rel="noopener noreferrer" key={library.title}><span>{library.tag}</span><b>{library.title}</b><p>{library.description}</p><strong>تصفح المكتبة ↗</strong></a>)}</div>
      </section>
      <footer><Link href="/">الرئيسية</Link><Link href="/media">مركز الميديا</Link></footer>
      <style jsx>{`
        .cinema{max-width:1120px;margin:auto;padding:24px;color:#f4ead4;min-height:100vh;background:#090908}.back,footer a{color:#d7b96d;text-decoration:none}.hero{padding:42px 6px 26px}.eyebrow{color:#c8a45e;letter-spacing:.15em;font-size:10px}h1{font-size:clamp(32px,6vw,48px);color:#e7c77b;margin:10px 0}.hero p,.official-intro{color:#b8ad9a;line-height:1.9}.hero-meta{display:flex;gap:9px;flex-wrap:wrap;margin-top:17px}.hero-meta span{border:1px solid #69532f;border-radius:30px;padding:7px 11px;color:#d8c18c;font-size:11px}
        .catalog-section,.official-section{margin-top:30px}.section-head{display:flex;align-items:end;justify-content:space-between;gap:12px;margin:0 2px 12px}.section-head h2{font-size:23px;color:#e7c77b;margin:5px 0}.count{color:#a99c83;font-size:11px}.search-row{display:grid;gap:12px;margin:14px 0}.search-row>input{width:100%;background:#11100d;border:1px solid #594729;border-radius:10px;color:#f4ead4;padding:12px;font-size:13px}.filters{display:flex;gap:8px;flex-wrap:wrap}.filters button{border:1px solid #5a482a;border-radius:30px;padding:9px 17px;color:#d9c79d;background:#17140f;cursor:pointer}.filters button.active{border-color:#d7b96d;background:#342817;color:#fff0c5}
        .catalog{display:grid;grid-template-columns:repeat(auto-fit,minmax(245px,1fr));gap:11px}.work{display:flex;align-items:center;gap:12px;text-align:right;padding:12px;border:1px solid #493b25;border-radius:14px;background:#15120e;color:inherit;text-decoration:none}.work:hover,.work:focus-visible{border-color:#d7b96d;background:#2a2113;outline:none}.poster{display:grid;place-items:center;flex:none;width:78px;height:88px;border:1px solid #98753c;border-radius:10px;background:linear-gradient(145deg,#322714,#090908);background-size:cover;background-position:center;color:#f3d58e;font-size:21px;text-shadow:0 2px 8px #000}.work-copy{display:grid;gap:6px;flex:1;min-width:0}.work-copy b{font-size:13px;color:#f0d99f}.work-copy small{color:#c8a45e;font-size:11px}.work-copy em{font-style:normal;color:#9e927b;font-size:10px;line-height:1.5}.arrow{color:#d7b96d}.empty-state{padding:25px;border:1px dashed #67512e;border-radius:12px;color:#b8ad9a;text-align:center;line-height:1.8}
        .official-intro{font-size:13px;margin:8px 2px 16px}.official-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}.official-card{display:flex;flex-direction:column;gap:9px;padding:17px;border:1px solid #514126;border-radius:14px;background:linear-gradient(145deg,#1d180f,#10100e);text-decoration:none;color:inherit;min-height:160px}.official-card span{align-self:flex-start;border:1px solid #765e34;border-radius:30px;padding:5px 9px;color:#d7b96d;font-size:10px}.official-card b{color:#f0d99f;font-size:15px}.official-card p{color:#b8ad9a;font-size:12px;line-height:1.8;margin:0;flex:1}.official-card strong{color:#d7b96d;font-size:12px}footer{display:flex;justify-content:center;gap:24px;flex-wrap:wrap;margin:40px 0 10px;font-size:12px}
        @media(max-width:640px){.cinema{padding:18px}.hero{padding:34px 4px 22px}.section-head{align-items:flex-start;flex-direction:column;gap:4px}.catalog{grid-template-columns:1fr}.poster{width:70px;height:80px}}
      `}</style>
    </main>
  );
}
