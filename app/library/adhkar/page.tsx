"use client";

import { useMemo, useState } from "react";
import seed from "../../../content/library.seed.json";
import { LibraryHeader, LibraryFooter } from "../library-brand";
import "./adhkar.css";
import ShareActions from "../share-actions";

type Occasion = "morning"|"evening"|"other"|"mosque"|"home"|"sleep"|"food"|"distress"|"sickness"|"weather"|"duas"|"quran";
type Item = { id:string; title_ar:string; arabic_text?:string; arabic_morning?:string; arabic_evening?:string; arabic_exit?:string; arabic_if_forgot?:string; narrator_ar?:string; collection?:string; reference?:string; grading?:string; grader?:string; source_url?:string; variant_note?:string; virtue_note?:string; attribution_label_ar?:string; theme_ar?:string; occasions?:string[]; content_type?:string; category_ar?:string; repeat_count?:number|null; };
const adhkar = seed.prophetic_adhkar as Item[];
const duas = seed.general_supplications as Item[];
const quranDuas = seed.quran_references as unknown as {id:string;title_ar:string;theme_ar:string;reference:{surah:number;ayah_start:number;ayah_end:number};source_url:string}[];
const tabs:{id:Occasion;label:string}[]=[
 {id:"morning",label:"الصباح"},{id:"evening",label:"المساء"},{id:"other",label:"متنوعة"},
 {id:"mosque",label:"المسجد"},{id:"home",label:"المنزل"},{id:"sleep",label:"النوم والاستيقاظ"},
 {id:"food",label:"الطعام"},{id:"distress",label:"الكرب والهم"},{id:"sickness",label:"المرض"},
 {id:"weather",label:"الطقس"},{id:"duas",label:"أدعية عامة"},{id:"quran",label:"أدعية قرآنية"}
];
function sourceLabel(item:Item){return [item.collection,item.reference ? "رقم "+item.reference : ""].filter(Boolean).join(" · ");}
function matches(item:Item,tab:Occasion){
 const o=item.occasions||[];
 if(tab==="morning"||tab==="evening") return o.includes(tab);
 if(tab==="mosque") return o.some(x=>x.startsWith("mosque"));
 if(tab==="home") return o.some(x=>x.startsWith("home"));
 if(tab==="sleep") return o.includes("sleep")||o.includes("waking");
 if(tab==="other") return !o.some(x=>["morning","evening","sleep","waking","mosque","mosque_entry","mosque_exit","home_entry","home_exit","food","distress","sickness","weather"].includes(x));
 return o.includes(tab);
}
export default function AdhkarPage(){
 const [tab,setTab]=useState<Occasion>("morning");
 const [query,setQuery]=useState("");
 const [copied,setCopied]=useState("");
 const [counts,setCounts]=useState<Record<string,number>>({});
 const visible=useMemo(()=>{
  const list=tab==="duas"?duas:tab==="quran"?[]:adhkar.filter(item=>matches(item,tab));
  const q=query.trim().toLowerCase();
  return q?list.filter(item=>[item.title_ar,item.arabic_text,item.arabic_morning,item.arabic_evening,item.narrator_ar,item.category_ar,item.collection].filter(Boolean).join(" ").toLowerCase().includes(q)):list;
 },[tab,query]);
 async function copy(id:string,text:string){
  try{await navigator.clipboard.writeText(text);setCopied(id);window.setTimeout(()=>setCopied(""),1800);}
  catch{setCopied("failed");}
 }
 function increment(id:string){setCounts(v=>({...v,[id]:(v[id]||0)+1}));}
 return <main className="library-experience adhkar-page" dir="rtl"><div className="library-wrap">
  <LibraryHeader/>
  <a className="library-back" href="/library">← العودة إلى المكتبة</a>
  <section className="adhkar-hero"><p className="library-kicker">REMEMBRANCE & SUPPLICATIONS</p><h1>الأذكار والأدعية</h1><p>مكتبة موسعة للأذكار النبوية وآثار الصحابة والأدعية القرآنية والعامة، مع بيان المصدر ونوع الرواية.</p><div className="adhkar-hero-note">نفرّق بين الحديث المرفوع وأثر الصحابي والدعاء العام، ولا نضع عدد تكرار إلا بدليل.</div></section>
  <nav className="adhkar-tabs" aria-label="تصنيفات الأذكار">{tabs.map(t=><button key={t.id} className={tab===t.id?"active":""} onClick={()=>{setTab(t.id);setQuery("");}}>{t.label}</button>)}</nav>
  {tab!=="quran"&&<div className="adhkar-search"><input aria-label="ابحث في الأذكار" value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث باسم الذكر أو نصه أو الراوي أو المصدر..." /></div>}
  {tab==="quran"?<section className="adhkar-grid">{quranDuas.map(item=><article className="adhkar-card" key={item.id}><span className="adhkar-label">دعاء من القرآن الكريم</span><h2>{item.title_ar}</h2><p>{item.theme_ar}</p><div className="adhkar-reference">سورة رقم {item.reference.surah} · الآيات {item.reference.ayah_start}{item.reference.ayah_end!==item.reference.ayah_start?"–"+item.reference.ayah_end:""}</div><a className="adhkar-source" href={item.source_url} target="_blank" rel="noreferrer">اقرأ الآية من مصدرها ↗</a></article>)}</section>
  :<section className="adhkar-grid">{visible.map(item=>{const text=tab==="morning"?(item.arabic_morning||item.arabic_text):(tab==="evening"?(item.arabic_evening||item.arabic_text):item.arabic_text);return <article className="adhkar-card" key={item.id}><span className="adhkar-label">{tab==="duas"?"دعاء عام بصياغة تحريرية — ليس حديثًا نبويًا":item.content_type==="companion_athar"?"أثر موقوف على صحابي": "حديث أو ذكر مأثور"}</span><h2>{item.title_ar}</h2>{text&&<p className="adhkar-arabic">{text}</p>}{item.arabic_exit&&<p className="adhkar-arabic">وعند الخروج: {item.arabic_exit}</p>}{item.arabic_if_forgot&&<p className="adhkar-note">إذا نسي التسمية: {item.arabic_if_forgot}</p>}{item.narrator_ar&&<p className="adhkar-meta">الراوي: {item.narrator_ar}</p>}{item.collection&&<p className="adhkar-meta">{sourceLabel(item)} · {item.grading||""}{item.grader?" · "+item.grader:""}</p>}{item.repeat_count&&<p className="adhkar-meta">عدد التكرار الوارد: {item.repeat_count}</p>}{item.variant_note&&<p className="adhkar-note">تنبيه على اختلاف اللفظ: {item.variant_note}</p>}{item.virtue_note&&<p className="adhkar-note">{item.virtue_note}</p>}<div className="adhkar-actions"><button onClick={()=>copy(item.id,text||item.arabic_exit||item.title_ar)}> {copied===item.id?"تم النسخ ✓":copied==="failed"?"تعذر النسخ":"نسخ الذكر"} </button><button onClick={()=>increment(item.id)}>تكرار الذكر · {counts[item.id]||0}</button>{item.source_url&&<a href={item.source_url} target="_blank" rel="noreferrer">المصدر ↗</a>}</div><ShareActions title={item.title_ar} text={text||item.title_ar} compact /></article>})}</section>}
  {tab!=="quran"&&visible.length===0&&<p className="adhkar-guidance">لا توجد نتائج في هذا القسم بهذا البحث حاليًا. ستُضاف المزيد من الروايات بعد التحقق من ألفاظها وتخريجها.</p>}
  <section className="adhkar-guidance"><b>منهج التوثيق</b><p>هذه مكتبة متنامية وليست ادعاءً بحصر جميع ما ورد. تُعرض الروايات مع مصادرها، ويُميّز أثر الصحابي عن الحديث النبوي. بعض الإضافات موسومة بأنها تحتاج مراجعة ثانية قبل اعتمادها النهائي. الأدعية العامة صياغات تحريرية وليست أحاديث، ولا يُنسب شيء للنبي ﷺ أو الصحابة دون مصدر.</p></section>
  <LibraryFooter/>
 </div></main>
}
