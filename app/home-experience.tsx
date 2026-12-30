"use client";

import "./resalet-khair-design.css";

import PrayerTools from "./prayer-tools";
import SalawatWelcome from "./salawat-welcome";
import ReliableRadioPlayer from "./radio-player";

import { useEffect, useState } from "react";

const sections = [
  { id:"library", title:"المكتبة الإسلامية", sub:"كل أبواب القراءة والمعرفة في مكان واحد", href:"/library", image:"https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=900&q=85", tag:"معرفة نافعة" }
];





const iconPaths: Record<string,string> = {
  home:"M3 10.8 12 3l9 7.8M5.5 9.5V21h13V9.5M9 21v-6h6v6",
  quran:"M4 4.5c3.2-.9 5.8-.2 8 1.5v15c-2.2-1.7-4.8-2.4-8-1.5zM20 4.5c-3.2-.9-5.8-.2-8 1.5v15c2.2-1.7 4.8-2.4 8-1.5zM7 9h2M15 9h2M7 13h2M15 13h2",
  radio:"M4 8.5h16v11H4zM7 5l10-2M8 12v4M11 11v6M14 12v4M17 11v6",
  tv:"M3 7h18v13H3zM8 3l4 4 4-4M7 11h10v6H7zM10 13v2",
  media:"M4 8h16v12H4zM8 4l4 4 4-4M8 12h.01M12 12h.01M16 12h.01M8 16h8",
  films:"M3 5h18v14H3zM3 9h18M3 15h18M8 5v4M16 5v4M8 15v4M16 15v4",
  library:"M4 4h16v17H4zM8 8h8M8 12h8M8 16h5",
  tafsir:"M12 3v18M4 7c2.5-2 5.2-2 8 0 2.8-2 5.5-2 8 0v11c-2.5-2-5.2-2-8 0-2.8-2-5.5-2-8 0z",
  adhkar:"M12 3c-4.5 0-8 3.2-8 7.3 0 4.4 3.6 8.7 8 10.7 4.4-2 8-6.3 8-10.7C20 6.2 16.5 3 12 3zM8.5 11.5l2.2 2.2 4.8-5",
  hadith:"M5 4h14v16H5zM8 8h8M8 12h8M8 16h5M8 2v4M16 2v4",
  articles:"M5 3h10l4 4v14H5zM15 3v5h4M8 12h8M8 16h8",
  studio:"M4 18.5 17.5 5l3.5 3.5L7.5 22H4zM14.5 8l3.5 3.5M4 22h16",
  journey:"M3 17c3-8 6-8 9-3s6 5 9-7M16 7h5v5",
  clock:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l4 2",
  recitation:"M5 5h14v14H5zM9 9v6l6-3z",
  archive:"M3 5h18v4H3zM5 9v11h14V9M9 13h6",
  about:"M12 3 14.5 9.5 21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z",
  heart:"M12 20s-8-4.7-8-10a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.3-8 10-8 10z"
};
function BrandIcon({name,className=""}:{name:string;className?:string}) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10.7" className="rk-icon-ring rk-icon-ring-outer"/><circle cx="12" cy="12" r="8.7" className="rk-icon-ring rk-icon-ring-inner"/><circle cx="12" cy="12" r="6.9" className="rk-icon-medallion"/><path d={iconPaths[name]||iconPaths.about} className="rk-icon-glyph" transform="translate(5.4 5.4) scale(.55)"/><path d="M12 1.3v2M12 20.7v2M1.3 12h2M20.7 12h2" className="rk-icon-rays"/></svg>;
}

