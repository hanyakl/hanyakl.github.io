"use client";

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
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={iconPaths[name]||iconPaths.about}/><circle cx="12" cy="12" r="10.2" className="rk-icon-orbit"/></svg>;
}

export default function HomeExperience() {
  const [dailyArticle,setDailyArticle]=useState<{title:string;body:string;category:string}|null>(null);
  const [count,setCount]=useState(0);
  const [countLoaded,setCountLoaded]=useState(false);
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
      <a className="rk-side-link" href="/radio"><span className="rk-side-icon"><BrandIcon name="radio"/></span><b>الإذاعات والتلاوات</b></a>
      <a className="rk-side-link" href="https://quranradio.grok.me" target="_blank" rel="noopener noreferrer"><span className="rk-side-icon"><BrandIcon name="recitation"/></span><b>راديو القرآن</b></a>
      <a className="rk-side-link" href="/library"><span className="rk-side-icon"><BrandIcon name="library"/></span><b>المكتبة</b></a>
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
        <a className="active" href="/">الرئيسية</a><a href="/library/quran">القرآن الكريم</a><a href="/library/tafsir">التفسير</a><a href="/library/seerah">السيرة النبوية</a><a href="/library/prophets">قصص الأنبياء</a><a href="/library">المكتبة</a><a href="/radio">الصوتيات</a><a href="/daily-articles">مقالات اليوم</a><a href="/journey">رحلتي</a>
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

    <section className="rk-app-launcher" aria-labelledby="rk-hub-title">
      <div className="rk-app-launcher-heading"><div><span className="rk-eyebrow">مساحتك الإيمانية</span><h2 id="rk-hub-title">ماذا تريد أن تفتح اليوم؟</h2></div><a href="/library">كل الأقسام ←</a></div>
      <div className="rk-app-launcher-grid">
        <a href="/library/quran" className="rk-app-tile rk-app-tile-featured"><span className="rk-app-tile-icon"><BrandIcon name="quran"/></span><b>القرآن الكريم</b><small>تلاوة وتدبّر</small></a>
        <a href="/radio" className="rk-app-tile"><span className="rk-app-tile-icon"><BrandIcon name="radio"/></span><b>الإذاعات</b><small>استمع مباشرة</small></a>
        <a href="https://quranradio.grok.me" target="_blank" rel="noopener noreferrer" className="rk-app-tile"><span className="rk-app-tile-icon"><BrandIcon name="recitation"/></span><b>راديو القرآن</b><small>إذاعة قرآنية مباشرة</small></a>
        <a href="/library" className="rk-app-tile"><span className="rk-app-tile-icon"><BrandIcon name="library"/></span><b>المكتبة</b><small>كتب ومعرفة</small></a>
        <a href="/library/tafsir" className="rk-app-tile"><span className="rk-app-tile-icon"><BrandIcon name="tafsir"/></span><b>التفسير</b><small>فهم وتدبّر</small></a>
        <a href="/library/adhkar" className="rk-app-tile"><span className="rk-app-tile-icon"><BrandIcon name="adhkar"/></span><b>الأذكار</b><small>زاد يومك</small></a>
        <a href="/library/hadith" className="rk-app-tile"><span className="rk-app-tile-icon"><BrandIcon name="hadith"/></span><b>الحديث الشريف</b><small>السنة النبوية</small></a>
        <a href="/library/seerah" className="rk-app-tile"><span className="rk-app-tile-icon"><BrandIcon name="journey"/></span><b>السيرة النبوية</b><small>هدي المصطفى</small></a>
        <a href="/library/prophets" className="rk-app-tile"><span className="rk-app-tile-icon"><BrandIcon name="about"/></span><b>قصص الأنبياء</b><small>عبر وقدوات</small></a>
        <a href="/library/companions" className="rk-app-tile"><span className="rk-app-tile-icon"><BrandIcon name="heart"/></span><b>قصص الصحابة</b><small>نماذج ملهمة</small></a>
        <a href="/studio" className="rk-app-tile"><span className="rk-app-tile-icon"><BrandIcon name="studio"/></span><b>الاستوديو</b><small>اصنع محتواك</small></a>
        <a href="/daily-articles" className="rk-app-tile"><span className="rk-app-tile-icon"><BrandIcon name="articles"/></span><b>مقالات اليوم</b><small>كلمة وأثر</small></a>
        <a href="/journey" className="rk-app-tile"><span className="rk-app-tile-icon"><BrandIcon name="journey"/></span><b>رحلتي مع الخير</b><small>تابع وردك</small></a>
        <a href="/prayer-times" className="rk-app-tile"><span className="rk-app-tile-icon"><BrandIcon name="clock"/></span><b>مواقيت الصلاة</b><small>صلاتك أولاً</small></a>
        <a href="/radio" className="rk-app-tile"><span className="rk-app-tile-icon"><BrandIcon name="recitation"/></span><b>التلاوات والقرّاء</b><small>أصوات ندية</small></a>
        <a href="/articles" className="rk-app-tile"><span className="rk-app-tile-icon"><BrandIcon name="archive"/></span><b>أرشيف المقالات</b><small>اقرأ المزيد</small></a>
        <a href="/about" className="rk-app-tile"><span className="rk-app-tile-icon"><BrandIcon name="about"/></span><b>عن رسالة خير</b><small>رسالتنا وأثرنا</small></a>
      </div>
    </section>

    <section className="rk-home-radio"><div className="rk-section-heading"><span className="rk-eyebrow">صوت يطمئن القلب</span><h2>استمع إلى إذاعة رسالة خير</h2><p>اختر محطة من المشغل الداخلي واستمع مباشرة.</p></div><ReliableRadioPlayer /><a className="rk-home-radio-more" href="/radio">جميع الإذاعات والتلاوات ←</a></section>

    <section className="rk-home-radio rk-quran-radio-embed" aria-label="راديو القرآن المباشر">
      <div className="rk-section-heading">
        <span className="rk-eyebrow">استماع مباشر</span>
        <h2>راديو القرآن الكريم</h2>
        <p>شغّل إذاعة القرآن من داخل منصة رسالة خير.</p>
      </div>
      <div className="rk-quran-radio-frame">
        <iframe
          src="https://quranradio.grok.me"
          title="مشغل راديو القرآن الكريم"
          loading="lazy"
          allow="autoplay; encrypted-media"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      <a className="rk-home-radio-more" href="https://quranradio.grok.me" target="_blank" rel="noopener noreferrer">فتح راديو القرآن في صفحة مستقلة ←</a>
    </section>\n
    <PrayerTools />

    <section className="rk-article">
      <div className="rk-article-art" aria-hidden="true"><span><BrandIcon name="articles"/></span></div>
      <div className="rk-article-copy"><span className="rk-eyebrow">مَقَالُ الْيَوْم</span><h2>{dailyArticle?.title??"كلمة طيبة… وأثر يبقى"}</h2><p>{dailyArticle?.body??"تأملات نافعة وكلمات تضيء يومك. تابع مقالات رسالة خير المتجددة صباحًا ومساءً."}</p><a className="rk-button" href="/daily-articles">اقرأ مقالات اليوم <span>←</span></a></div>
    </section>

    <section className="rk-daily">
      <div><span className="rk-eyebrow">وِرْدُكَ الْيَوْمِي</span><h2>اجعل لسانك عامرًا بذكر الله</h2><p>سُبْحَانَ اللَّهِ وَبِحَمْدِهِ</p><small>اضغط للتسبيح</small></div>
      <div className="rk-counter"><button type="button" onClick={()=>setCount(v=>v+1)} aria-label="زيادة عداد التسبيح">＋</button><strong aria-live="polite">{count}</strong><button type="button" className="rk-reset" onClick={()=>setCount(0)}>إعادة</button></div>
    </section>



    <nav className="rk-app-bottom-nav" aria-label="التنقل السريع"><a href="/library/adhkar"><span><BrandIcon name="adhkar"/></span><b>الأذكار</b></a><a href="/radio"><span><BrandIcon name="radio"/></span><b>الصوتيات</b></a><a className="is-home" href="/"><span><BrandIcon name="home"/></span><b>الرئيسية</b></a><a href="/library"><span><BrandIcon name="library"/></span><b>المكتبة</b></a><a href="/library/quran"><span><BrandIcon name="quran"/></span><b>القرآن</b></a></nav>
    </div>
    <footer className="rk-footer"><a className="rk-brand" href="/"><img src="/feather-gold.svg" alt="" /><span><b>رسالة خير</b><small>منصة إسلامية شاملة للعلم والمعرفة</small></span></a><div><a href="/about">عن المنصة</a><a href="/privacy">الخصوصية</a><a href="/terms">ميثاقنا</a><a href="/en">English</a></div><small>© {new Date().getFullYear()} رسالة خير · إعداد وإشراف هاني عقل</small></footer>
  </main>;
}
