"use client";

import PrayerTools from "./prayer-tools";
import SalawatWelcome from "./salawat-welcome";
import ReliableRadioPlayer from "./radio-player";

import { useEffect, useState } from "react";

const sections = [
  { id:"library", title:"المكتبة الإسلامية", sub:"كل أبواب القراءة والمعرفة في مكان واحد", href:"/library", image:"https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=900&q=85", tag:"معرفة نافعة" }
];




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
      <a className="rk-side-link is-active" href="/"><span>⌂</span><b>الرئيسية</b></a>
      <a className="rk-side-link" href="/library/quran"><span>۞</span><b>القرآن الكريم</b></a>
      <a className="rk-side-link" href="/radio"><span>♫</span><b>الإذاعات والتلاوات</b></a>
      <a className="rk-side-link" href="/library"><span>▤</span><b>المكتبة</b></a>
      <a className="rk-side-link" href="/library/tafsir"><span>✧</span><b>التفسير</b></a>
      <a className="rk-side-link" href="/library/adhkar"><span>❋</span><b>الأذكار</b></a>
      <a className="rk-side-link" href="/library/hadith"><span>❖</span><b>الحديث الشريف</b></a>
      <a className="rk-side-link" href="/daily-articles"><span>▧</span><b>مقالات اليوم</b></a>
      <a className="rk-side-link" href="/studio"><span>✎</span><b>الاستوديو</b></a>
      <a className="rk-side-link" href="/journey"><span>☼</span><b>رحلتي مع الخير</b></a>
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

    <section className="rk-parent-dua" aria-label="دعاء للوالدين"><span>♡</span><div><b>دعاء للوالدين</b><p>رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا</p></div></section>

    <section className="rk-app-welcome">
      <div className="rk-app-welcome-copy">
        <span className="rk-eyebrow">أهلاً بك في</span>
        <h1>رسالة خير</h1>
        <p>كل ما ينفع قلبك… في مكان واحد</p>
      </div>
      <a className="rk-app-welcome-quran" href="/library/quran"><span>۞</span><b>ابدأ بالقرآن الكريم</b><i>←</i></a>
    </section>

    <section className="rk-app-launcher" aria-labelledby="rk-hub-title">
      <div className="rk-app-launcher-heading"><div><span className="rk-eyebrow">مساحتك الإيمانية</span><h2 id="rk-hub-title">ماذا تريد أن تفتح اليوم؟</h2></div><a href="/library">كل الأقسام ←</a></div>
      <div className="rk-app-launcher-grid">
        <a href="/library/quran" className="rk-app-tile rk-app-tile-featured"><span className="rk-app-tile-icon">۞</span><b>القرآن الكريم</b><small>تلاوة وتدبّر</small></a>
        <a href="/radio" className="rk-app-tile"><span className="rk-app-tile-icon">♫</span><b>الإذاعات</b><small>استمع مباشرة</small></a>
        <a href="/library" className="rk-app-tile"><span className="rk-app-tile-icon">▤</span><b>المكتبة</b><small>كتب ومعرفة</small></a>
        <a href="/library/tafsir" className="rk-app-tile"><span className="rk-app-tile-icon">✧</span><b>التفسير</b><small>فهم وتدبّر</small></a>
        <a href="/library/adhkar" className="rk-app-tile"><span className="rk-app-tile-icon">♡</span><b>الأذكار</b><small>زاد يومك</small></a>
        <a href="/library/hadith" className="rk-app-tile"><span className="rk-app-tile-icon">❖</span><b>الحديث الشريف</b><small>السنة النبوية</small></a>
        <a href="/library/seerah" className="rk-app-tile"><span className="rk-app-tile-icon">☾</span><b>السيرة النبوية</b><small>هدي المصطفى</small></a>
        <a href="/library/prophets" className="rk-app-tile"><span className="rk-app-tile-icon">◇</span><b>قصص الأنبياء</b><small>عبر وقدوات</small></a>
        <a href="/library/companions" className="rk-app-tile"><span className="rk-app-tile-icon">♧</span><b>قصص الصحابة</b><small>نماذج ملهمة</small></a>
        <a href="/studio" className="rk-app-tile"><span className="rk-app-tile-icon">✎</span><b>الاستوديو</b><small>اصنع محتواك</small></a>
        <a href="/daily-articles" className="rk-app-tile"><span className="rk-app-tile-icon">▧</span><b>مقالات اليوم</b><small>كلمة وأثر</small></a>
        <a href="/journey" className="rk-app-tile"><span className="rk-app-tile-icon">☼</span><b>رحلتي مع الخير</b><small>تابع وردك</small></a>
        <a href="/prayer-times" className="rk-app-tile"><span className="rk-app-tile-icon">◷</span><b>مواقيت الصلاة</b><small>صلاتك أولاً</small></a>
        <a href="/radio" className="rk-app-tile"><span className="rk-app-tile-icon">▣</span><b>التلاوات والقرّاء</b><small>أصوات ندية</small></a>
        <a href="/articles" className="rk-app-tile"><span className="rk-app-tile-icon">✧</span><b>أرشيف المقالات</b><small>اقرأ المزيد</small></a>
        <a href="/about" className="rk-app-tile"><span className="rk-app-tile-icon">❀</span><b>عن رسالة خير</b><small>رسالتنا وأثرنا</small></a>
      </div>
    </section>

    <section className="rk-home-radio"><div className="rk-section-heading"><span className="rk-eyebrow">صوت يطمئن القلب</span><h2>استمع إلى إذاعة رسالة خير</h2><p>اختر محطة من المشغل الداخلي واستمع مباشرة.</p></div><ReliableRadioPlayer /><a className="rk-home-radio-more" href="/radio">جميع الإذاعات والتلاوات ←</a></section>\n
    <PrayerTools />

    <section className="rk-article">
      <div className="rk-article-art" aria-hidden="true"><span>☼</span></div>
      <div className="rk-article-copy"><span className="rk-eyebrow">مَقَالُ الْيَوْم</span><h2>{dailyArticle?.title??"كلمة طيبة… وأثر يبقى"}</h2><p>{dailyArticle?.body??"تأملات نافعة وكلمات تضيء يومك. تابع مقالات رسالة خير المتجددة صباحًا ومساءً."}</p><a className="rk-button" href="/daily-articles">اقرأ مقالات اليوم <span>←</span></a></div>
    </section>

    <section className="rk-daily">
      <div><span className="rk-eyebrow">وِرْدُكَ الْيَوْمِي</span><h2>اجعل لسانك عامرًا بذكر الله</h2><p>سُبْحَانَ اللَّهِ وَبِحَمْدِهِ</p><small>اضغط للتسبيح</small></div>
      <div className="rk-counter"><button type="button" onClick={()=>setCount(v=>v+1)} aria-label="زيادة عداد التسبيح">＋</button><strong aria-live="polite">{count}</strong><button type="button" className="rk-reset" onClick={()=>setCount(0)}>إعادة</button></div>
    </section>



    <nav className="rk-app-bottom-nav" aria-label="التنقل السريع"><a href="/library/adhkar"><span>❋</span><b>الأذكار</b></a><a href="/radio"><span>♫</span><b>الصوتيات</b></a><a className="is-home" href="/"><span>⌂</span><b>الرئيسية</b></a><a href="/library"><span>▤</span><b>المكتبة</b></a><a href="/library/quran"><span>۞</span><b>القرآن</b></a></nav>
    </div>
    <footer className="rk-footer"><a className="rk-brand" href="/"><img src="/feather-gold.svg" alt="" /><span><b>رسالة خير</b><small>منصة إسلامية شاملة للعلم والمعرفة</small></span></a><div><a href="/about">عن المنصة</a><a href="/privacy">الخصوصية</a><a href="/terms">ميثاقنا</a><a href="/en">English</a></div><small>© {new Date().getFullYear()} رسالة خير · إعداد وإشراف هاني عقل</small></footer>
  </main>;
}
