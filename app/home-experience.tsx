"use client";

import { useEffect, useState } from "react";

const sections = [
  { id:"library", title:"المكتبة الإسلامية", sub:"كل أبواب القراءة والمعرفة في مكان واحد", href:"/library", image:"https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=900&q=85", tag:"معرفة نافعة" }
];




const nestedSections = [
{id:"audio",title:"الصوتيات",icon:"audio",desc:"استمع وتعلّم",links:[["إذاعة القرآن الكريم","/radio"],["التلاوات والقرّاء","/radio"],["التفسير والدروس المسموعة","/radio"],["كل الإذاعات والقنوات","/radio"]]},
{id:"quran",title:"القرآن الكريم",icon:"quran",desc:"تلاوة وتدبّر",links:[["المصحف الشريف","/library/quran"],["التفسير","/library/tafsir"],["القراء والتلاوات","/radio"]]},
{id:"adhkar",title:"الأذكار والأدعية",icon:"heart",desc:"زاد يومك",links:[["أذكار الصباح والمساء","/library/adhkar"],["الأدعية","/library/adhkar"],["أذكار المناسبات","/library/adhkar"]]},
{id:"hadith",title:"الحديث النبوي",icon:"book",desc:"السنة ومصادرها",links:[["كتب الحديث","/library/hadith"],["الأحاديث والأبواب","/library/hadith"]]},
{id:"stories",title:"القصص والسيرة",icon:"spark",desc:"عبر وقدوات",links:[["قصص الأنبياء","/library/prophets"],["السيرة النبوية","/library/seerah"],["قصص الصحابة","/library/companions"]]},
{id:"library",title:"المكتبة الإسلامية",icon:"library",desc:"المعرفة النافعة",links:[["جميع أبواب المكتبة","/library"],["كتب التفسير","/library/tafsir"],["كتب الحديث","/library/hadith"]]},
{id:"daily",title:"مقالات اليوم",icon:"edit",desc:"كلمة وأثر",links:[["مقالات اليوم","/daily-articles"],["أرشيف المقالات","/articles"]]},
{id:"journey",title:"رحلتي مع الخير",icon:"sun",desc:"تابع أثرك",links:[["افتح رحلتي","/journey"]]}
];

