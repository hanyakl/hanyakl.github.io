"use client";

import { useEffect, useState } from "react";

const sections = [
  { id:"library", title:"المكتبة الإسلامية", sub:"كل أبواب القراءة والمعرفة في مكان واحد", href:"/library", image:"https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=900&q=85", tag:"معرفة نافعة" }
];




const quickLinks = [
  { title:"المصحف", desc:"قراءة واستماع", href:"/library/quran", icon:"▤" },
  { title:"صوتيات", desc:"إذاعة وتلاوات", href:"/radio", icon:"♫" },
  { title:"الرئيسية", desc:"رسالة خير", href:"/", icon:"⌂" },
  { title:"زاد المسلم", desc:"أذكار وأدعية", href:"/library/adhkar", icon:"♡" },
  { title:"المكتبة", desc:"علوم ومعرفة", href:"/library", icon:"▥" },
  { title:"رحلتي", desc:"وردي وتقدمي", href:"/journey", icon:"✧" }
];

export default function HomeExperience() {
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
  return <main className="rk-home" dir="rtl">
    <header className="rk-header">
      <a className="rk-brand" href="/" aria-label="رسالة خير - الرئيسية">
        <img src="/feather-gold.svg" alt="" />
        <span><b>رسالة خير</b><small>منصة إسلامية شاملة</small></span>
      </a>
      <nav className="rk-nav" aria-label="القائمة الرئيسية">
        <a className="active" href="/">الرئيسية</a><a href="/library/quran">القرآن الكريم</a><a href="/library/tafsir">التفسير</a><a href="/library/seerah">السيرة النبوية</a><a href="/library/prophets">قصص الأنبياء</a><a href="/library">المكتبة</a><a href="/radio">الراديو</a><a href="/daily-articles">مقالات اليوم</a><a href="/journey">رحلتي</a>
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

    <div className="rk-horizontal-pages" aria-label="أقسام رسالة خير">
    <section className="rk-section rk-main-sections">
      <div className="rk-section-heading"><span className="rk-eyebrow">مَكْتَبَةُ الْمَعْرِفَة</span><h2>كل أبواب العلم في مكان واحد</h2><p>القرآن والتفسير والسيرة والحديث والقصص والأذكار، في مكتبة واحدة منظمة.</p></div>
      <div className="rk-feature-grid rk-library-gateway">
        <a className="rk-feature-card" href="/library">
          <div className="rk-feature-image" style={{backgroundImage:"linear-gradient(0deg,rgba(4,4,4,.94),rgba(4,4,4,.04) 88%),url("+sections[0].image+")"}} />
          <div className="rk-feature-content"><span>مكتبة واحدة · أبواب متعددة</span><h3>المكتبة الإسلامية</h3><p>اختر القسم الذي تريده من داخل المكتبة دون تكرار البطاقات على الرئيسية.</p><b>استكشف المكتبة <i>←</i></b></div>
        </a>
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

    </div>

    <nav className="rk-bottom-links" aria-label="روابط سريعة">
      {quickLinks.map(link=><a href={link.href} key={link.title} aria-label={link.desc}><span className="rk-nav-icon" aria-hidden="true">{link.title==="رحلتي" ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 17.5 8.2 12l3.5 3.2L20.5 5.5"/><path d="M15.5 5.5h5v5"/><circle cx="5" cy="6" r="1.4"/><path d="M5 9v2"/></svg> : link.icon}</span><b>{link.title}</b></a>)}
    </nav>

    <footer className="rk-footer"><a className="rk-brand" href="/"><img src="/feather-gold.svg" alt="" /><span><b>رسالة خير</b><small>منصة إسلامية شاملة للعلم والمعرفة</small></span></a><div><a href="/about">عن المنصة</a><a href="/privacy">الخصوصية</a><a href="/terms">ميثاقنا</a><a href="/en">English</a></div><small>© {new Date().getFullYear()} رسالة خير · إعداد وإشراف هاني عقل</small></footer>
  </main>;
}
