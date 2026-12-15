"use client";

import { useEffect, useMemo, useState } from "react";

const sections = [
  { id:"seerah", title:"السيرة النبوية", sub:"حياة النبي ﷺ كاملة", href:"/library/seerah", image:"https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=900&q=85", tag:"سيرة وعِبرة" },
  { id:"prophets", title:"قصص الأنبياء", sub:"سيرهم ودروسهم", href:"/library/prophets", image:"https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=85", tag:"قصص وعِبر" },
  { id:"tafsir", title:"التفسير", sub:"تدبر وفهم القرآن الكريم", href:"/library/tafsir", image:"https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=900&q=85", tag:"فهم وتدبر" },
  { id:"library", title:"المكتبة الإسلامية", sub:"كتب وبحوث ومراجع نافعة", href:"/library", image:"https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=900&q=85", tag:"معرفة نافعة" }
];

const quickLinks = [
  { title:"القرآن الكريم", desc:"تلاوة واستماع وقراءة", href:"/library/quran", icon:"۞" },
  { title:"إذاعة رسالة خير", desc:"إذاعات قرآنية متنوعة", href:"/radio", icon:"♫" },
  { title:"أدعية وأذكار", desc:"زاد يومي للقلب والروح", href:"/library/adhkar", icon:"۩" },
  { title:"مقالات اليوم", desc:"إصداران صباحي ومسائي", href:"/daily-articles", icon:"✎" },
  { title:"شخصيات إسلامية", desc:"سير ومواقف ملهمة", href:"/library/companions", icon:"✧" },
  { title:"رحلتي مع رسالة خير", desc:"تابع وردك وتقدمك اليومي", href:"/journey", icon:"☼" }
];