export default function HomeExperience() {
  const [dailyArticle,setDailyArticle]=useState<{title:string;body:string;category:string}|null>(null);
  const [count,setCount]=useState(0);
  const [countLoaded,setCountLoaded]=useState(false);
  const [activeAxis,setActiveAxis]=useState("worship");
  useEffect(()=>{
    let active=true;
    fetch("/api/daily-articles?edition=morning",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(data=>{if(active&&data?.articles?.length)setDailyArticle(data.articles[0]);}).catch(()=>{});
    return ()=>{active=false;};
  },[]);
  useEffect(()=>{
    try { const saved=window.localStorage.getItem("resalet-khair-tasbeeh-count"); if(saved!==null){const n=Number(saved);if(Number.isSafeInteger(n)&&n>=0)setCount(n);} } catch {}
    setCountLoaded(true);
  },[]);
  useEffect(()=>{
    if(!countLoaded)return;
    try { window.localStorage.setItem("resalet-khair-tasbeeh-count",String(count)); } catch {}
  },[count,countLoaded]);
  return <main className="rk-home" dir="rtl" id="main-content">
    <aside className="rk-app-sidebar" aria-label="التنقل الرئيسي">
      <a className="rk-sidebar-brand" href="/" aria-label="رسالة خير"><img src="/feather-gold.svg" alt="" /><span>رسالة خير</span></a>
      <div className="rk-sidebar-caption">مساحتك الإيمانية</div>
      <a className="rk-side-link is-active" href="/"><span className="rk-side-icon"><BrandIcon name="home"/></span><b>الرئيسية</b></a>
      <a className="rk-side-link" href="/library/quran"><span className="rk-side-icon"><BrandIcon name="quran"/></span><b>القرآن الكريم</b></a>
      <a className="rk-side-link" href="/academy"><span className="rk-side-icon"><BrandIcon name="journey"/></span><b>أكاديمية رسالة خير</b></a>\n      <a className="rk-side-link" href="/library"><span className="rk-side-icon"><BrandIcon name="library"/></span><b>المكتبة</b></a>
      <a className="rk-side-link" href="/library/tafsir"><span className="rk-side-icon"><BrandIcon name="tafsir"/></span><b>التفسير</b></a>
      <a className="rk-side-link" href="/library/adhkar"><span className="rk-side-icon"><BrandIcon name="adhkar"/></span><b>الأذكار</b></a>
      <a className="rk-side-link" href="/library/hadith"><span className="rk-side-icon"><BrandIcon name="hadith"/></span><b>الحديث الشريف</b></a>
      <a className="rk-side-link" href="/daily-articles"><span className="rk-side-icon"><BrandIcon name="articles"/></span><b>مقالات اليوم</b></a>
      <a className="rk-side-link" href="/studio"><span className="rk-side-icon"><BrandIcon name="studio"/></span><b>الاستوديو</b></a>
      <a className="rk-side-link" href="/journey"><span className="rk-side-icon"><BrandIcon name="journey"/></span><b>رحلتي مع الخير</b></a>
      <div className="rk-sidebar-foot">كل يوم… رسالة خير</div>
    </aside><SalawatWelcome /><a className="rk-skip-link" href="#rk-hub-title">انتقل إلى أقسام المنصة</a>
    <header className="rk-header">
      <a className="rk-brand" href="/" aria-label="رسالة خير - الرئيسية">
        <img src="/feather-gold.svg" alt="" />
        <span><b>رسالة خير</b><small>منصة إسلامية شاملة</small></span>
      </a>
      <nav className="rk-nav" aria-label="القائمة الرئيسية">
        <a className="active" href="/">الرئيسية</a><a href="/projects">الموسوعات والمشاريع</a><a href="/academy">الأكاديمية</a><a href="/library/quran">القرآن الكريم</a><a href="/library/tafsir">التفسير</a><a href="/library/seerah">السيرة النبوية</a><a href="/library/prophets">قصص الأنبياء</a><a href="/library">المكتبة</a><a href="/prayer-times">مواقيت الصلاة</a><a href="/studio">استوديو رسالة خير</a><a href="/daily-articles">مقالات اليوم</a><a href="/journey">رحلتي</a>
      </nav>
      <a className="rk-language" href="/en">AR <span>⌄</span></a>
    </header>
    <div className="rk-app-main">

    <section className="rk-parent-dua" aria-label="دعاء للوالدين"><span className="rk-dua-mark"><BrandIcon name="heart"/></span><div><b>دعاء للوالدين</b><p>رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا</p></div></section>

    <section className="rk-app-welcome">
      <div className="rk-app-welcome-copy">
        <span className="rk-eyebrow">أهلاً بك في</span>
        <h1>رسالة خير</h1>
        <p>كل ما ينفع قلبك… في مكان واحد</p>
      </div>
      <a className="rk-app-welcome-quran" href="/library/quran"><span><BrandIcon name="quran"/></span><b>ابدأ بالقرآن الكريم</b><i>←</i></a>
    </section>

    <section className="rk-publish-launch" aria-label="إنشاء منشور اليوم">
      <div className="rk-publish-copy">
        <span>استوديو النشر · رسالة خير</span>
        <h2>كلمة طيبة… وأثر يبقى</h2>
        <p>أنشئ منشورًا عربيًا جاهزًا، وعاين بطاقته السوداء والذهبية بتوقيع هاني عقل، ثم انسخه أو شاركه.</p>
      </div>
      <a href="/studio?daily=1"><span>✦</span> أنشئ منشور اليوم <b>←</b></a>
    </section>

    <section className="rk-home-ayah" aria-label="آية اليوم">
      <div className="rk-home-ayah-art"><span>۞</span><img src="/feather-gold.svg" alt="" /></div>
      <div className="rk-home-ayah-copy"><span className="rk-eyebrow">آية اليوم</span><h2>﴿وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ﴾</h2><small>سورة هود · الآية ٨٨</small></div>
    </section>

    <section className="rk-daily">
      <div><span className="rk-eyebrow">وِرْدُكَ الْيَوْمِي</span><h2>اجعل لسانك عامرًا بذكر الله</h2><p>سُبْحَانَ اللَّهِ وَبِحَمْدِهِ</p><small>اضغط للتسبيح</small></div>
      <div className="rk-counter"><button type="button" onClick={()=>setCount(v=>v+1)} aria-label="زيادة عداد التسبيح">＋</button><strong aria-live="polite">{count}</strong><button type="button" className="rk-reset" onClick={()=>setCount(0)}>إعادة</button></div>
    </section>

    <PrayerTools />

    <section className="rk-home-sections" aria-labelledby="rk-hub-title">
      <div className="rk-app-launcher-heading"><div><span className="rk-eyebrow">اكتشف المنصة</span><h2 id="rk-hub-title">أقسام رسالة خير</h2></div></div>
      <div className="rk-home-axis-tabs" role="tablist" aria-label="مجموعات أقسام المنصة" data-navigation-layout="horizontal-groups">
        <button type="button" role="tab" aria-selected={activeAxis==="worship"} className={activeAxis==="worship"?"is-active":""} onClick={()=>setActiveAxis("worship")}><BrandIcon name="quran"/>العبادات والقرآن</button>
        <button type="button" role="tab" aria-selected={activeAxis==="knowledge"} className={activeAxis==="knowledge"?"is-active":""} onClick={()=>setActiveAxis("knowledge")}><BrandIcon name="library"/>العلم والمعرفة</button>
        <button type="button" role="tab" aria-selected={activeAxis==="listen"} className={activeAxis==="listen"?"is-active":""} onClick={()=>setActiveAxis("listen")}><BrandIcon name="radio"/>الصوت والميديا</button>
        <button type="button" role="tab" aria-selected={activeAxis==="tools"} className={activeAxis==="tools"?"is-active":""} onClick={()=>setActiveAxis("tools")}><BrandIcon name="studio"/>أدواتي</button>
      </div>
      <div className="rk-home-section-grid" role="tabpanel">
        {(activeAxis==="worship"?[
          ["quran","القرآن الكريم","/library/quran"],["tafsir","التفسير","/library/tafsir"],["adhkar","الأذكار","/library/adhkar"],["hadith","الحديث الشريف","/library/hadith"],["clock","مواقيت الصلاة","/prayer-times"]
        ]:activeAxis==="knowledge"?[
          ["journey","أكاديمية رسالة خير","/academy"],["library","المكتبة الإسلامية","/library"],["articles","مقالات اليوم","/daily-articles"]
        ]:activeAxis==="listen"?[
          ["radio","الإذاعة","/radio"],["media","الميديا","/media"],["films","المشاهدة","/cinema"]
        ]:[
          ["studio","استوديو رسالة خير","/studio"],["journey","رحلتي مع الخير","/journey"]
        ]).map(([icon,label,href])=><a key={href} href={href}><span><BrandIcon name={icon}/></span><b>{label}</b><i aria-hidden="true">←</i></a>)}
      </div>
    </section>

    <section className="rk-home-radio"><div className="rk-section-heading"><span className="rk-eyebrow">صوت يطمئن القلب</span><h2>راديو رسالة خير</h2><p>اختر محطة واستمع مباشرة من المشغل.</p></div><ReliableRadioPlayer /></section>

    <section className="rk-article">
      <div className="rk-article-art" aria-hidden="true"><span><BrandIcon name="articles"/></span></div>
      <div className="rk-article-copy"><span className="rk-eyebrow">مَقَالُ الْيَوْم</span><h2>{dailyArticle?.title??"كلمة طيبة… وأثر يبقى"}</h2><p>{dailyArticle?.body??"تأملات نافعة وكلمات تضيء يومك. تابع مقالات رسالة خير المتجددة صباحًا ومساءً."}</p><a className="rk-button" href="/daily-articles">اقرأ مقالات اليوم <span>←</span></a></div>
    </section>



    <section className="rk-about-platform rk-about-compact" aria-labelledby="rk-about-title">
      <div className="rk-about-compact-brand">
        <img src="/feather-gold.svg" alt="ريشة ذهبية شعار رسالة خير" />
        <div><span>منصة إسلامية ومعرفية مستقلة</span><h2 id="rk-about-title">رسالة خير</h2><p>نورٌ يُهدى… وأثرٌ يبقى</p></div>
      </div>
      <div className="rk-about-compact-founder" aria-label="مؤسس المنصة">
        <span>المؤسس · إعداد وإشراف</span><strong>هاني عقل</strong><small>Hany Akl</small>
      </div>
      <div className="rk-about-connect" aria-label="حسابات المؤسس والمنصة">
        <span>تواصل وتابع</span>
        <div>
          <a className="rk-about-social rk-facebook" href="https://www.facebook.com/share/1AE34i5yzC/" target="_blank" rel="noopener noreferrer" aria-label="تابع رسالة خير على فيسبوك"><b aria-hidden="true">f</b>فيسبوك</a>
          <a className="rk-about-social rk-instagram" href="https://www.instagram.com/hani_aqel/" target="_blank" rel="noopener noreferrer" aria-label="تابع هاني عقل على إنستغرام"><b aria-hidden="true">◎</b>إنستغرام</a>
        </div>
      </div>
      <a className="rk-about-more" href="/about">عن المنصة وميثاقها <span>←</span></a>
    </section>

    <nav className="rk-app-bottom-nav" aria-label="التنقل السريع"><a href="/library/adhkar"><span><BrandIcon name="adhkar"/></span><b>الأذكار</b></a><a href="/prayer-times"><span><BrandIcon name="clock"/></span><b>الصلاة</b></a><a className="is-home" href="/"><span><BrandIcon name="home"/></span><b>الرئيسية</b></a><a href="/library"><span><BrandIcon name="library"/></span><b>المكتبة</b></a><a href="/library/quran"><span><BrandIcon name="quran"/></span><b>القرآن</b></a></nav>
    </div>
    <footer className="rk-footer"><a className="rk-brand" href="/"><img src="/feather-gold.svg" alt="" /><span><b>رسالة خير</b><small>منصة إسلامية شاملة للعلم والمعرفة</small></span></a><div><a href="/about">عن المنصة</a><a href="/privacy">الخصوصية</a><a href="/terms">ميثاقنا</a><a href="/en">English</a></div><small>© {new Date().getFullYear()} رسالة خير · إعداد وإشراف هاني عقل</small></footer>
  </main>;
}
