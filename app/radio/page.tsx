"use client";

import { useMemo, useState } from "react";

const stations = [
  {
    number: "01",
    title: "إذاعة القرآن الكريم السعودية",
    description: "البث الإذاعي الرسمي من المملكة العربية السعودية.",
    action: "استمع من المصدر الرسمي",
    href: "https://radioplus.sba.sa/live/4",
    state: "المصدر الرسمي",
    category: "إذاعات صوتية"
  },
  {
    number: "02",
    title: "قناة القرآن الكريم – الحرم المكي",
    description: "مشاهدة البث المباشر لقناة القرآن الكريم من المسجد الحرام.",
    action: "شاهد البث المباشر",
    href: "https://www.aloula.sa/live/quranradio",
    state: "بث مرئي مباشر",
    category: "قنوات مرئية"
  },
  {
    number: "03",
    title: "إذاعات القرآن والقرّاء",
    description: "مجموعة إذاعات قرآنية متنوعة، مع خيارات للقرّاء والتلاوات.",
    action: "تصفح الإذاعات",
    href: "https://quranradio.cc/ar/",
    state: "محطات متعددة",
    category: "إذاعات صوتية"
  },
  {
    number: "04",
    title: "إذاعات القرآن الكريم – القرآن حياة",
    description: "محطات من دول مختلفة وتلاوات لكبار القرّاء.",
    action: "اختر إذاعتك",
    href: "https://quranhayat.com/ar/application-listen-to-the-radio",
    state: "منصة استماع",
    category: "إذاعات صوتية"
  },
  {
    number: "05",
    title: "إذاعات محراب",
    description: "إذاعات قرآنية وقنوات من الحرمين الشريفين.",
    action: "افتح الإذاعات",
    href: "https://mihrabmedia.com/ar/radios",
    state: "محطات قرآنية",
    category: "إذاعات صوتية"
  },
  {
    number: "06",
    title: "إذاعة القرآن الكريم من القاهرة",
    description: "التلاوات والبرامج التراثية من الإذاعة المصرية العريقة.",
    action: "استمع للبث",
    href: "https://www.holyquranradio.com",
    state: "إذاعة القاهرة",
    category: "إذاعات صوتية"
  },
  {
    number: "07",
    title: "قناة القرآن الكريم السعودية",
    description: "البث الرسمي لقناة القرآن الكريم التابعة لهيئة الإذاعة والتلفزيون السعودية.",
    action: "شاهد القناة الرسمية",
    href: "https://www.youtube.com/@QuranTVSA/live",
    state: "قناة رسمية",
    category: "قنوات مرئية"
  },
  {
    number: "08",
    title: "تفسير الشيخ الشعراوي",
    description: "خواطر وتفسير الشيخ محمد متولي الشعراوي عبر قناته على يوتيوب.",
    action: "استمع إلى الحلقات",
    href: "https://www.youtube.com/results?search_query=تفسير+الشعراوي",
    state: "تفسير وخواطر",
    category: "تفسير ودروس"
  }
];

export default function QuranRadioPage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("الكل");
  const categories = ["الكل", "إذاعات صوتية", "قنوات مرئية", "تفسير ودروس"];
  const filteredStations = useMemo(() => stations.filter((station) => {
    const matchesCategory = activeCategory === "الكل" || station.category === activeCategory;
    const text = `${station.title} ${station.description} ${station.state}`;
    return matchesCategory && text.includes(query.trim());
  }), [activeCategory, query]);

  return (
    <main className="content-shell radio-page">
      <a className="back-link" href="/">← الرئيسية</a>
      <span className="language"><a href="/en/radio">English</a> · العربية</span>
      <p className="eyebrow">QURAN · RECITATION · TAFSIR</p>
      <h1>إذاعة رسالة خير</h1>
      <p className="lead">مساحة هادئة للاستماع إلى القرآن الكريم، وإذاعاته من مصادرها، والتعرّف إلى التفسير والبرامج الإيمانية.</p>

      <section className="radio-feature">
        <div className="radio-feature-copy">
          <span className="radio-live-dot">استمع الآن</span>
          <h2>اجعل للروح نصيبًا من السكينة</h2>
          <p>اختر إذاعتك المفضلة، وسيتم فتح البث من الجهة الناشرة مباشرةً حفاظًا على جودة الصوت وحقوق أصحاب البث.</p>
          <a className="radio-primary" href="https://radioplus.sba.sa/live/4" target="_blank" rel="noreferrer">إذاعة القرآن الكريم السعودية <span>↗</span></a>
        </div>
        <div className="radio-feature-art" aria-hidden="true">
          <span className="radio-orbit radio-orbit-one" />
          <span className="radio-orbit radio-orbit-two" />
          <span className="radio-mic">♫</span>
          <small>رسالة خير · صوت يطمئن القلب</small>
        </div>
      </section>

      <section className="content-section">
        <div className="radio-section-heading">
          <div><span className="eyebrow">YOUR AUDIO SANCTUARY</span><h2>اختر ما تستمع إليه</h2></div>
          <span className="radio-count">{filteredStations.length} من {stations.length} مصادر</span>
        </div>
        <div className="library-controls" style={{ marginBottom: 22 }}>
          <label className="library-search-label" htmlFor="radio-search">ابحث عن إذاعة أو قارئ</label>
          <input id="radio-search" className="library-search-input" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="مثال: إذاعة القاهرة، الحرم، الشعراوي" />
          <div className="library-filters" aria-label="تصفية مصادر الاستماع">
            {categories.map((category) => <button key={category} type="button" className={`library-filter${activeCategory === category ? " active" : ""}`} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>{category}</button>)}
          </div>
        </div>
        <div className="section-grid radio-grid">
          {filteredStations.map((station) => (
            <article className="section-card radio-card" key={station.number}>
              <span className="card-number">{station.number}</span>
              <h3>{station.title}</h3>
              <p>{station.description}</p>
              <span className="status">{station.state}</span>
              <a className="card-link" href={station.href} target="_blank" rel="noreferrer">{station.action} ↗</a>
            </article>
          ))}
        </div>
        {filteredStations.length === 0 && <p className="library-empty">لا توجد نتائج مطابقة. جرّب كلمة أخرى أو اختر «الكل».</p>}
      </section>

      <p className="radio-note">تنويه: البث يُقدَّم من مصادره الأصلية. قد يختلف التوفر حسب البلد أو المتصفح، ولا يبدأ أي صوت تلقائيًا.</p>
      <footer className="footer"><a href="/">رسالة خير</a><span>نورٌ يُهدى وأثرٌ يبقى</span></footer>
    </main>
  );
}