export default function HomeExperience() {
  const [dailyArticle,setDailyArticle]=useState<{title:string;body:string;category:string}|null>(null);
  const [count,setCount]=useState(0);
  const [countLoaded,setCountLoaded]=useState(false);
  const [activeHub,setActiveHub]=useState("audio");
  const activeHubSection=nestedSections.find(section=>section.id===activeHub)??nestedSections[0];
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
  return <main className="rk-home" dir="rtl" id="main-content"><a className="rk-skip-link" href="#rk-hub-title">انتقل إلى أقسام المنصة</a>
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

    <section className="rk-hero">
      <div className="rk-hero-image" aria-hidden="true" />
      <div className="rk-hero-overlay" />
      <div className="rk-hero-copy">
        <span className="rk-eyebrow">مَعْرِفَةٌ · هِدَايَةٌ · حَيَاةٌ أَفْضَل</span>
        <h1>رسالة خير</h1>
        <p className="rk-hero-lead">منصة إسلامية شاملة للقرآن الكريم والسنة النبوية، وقصص الأنبياء والتفسير والمكتبة النافعة.</p>
        <p className="rk-author-credit">إعداد وإشراف <strong>هاني عقل</strong></p>
        <div className="rk-ornament">✧ ───────── ✧</div>
        <div className="rk-hero-actions"><a className="rk-button" href="/library">اكتشف المكتبة <span>←</span></a><a className="rk-button rk-button-outline" href="/library/quran">ابدأ بالقرآن الكريم</a><a className="rk-button rk-button-outline" href="/studio">استوديو المحتوى</a></div>
      </div>
    </section>

    <section className="rk-section rk-main-sections">
      <div className="rk-section-heading"><span className="rk-eyebrow">مَكْتَبَةُ الْمَعْرِفَة</span><h2>كل أبواب العلم في مكان واحد</h2><p>القرآن والتفسير والسيرة والحديث والقصص والأذكار، في مكتبة واحدة منظمة.</p></div>
      <div className="rk-feature-grid rk-library-gateway">
        <a className="rk-feature-card" href="/library">
          <div className="rk-feature-image" style={{backgroundImage:"linear-gradient(0deg,rgba(4,4,4,.94),rgba(4,4,4,.04) 88%),url("+sections[0].image+")"}} />
          <div className="rk-feature-content"><span>مكتبة واحدة · أبواب متعددة</span><h3>المكتبة الإسلامية</h3><p>اختر القسم الذي تريده من داخل المكتبة دون تكرار البطاقات على الرئيسية.</p><b>استكشف المكتبة <i>←</i></b></div>
        </a>
      </div>
    </section>

    <section className="rk-nested-hub" aria-labelledby="rk-hub-title">
<div className="rk-section-heading"><span className="rk-eyebrow">أَبْوَابُ رِسَالَةِ خَيْر</span><h2 id="rk-hub-title">اختر بابك… وافتح ما بداخله</h2><p>أيقونات واضحة على طريقة التطبيقات الإسلامية، وكل باب يفتح محتواه الداخلي بسهولة.</p></div>
<div className="rk-hub-icons" role="group" aria-label="الأقسام الرئيسية">{nestedSections.map(section=><button type="button" aria-pressed={activeHub===section.id} className={activeHub===section.id?"active":""} key={section.id} onClick={()=>setActiveHub(section.id)}><span className="rk-hub-icon"><HubIcon name={section.icon}/></span><b>{section.title}</b><small>{section.desc}</small></button>)}</div>
<div className="rk-hub-panel" aria-live="polite"><div><span className="rk-eyebrow">داخل القسم</span><h3>{activeHubSection.title}</h3><p>اختر القسم الفرعي الذي تريد فتحه.</p></div><div className="rk-hub-subitems">{activeHubSection.links.map(([title,href])=><a href={href} key={title}>{title}<span>←</span></a>)}</div></div></section>

    <section className="rk-article">
      <div className="rk-article-art" aria-hidden="true"><span>☼</span></div>
      <div className="rk-article-copy"><span className="rk-eyebrow">مَقَالُ الْيَوْم</span><h2>{dailyArticle?.title??"كلمة طيبة… وأثر يبقى"}</h2><p>{dailyArticle?.body??"تأملات نافعة وكلمات تضيء يومك. تابع مقالات رسالة خير المتجددة صباحًا ومساءً."}</p><a className="rk-button" href="/daily-articles">اقرأ مقالات اليوم <span>←</span></a></div>
    </section>

    <section className="rk-daily">
      <div><span className="rk-eyebrow">وِرْدُكَ الْيَوْمِي</span><h2>اجعل لسانك عامرًا بذكر الله</h2><p>سُبْحَانَ اللَّهِ وَبِحَمْدِهِ</p><small>اضغط للتسبيح</small></div>
      <div className="rk-counter"><button type="button" onClick={()=>setCount(v=>v+1)} aria-label="زيادة عداد التسبيح">＋</button><strong aria-live="polite">{count}</strong><button type="button" className="rk-reset" onClick={()=>setCount(0)}>إعادة</button></div>
    </section>



    <footer className="rk-footer"><a className="rk-brand" href="/"><img src="/feather-gold.svg" alt="" /><span><b>رسالة خير</b><small>منصة إسلامية شاملة للعلم والمعرفة</small></span></a><div><a href="/about">عن المنصة</a><a href="/privacy">الخصوصية</a><a href="/terms">ميثاقنا</a><a href="/en">English</a></div><small>© {new Date().getFullYear()} رسالة خير · إعداد وإشراف هاني عقل</small></footer>
  </main>;
}
