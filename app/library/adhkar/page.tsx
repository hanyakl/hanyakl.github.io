"use client";

import { useMemo, useState } from "react";
import seed from "../../../content/library.seed.json";
import { LibraryHeader, LibraryFooter } from "../library-brand";
import "./adhkar.css";
import ShareActions from "../share-actions";

type Item = { id:string; occasion?:string; repeat_note?:string; title_ar:string; arabic_text?:string; arabic_morning?:string; arabic_evening?:string; narrator_ar?:string; collection?:string; reference?:string; grading?:string; grader?:string; source_url?:string; variant_note?:string; virtue_note?:string; attribution_label_ar?:string; theme_ar?:string; source_url_q?:string; reference_q?:{surah:number;ayah_start:number;ayah_end:number}; };
const adhkar = seed.prophetic_adhkar as Item[];
const duas = seed.general_supplications as Item[];
const quranDuas = seed.quran_references as unknown as {id:string;title_ar:string;theme_ar:string;reference:{surah:number;ayah_start:number;ayah_end:number};source_url:string}[];

function sourceLabel(item:Item){return [item.collection,item.reference ? "رقم "+item.reference : ""].filter(Boolean).join(" · ");}

export default function AdhkarPage(){
 const [tab,setTab]=useState<"morning"|"evening"|"waking"|"toilet"|"wudu"|"mosque"|"food"|"sleep"|"travel"|"duas"|"quran">("morning");
 const [copied,setCopied]=useState("");
 const [counts,setCounts]=useState<Record<string,number>>({});
 const visible=useMemo(()=>tab==="duas"?duas:tab==="quran"?quranDuas:tab==="morning"?adhkar.filter(x=>x.arabic_morning):tab==="evening"?adhkar.filter(x=>x.arabic_evening):adhkar.filter(x=>x.occasion===tab),[tab]);
 async function copy(id:string,text:string){
  try{await navigator.clipboard.writeText(text);setCopied(id);window.setTimeout(()=>setCopied(""),1800);}
  catch{setCopied("failed");}
 }
 function increment(id:string){setCounts(v=>({...v,[id]:(v[id]||0)+1}));}
 return <main className="library-experience adhkar-page" dir="rtl"><div className="library-wrap">
  <LibraryHeader/>
  <a className="library-back" href="/library">← العودة إلى المكتبة</a>
  <section className="adhkar-hero"><p className="library-kicker">REMEMBRANCE & SUPPLICATIONS</p><h1>الأذكار والأدعية</h1><p>مساحة يومية للذكر والدعاء، مع التفريق بين الذكر المأثور والدعاء القرآني والدعاء العام.</p><div className="adhkar-hero-note">نذكر المصدر بجوار النص، ولا ننسب دعاءً إلى النبي ﷺ دون دليل.</div></section>
  <nav className="adhkar-tabs" aria-label="تصنيفات الأذكار">
   <button className={tab==="morning"?"active":""} onClick={()=>setTab("morning")}>أذكار الصباح</button>
   <button className={tab==="evening"?"active":""} onClick={()=>setTab("evening")}>أذكار المساء</button>
   <button className={tab==="duas"?"active":""} onClick={()=>setTab("duas")}>أدعية عامة</button>
   <button className={tab==="waking"?"active":""} onClick={()=>setTab("waking")}>الاستيقاظ</button>\n   <button className={tab==="toilet"?"active":""} onClick={()=>setTab("toilet")}>الخلاء</button>\n   <button className={tab==="wudu"?"active":""} onClick={()=>setTab("wudu")}>الوضوء</button>\n   <button className={tab==="mosque"?"active":""} onClick={()=>setTab("mosque")}>المسجد</button>\n   <button className={tab==="food"?"active":""} onClick={()=>setTab("food")}>الطعام</button>\n   <button className={tab==="sleep"?"active":""} onClick={()=>setTab("sleep")}>النوم</button>\n   <button className={tab==="travel"?"active":""} onClick={()=>setTab("travel")}>السفر</button>\n   <button className={tab==="quran"?"active":""} onClick={()=>setTab("quran")}>أدعية قرآنية</button>
  </nav>
  {tab==="quran"?<section className="adhkar-grid">{quranDuas.map(item=><article className="adhkar-card" key={item.id}><span className="adhkar-label">دعاء من القرآن الكريم</span><h2>{item.title_ar}</h2><p>{item.theme_ar}</p><div className="adhkar-reference">سورة رقم {item.reference.surah} · الآيات {item.reference.ayah_start}{item.reference.ayah_end!==item.reference.ayah_start?"–"+item.reference.ayah_end:""}</div><a className="adhkar-source" href={item.source_url} target="_blank" rel="noreferrer">اقرأ الآية من مصدرها ↗</a></article>)}</section>
  :<section className="adhkar-grid">{visible.map((item:any)=>{const text=tab==="morning"?(item.arabic_morning||item.arabic_text):(tab==="evening"?(item.arabic_evening||item.arabic_text):item.arabic_text);return <article className="adhkar-card" key={item.id}><span className="adhkar-label">{tab==="duas"?"دعاء عام بصياغة تحريرية — ليس حديثًا نبويًا":"ذكر مأثور"}</span><h2>{item.title_ar}</h2><p className="adhkar-arabic">{text}</p>{item.narrator_ar&&<p className="adhkar-meta">الراوي: {item.narrator_ar}</p>}{item.collection&&<p className="adhkar-meta">{sourceLabel(item)} · {item.grading||""}{item.grader?" · "+item.grader:""}</p>}{item.repeat_count&&<p className="adhkar-meta">التكرار الوارد في الرواية: {item.repeat_count}</p>}{item.repeat_note&&<p className="adhkar-meta">التكرار الوارد: {item.repeat_note}</p>}{item.variant_note&&<p className="adhkar-note">تنبيه على اختلاف اللفظ: {item.variant_note}</p>}{item.virtue_note&&<p className="adhkar-note">{item.virtue_note}</p>}<div className="adhkar-actions"><button onClick={()=>copy(item.id,text)}> {copied===item.id?"تم النسخ ✓":copied==="failed"?"تعذر النسخ":"نسخ الدعاء"} </button><button onClick={()=>increment(item.id)}>تكرار الذكر · {counts[item.id]||0}</button>{item.source_url&&<a href={item.source_url} target="_blank" rel="noreferrer">المصدر ↗</a>}</div><ShareActions title={item.title_ar} text={text||item.title_ar} compact /></article>})}</section>}
  <section className="adhkar-guidance"><b>تنبيه مهم</b><p>لا نضع عدد تكرار إلا إذا ورد في المصدر. الأدعية العامة هنا صياغات تحريرية وليست أحاديث نبوية. أما الأدعية القرآنية فنحيلك إلى نص الآية من مصدرها حتى لا ننقل نص القرآن من نسخة غير معتمدة.</p></section>
  <LibraryFooter/>
 </div></main>
}
