"use client";

import "./hadith-reader.css";
import {useEffect,useMemo,useState} from "react";
import Link from "next/link";
import {LibraryHeader,LibraryFooter} from "../library-brand";

type Collection={id:string;name:string;english:string;total?:number;served?:number};
type Hadith={book?:string;number?:number;reference?:string;arabic?:string;chapter?:{title?:string;number?:number};grade?:{label?:string;grader?:string;basis?:string};confirmed_in_sources?:number;status?:string;canonical?:string;source?:{name?:string;edition?:string};licence?:{arabic_text?:{name?:string}}};
const API="https://sahih-al-bukhari.com/api/v1";
const COLLECTIONS:Collection[]=[
{id:"bukhari",name:"صحيح البخاري",english:"Sahih al-Bukhari"},
{id:"muslim",name:"صحيح مسلم",english:"Sahih Muslim"},
{id:"abudawud",name:"سنن أبي داود",english:"Sunan Abi Dawud"},
{id:"tirmidhi",name:"جامع الترمذي",english:"Jami' at-Tirmidhi"},
{id:"nasai",name:"سنن النسائي",english:"Sunan an-Nasa'i"},
{id:"ibnmajah",name:"سنن ابن ماجه",english:"Sunan Ibn Majah"}
];
export default function HadithReader(){
 const [counts,setCounts]=useState<Record<string,{total:number;served:number}>>({});
 const [book,setBook]=useState("bukhari");
 const [number,setNumber]=useState("1");
 const [hadith,setHadith]=useState<Hadith|null>(null);
 const [query,setQuery]=useState("");
 const [results,setResults]=useState<Hadith[]>([]);
 const [loading,setLoading]=useState(false);
 const [searching,setSearching]=useState(false);
 const [error,setError]=useState("");
 const [searchError,setSearchError]=useState("");
 useEffect(()=>{let live=true;fetch(API+"/books").then(r=>{if(!r.ok)throw new Error("تعذر تحميل فهرس الكتب");return r.json()}).then(data=>{
  if(!live)return;const rows=Array.isArray(data)?data:(data.books||data.data||[]);
  const next:Record<string,{total:number;served:number}>={};
  for(const item of rows){const id=item.id||item.slug||item.book;if(id)next[id]={total:Number(item.total??item.total_hadiths??item.count??0),served:Number(item.served??item.api_count??item.available??0)};}
  setCounts(next);
 }).catch(()=>{});return()=>{live=false}},[]);
 const selected=COLLECTIONS.find(x=>x.id===book)||COLLECTIONS[0];
 const loadHadith=async(id=book,n=number)=>{setLoading(true);setError("");setHadith(null);try{const response=await fetch(API+"/hadith/"+id+"/"+encodeURIComponent(n));const data=await response.json();if(!response.ok)throw new Error(data?.error?.message||"لم يتوفر هذا الرقم في النص المتاح من المصدر.");if(data.status==="under_review")setError("تنبيه: هذه الرواية معلّمة للمراجعة في المصدر.");setHadith(data);setNumber(String(data.number??n));}catch(e){setError(e instanceof Error?e.message:"تعذر تحميل الحديث.");}finally{setLoading(false)}};
 useEffect(()=>{loadHadith(book,"1")},[book]);
 const search=async()=>{if(!query.trim())return;setSearching(true);setSearchError("");setResults([]);try{const response=await fetch(API+"/search?q="+encodeURIComponent(query.trim())+"&book="+book+"&limit=30");const data=await response.json();if(!response.ok)throw new Error(data?.error?.message||"تعذر تنفيذ البحث");const rows=Array.isArray(data)?data:(data.results||data.hadiths||data.items||data.data||[]);setResults(rows);if(!rows.length)setSearchError("لا توجد نتائج مطابقة في هذا الكتاب.");}catch(e){setSearchError(e instanceof Error?e.message:"تعذر البحث الآن.");}finally{setSearching(false)}};
 const total=counts[book]?.total,served=counts[book]?.served;
 const go=(n:number)=>{if(n>0)loadHadith(book,String(n))};
 return <main className="library-experience"><div className="library-wrap"><LibraryHeader/>
 <Link className="library-back" href="/library">← العودة إلى المكتبة</Link>
 <section className="detail-hero hadith-hero"><div className="detail-copy"><p className="library-kicker">THE PROPHETIC HADITH COLLECTION</p><h1>موسوعة كتب الحديث</h1><h2>السنة النبوية بين يديك</h2><p>تصفّح الكتب الستة، واقرأ نص الحديث مع رقمه وبابه وبيانات درجته ومصدره كما يوردها المصدر.</p><span className="detail-ornament">✦ ━━━━━━━━━</span></div><div className="detail-image"/></section>
 <section className="detail-body"><div className="detail-main"><p className="library-kicker">SEARCH & READ</p><h2>اختر الكتاب وابحث أو انتقل برقم الحديث</h2>
 <div className="hadith-controls"><label className="tafsir-field">مجموعة الحديث<select className="library-search-input" value={book} onChange={e=>setBook(e.target.value)}>{COLLECTIONS.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select></label><label className="tafsir-field">رقم الحديث<input className="library-search-input" inputMode="decimal" value={number} onChange={e=>setNumber(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")loadHadith(book,number)}}/></label><button className="hadith-gold-button" onClick={()=>loadHadith(book,number)}>اعرض الحديث</button></div>
 <div className="hadith-search"><label className="tafsir-field" htmlFor="hadith-search-input">ابحث في نصوص الكتاب</label><div className="hadith-search-row"><input id="hadith-search-input" className="library-search-input" value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")search()}} placeholder="اكتب كلمة أو عبارة من الحديث"/><button className="hadith-gold-button" onClick={search} disabled={searching}>{searching?"جارٍ البحث…":"بحث"}</button></div></div>
 <div className="hadith-book-stats"><b>{selected.name}</b><span>{served?served.toLocaleString("ar-EG")+" نص متاح": "النصوص تُحمّل من المصدر مباشرة"}</span>{total>0&&<small>إجمالي السجلات في الفهرس: {total.toLocaleString("ar-EG")}</small>}</div>
 <div className="hadith-reading" aria-live="polite">{loading&&<p className="tafsir-message">جارٍ تحميل الحديث من المصدر…</p>}{error&&<p className="tafsir-error">{error}</p>}
 {hadith&&<article><div className="hadith-meta"><span>{hadith.reference||selected.name+" · "+hadith.number}</span>{hadith.chapter?.title&&<span>{hadith.chapter.title}</span>}</div><p className="hadith-arabic" dir="rtl">{hadith.arabic||"لم يُرجع المصدر نصًا عربيًا لهذا السجل."}</p><div className="hadith-grade"><span>الدرجة: <b>{hadith.grade?.label||"لم تذكر"}</b></span>{hadith.grade?.grader&&<span>الحكم منسوب إلى: {hadith.grade.grader}</span>}{typeof hadith.confirmed_in_sources==="number"&&<span>مطابقة مصادر خارجية: {hadith.confirmed_in_sources}</span>}</div><div className="hadith-navigation"><button onClick={()=>go(Number(number)-1)} disabled={Number(number)<=1}>الحديث السابق</button><button onClick={()=>go(Number(number)+1)}>الحديث التالي</button></div>{hadith.canonical&&<a className="hadith-source-link" href={hadith.canonical} target="_blank" rel="noreferrer">صفحة الحديث في المصدر الأصلي ↗</a>}</article>}
 </div>
 {searchError&&<p className="tafsir-message">{searchError}</p>}{results.length>0&&<div className="hadith-results"><h3>نتائج البحث ({results.length})</h3>{results.map((item,i)=><button key={(item.number||i)+"-"+i} className="hadith-result" onClick={()=>{setNumber(String(item.number||1));loadHadith(book,String(item.number||1));window.scrollTo({top:0,behavior:"smooth"})}}><b>{item.reference||"حديث رقم "+item.number}</b><span>{item.arabic||""}</span></button>)}</div>}
 <div className="tafsir-attribution"><b>المصدر والتوثيق وحقوق النص</b><p>النص العربي يُجلب من Hadith API، ويعرض المصدر بيانات الطبعة والرقم والدرجة عند توفرها. وفق بيان المصدر، توجد سجلات غير متاحة بسبب الترخيص أو عدم اكتمال توثيق النص؛ لذلك لا تُستبدل بنصوص مجهولة ولا يُدّعى اكتمال ما لم يقدمه المصدر.</p><a href="https://sahih-al-bukhari.com/api/" target="_blank" rel="noreferrer">توثيق واجهة الحديث ومصادرها ↗</a></div>
 </div><aside className="detail-aside"><span>✦</span><h3>أمانة الحديث</h3><p>نعرض الرواية مع مرجعها، ولا نخلط بين درجة الحديث وعدد المصادر التي طابقت نصه.</p><small>قد تختلف أحكام المحدّثين على بعض روايات السنن؛ لذلك ننقل اسم من نُسب إليه الحكم كما في المصدر، ولا نصدر حكمًا من عندنا.</small></aside></section><LibraryFooter/></div></main>;
}