export default function HomeExperience() {
  const [query,setQuery]=useState("");
  const [count,setCount]=useState(0);
  const [countLoaded,setCountLoaded]=useState(false);
  useEffect(()=>{
    try { const saved=window.localStorage.getItem("resalet-khair-tasbeeh-count"); if(saved!==null){const n=Number(saved);if(Number.isSafeInteger(n)&&n>=0)setCount(n);} } catch {}
    setCountLoaded(true);
  },[]);
  useEffect(()=>{
    if(!countLoaded)return;
    try { window.localStorage.setItem("resalet-khair-tasbeeh-count",String(count)); } catch {}
  },[count,countLoaded]);
  const filtered=useMemo(()=>sections.filter(s=>!query||(s.title+" "+s.sub).includes(query)),[query]);
  return <main className="rk-home" dir="rtl">
    <header className="rk-header">
      <a className="rk-brand" href="/" aria-label="رسالة خير - الرئيسية">
        <img src="/feather-gold.svg" alt="" />
        <span><b>رسالة خير</b><small>منصة إسلامية شاملة</small></span>
      </a>
      <nav className="rk-nav" aria-label="القائمة الرئيسية">
        <a className="active" href="/">الرئيسية</a><a href="/library/quran">القرآن الكريم</a><a href="/library/tafsir">التفسير</a><a href="/library/seerah">السيرة النبوية</a><a href="/library/prophets">قصص الأنبياء</a><a href="/library">المكتبة</a><a href="/radio">الراديو</a><a href="/daily-articles">مقالات اليوم</a><a href="/share-good">انشر الخير</a><a href="/social-studio">استوديو السوشيال</a><a href="/journey">رحلتي</a>
      </nav>
      <a className="rk-language" href="/en">AR <span>⌄</span></a>
    </header>

    <section className="rk-hero">
      <div className="rk-hero-image" aria-hidden="true" />
      <div className="rk-hero-overlay" />
      <div className="rk-hero-copy">
        <span className="rk-eyebrow">مَعْرِفَةٌ · هِدَايَةٌ · حَيَاةٌ أَفْضَل</span>
        <h1>رسالة خير</h1>
        <p className="rk-hero-lead">منصة إسلامية شاملة للقرآن الكريم والسنة النبوية، وقصص الأنبياء والتفسير والمكتبة النافعة.</p>
        <p className="rk-author-credit">إعداد وإشراف <strong>هاني عقل</strong></p>
        <div className="rk-ornament">✧ ───────── ✧</div>
        <div className="rk-hero-actions"><a className="rk-button" href="/library">اكتشف المكتبة <span>←</span></a><a className="rk-button rk-button-outline" href="/library/quran">ابدأ بالقرآن الكريم</a></div>
      </div>
    </section>

    <section className="rk-section rk-main-sections">
      <div className="rk-section-heading"><span className="rk-eyebrow">أَبْوَابُ الْمَعْرِفَة</span><h2>افتح بابًا من أبواب الخير</h2><p>مساحات للقراءة والتدبر والتعلّم، بمحتوى يُثري يومك.</p></div>
      <label className="rk-search"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث في الأقسام…" aria-label="ابحث في الأقسام" /></label>
      <div className="rk-feature-grid">
        {filtered.map(item=><a className="rk-feature-card" href={item.href} key={item.id}>
          <div className="rk-feature-image" style={{backgroundImage:"linear-gradient(0deg,rgba(4,4,4,.94),rgba(4,4,4,.04) 88%),url("+item.image+")"}} />
          <div className="rk-feature-content"><span>{item.tag}</span><h3>{item.title}</h3><p>{item.sub}</p><b>اكتشف المزيد <i>←</i></b></div>
        </a>)}
        {filtered.length===0&&<p className="rk-empty">لا توجد نتائج مطابقة. جرّب كلمة أخرى.</p>}
      </div>
    </section>

    <section className="rk-quick-grid">
      <a className="rk-wide-card rk-quran-card" href="/library/quran"><div><span className="rk-eyebrow">تِلَاوَةٌ وَتَدَبُّر</span><h2>القرآن الكريم</h2><p>تلاوة · استماع · قراءة</p><b className="rk-pill">تصفح المصحف <span>←</span></b></div><span className="rk-quran-mark">۞</span></a>
      <a className="rk-wide-card rk-radio-card" href="/radio"><div><span className="rk-eyebrow">صَوْتٌ يَمْلَأُ الْقَلْبَ سَكِينَة</span><h2>إذاعة رسالة خير</h2><p>قرآن · تلاوات · دروس ومحاضرات</p><b className="rk-play">▶</b></div><span className="rk-wave">〰 〰 〰</span></a>
    </section>

    <section className="rk-article">
      <div className="rk-article-art" aria-hidden="true"><span>☼</span></div>
      <div className="rk-article-copy"><span className="rk-eyebrow">مَقَالُ الْيَوْم</span><h2>الصدق… مفتاح البركة في الحياة</h2><p>من أعظم القيم التي دعا إليها الإسلام، وهو أساس الثقة بين الناس وسبب للرضا والسكينة.</p><a className="rk-button" href="/articles">اقرأ المقال <span>←</span></a></div>
    </section>

    <section className="rk-daily">
      <div><span className="rk-eyebrow">وِرْدُكَ الْيَوْمِي</span><h2>اجعل لسانك عامرًا بذكر الله</h2><p>سُبْحَانَ اللَّهِ وَبِحَمْدِهِ</p><small>اضغط للتسبيح</small></div>
      <div className="rk-counter"><button type="button" onClick={()=>setCount(v=>v+1)} aria-label="زيادة عداد التسبيح">＋</button><strong aria-live="polite">{count}</strong><button type="button" className="rk-reset" onClick={()=>setCount(0)}>إعادة</button></div>
    </section>

    <nav className="rk-bottom-links" aria-label="روابط سريعة">
      {quickLinks.map(link=><a href={link.href} key={link.title}><span>{link.icon}</span><b>{link.title}</b><small>{link.desc}</small></a>)}
    </nav>

    <footer className="rk-footer"><a className="rk-brand" href="/"><img src="/feather-gold.svg" alt="" /><span><b>رسالة خير</b><small>منصة إسلامية شاملة للعلم والمعرفة</small></span></a><div><a href="/about">عن المنصة</a><a href="/privacy">الخصوصية</a><a href="/terms">ميثاقنا</a><a href="/en">English</a></div><small>© {new Date().getFullYear()} رسالة خير · إعداد وإشراف هاني عقل</small></footer>
  </main>;
}
