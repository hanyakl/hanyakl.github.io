"use client";

import { useMemo, useState } from "react";

type Visual = { id:string; title:string; category:string; description:string; kind:"youtube"|"collection"; videoId?:string; url:string; source:string; badge:string };

const visuals:Visual[] = [
  {id:"seerah-mustafa-hosny",title:"السيرة النبوية كاملة",category:"السيرة النبوية",description:"عرض مرئي متصل للسيرة النبوية من الميلاد حتى الوفاة، من قناة مصطفى حسني الرسمية الموثقة.",kind:"youtube",videoId:"RZEeGyUR6es",url:"https://www.youtube.com/watch?v=RZEeGyUR6es",source:"قناة مصطفى حسني الرسمية",badge:"تشغيل داخل المنصة"},
  {id:"yaqeen-watch",title:"مكتبة يقين المرئية",category:"محاضرات ودروس",description:"مكتبة مجانية واسعة تضم دروسًا ومحاضرات وسلاسل في القرآن والحديث والتاريخ والتزكية، مع صفحة مشاهدة وفهرسة للمحتوى.",kind:"collection",url:"https://yaqeeninstitute.org/watch",source:"Yaqeen Institute",badge:"مكتبة خارجية موثوقة"},
  {id:"al-turath",title:"أفلام التراث والوثائقيات",category:"وثائقيات وتاريخ",description:"أفلام المؤسسة ولقاءاتها ومحاضراتها وتغطياتها المرئية في التاريخ والتراث.",kind:"collection",url:"https://al-turath.org/ar/visual-channel",source:"منصة التراث المرئية",badge:"قناة مرئية"},
  {id:"islamic-encyclopedia",title:"الموسوعة الإسلامية المرئية",category:"السيرة النبوية",description:"قناة تقدم أفلامًا وثائقية وقصصًا عن السيرة والأنبياء والصحابة والتاريخ الإسلامي.",kind:"collection",url:"https://www.youtube.com/@musislamic",source:"قناة الموسوعة الإسلامية",badge:"قناة يوتيوب"},
  {id:"aljazeera-doc",title:"الجزيرة الوثائقية",category:"وثائقيات وتاريخ",description:"أفلام وبرامج وثائقية تاريخية وثقافية متنوعة؛ اختر المواد ذات الصلة بالمعرفة والتاريخ الإسلامي.",kind:"collection",url:"https://www.youtube.com/user/aljazeeradoc/playlists",source:"قناة الجزيرة الوثائقية",badge:"قوائم تشغيل"},
];

const categories=["الكل","السيرة النبوية","وثائقيات وتاريخ","محاضرات ودروس"];

export default function VisualsClient(){
  const [category,setCategory]=useState("الكل");
  const [query,setQuery]=useState("");
  const [active,setActive]=useState(visuals[0]);
  const filtered=useMemo(()=>visuals.filter(v=>(category==="الكل"||v.category===category)&&((v.title+" "+v.description+" "+v.source).toLowerCase().includes(query.trim().toLowerCase()))),[category,query]);
  function choose(v:Visual){setActive(v);if(v.kind==="youtube")window.scrollTo({top:0,behavior:"smooth"});}
  return <main className="rk-visuals" dir="rtl">
    <header className="rk-visuals-header"><a href="/" className="rk-visuals-brand"><img src="/feather-gold.svg" alt=""/><span><b>رسالة خير</b><small>المكتبة المرئية</small></span></a><nav><a href="/">الرئيسية</a><a href="/library">المكتبة</a><a href="/academy">الأكاديمية</a></nav></header>
    <section className="rk-visuals-hero"><span className="rk-visuals-kicker">مَعْرِفَةٌ تُشاهَدُ وَأَثَرٌ يَبْقَى</span><h1>المرئيات</h1><p>مكتبة مرئية للعلم والسيرة والتاريخ والمحاضرات النافعة، بمصادر واضحة وتشغيل يحترم حقوق أصحاب المحتوى.</p><div className="rk-visuals-stats"><span><b>{visuals.length}</b> مصادر مرئية مدرجة</span><span><b>1</b> مادة متاحة للتشغيل المضمّن حاليًا</span></div></section>
    <section className="rk-visuals-player-section" aria-label="مشغل المرئيات">
      <div className="rk-visuals-section-title"><span>المشاهدة الآن</span><h2>{active.title}</h2></div>
      {active.kind==="youtube"&&active.videoId?<div className="rk-visuals-player"><iframe key={active.videoId} src={`https://www.youtube-nocookie.com/embed/${active.videoId}?rel=0`} title={active.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen loading="lazy"/></div>:<div className="rk-visuals-external"><span>↗</span><b>هذا المحتوى متاح عبر مصدره الأصلي</b><p>نفتح المصدر الرسمي بدل عرض مشغّل قد لا يسمح بالتضمين.</p><a href={active.url} target="_blank" rel="noreferrer">افتح المكتبة المرئية <i>↗</i></a></div>}
      <div className="rk-visuals-now"><div><span>{active.badge}</span><h3>{active.title}</h3><p>{active.description}</p><small>المصدر: {active.source}</small></div><a href={active.url} target="_blank" rel="noreferrer">صفحة المصدر ↗</a></div>
    </section>
    <section className="rk-visuals-library">
      <div className="rk-visuals-section-title"><span>اكتشف المحتوى</span><h2>مكتبة رسالة خير المرئية</h2><p>اختر تصنيفًا أو ابحث عن موضوع.</p></div>
      <label className="rk-visuals-search"><span>بحث في المرئيات</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="اكتب اسم السلسلة أو الموضوع أو المصدر…"/></label>
      <div className="rk-visuals-filters">{categories.map(c=><button type="button" key={c} onClick={()=>setCategory(c)} className={category===c?"active":""}>{c}</button>)}</div>
      <div className="rk-visuals-grid">{filtered.map(v=><article className={"rk-visual-card"+(active.id===v.id?" is-active":"")} key={v.id}><div className="rk-visual-card-top"><span>✦</span><small>{v.category}</small></div><div className="rk-visual-card-copy"><label>{v.badge}</label><h3>{v.title}</h3><p>{v.description}</p><small>المصدر: {v.source}</small><div className="rk-visual-card-actions"><button type="button" onClick={()=>choose(v)}>{v.kind==="youtube"?"شاهد الآن":"عرض التفاصيل"}</button><a href={v.url} target="_blank" rel="noreferrer">المصدر الأصلي ↗</a></div></div></article>)}</div>
      {filtered.length===0&&<p className="rk-visuals-empty">لا توجد نتائج مطابقة. جرّب كلمة بحث أخرى.</p>}
    </section>
    <footer className="rk-visuals-footer"><span>رسالة خير · المرئيات النافعة</span><span>نحترم حقوق النشر، والمشاهدة من المصادر الأصلية.</span></footer>
  </main>;
}
