"use client";
import "./tafsir-reader.css";
import Link from "next/link";
import {useEffect,useState} from "react";
import {LibraryHeader,LibraryFooter} from "../library-brand";

type Edition={identifier:string;language:string;name:string;englishName?:string;type:string};
type Surah={number:number;name:string;englishName:string;numberOfAyahs:number};
type Ayah={number:number;numberInSurah:number;text:string};
const API="https://api.alquran.cloud/v1";

export default function TafsirReader(){
 const [books,setBooks]=useState<Edition[]>([]);
 const [surahs,setSurahs]=useState<Surah[]>([]);
 const [book,setBook]=useState("");
 const [surah,setSurah]=useState("1");
 const [ayahs,setAyahs]=useState<Ayah[]>([]);
 const [query,setQuery]=useState("");
 const [busy,setBusy]=useState(true);
 const [reading,setReading]=useState(false);
 const [error,setError]=useState("");
 useEffect(()=>{
  let live=true;
  Promise.all([
   fetch(API+"/edition/type/tafsir?format=text&language=ar").then(r=>{if(!r.ok)throw Error("تعذر جلب فهرس الكتب");return r.json()}),
   fetch(API+"/surah").then(r=>{if(!r.ok)throw Error("تعذر جلب فهرس السور");return r.json()})
  ]).then(([b,s])=>{
   if(!live)return;
   const list=(b.data||[]).filter((x:Edition)=>x.identifier&&x.language==="ar"&&x.type==="tafsir");
   setBooks(list);setSurahs(s.data||[]);
   if(list.length)setBook(list[0].identifier);else setError("لا توجد كتب تفسير عربية متاحة في المصدر حاليًا.");
  }).catch(e=>{if(live)setError(e.message||"تعذر تحميل الفهرس");}).finally(()=>{if(live)setBusy(false)});
  return()=>{live=false};
 },[]);
 useEffect(()=>{
  if(!book||!surah)return;
  let live=true;setReading(true);setError("");setAyahs([]);
  fetch(API+`/surah/${surah}/${encodeURIComponent(book)}`).then(r=>{if(!r.ok)throw Error("تعذر تحميل نص السورة");return r.json()})
   .then(r=>{if(live){setAyahs(r.data?.ayahs||[]);if(!r.data?.ayahs?.length)setError("لا يتوفر نص لهذه السورة في الطبعة المختارة.");}})
   .catch(e=>{if(live)setError(e.message||"حدث خطأ أثناء القراءة");}).finally(()=>{if(live)setReading(false)});
  return()=>{live=false};
 },[book,surah]);
 const filtered=books.filter(x=>(x.name+" "+(x.englishName||"")+" "+x.identifier).toLowerCase().includes(query.trim().toLowerCase()));
 const selected=books.find(x=>x.identifier===book);
 const current=surahs.find(x=>String(x.number)===surah);
 return <main className="library-experience"><div className="library-wrap"><LibraryHeader/><Link className="library-back" href="/library">← العودة إلى المكتبة</Link>
 <section className="detail-hero"><div className="detail-copy"><p className="library-kicker">THE COMPLETE TAFSIR LIBRARY</p><h1>مكتبة كتب التفسير</h1><h2>اقرأ التفسير من مصدره، سورةً سورة</h2><p>فهرس تفاعلي للطبعات العربية المتاحة، مع عرض نص التفسير للسورة المختارة وبيانات الكتاب.</p><span className="detail-ornament">✦ ━━━━━━━━━</span></div><div className="detail-image" style={{backgroundImage:"linear-gradient(90deg,rgba(9,8,7,.05),rgba(9,8,7,.1)),url(https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=1400&q=85)"}}/></section>
 <section className="detail-body"><div className="detail-main"><p className="library-kicker">BROWSE THE ORIGINAL TEXT</p><h2>اختر كتاب التفسير والسورة</h2>
 <div className="tafsir-controls"><label className="tafsir-field">ابحث عن كتاب<input className="library-search-input" value={query} onChange={e=>setQuery(e.target.value)} placeholder="اسم الكتاب أو المؤلف"/></label>
 <label className="tafsir-field">كتاب التفسير<select className="library-search-input" value={book} onChange={e=>setBook(e.target.value)} disabled={busy||!filtered.length}>{filtered.map(x=><option key={x.identifier} value={x.identifier}>{x.name}</option>)}</select></label>
 <label className="tafsir-field">السورة<select className="library-search-input" value={surah} onChange={e=>setSurah(e.target.value)}>{surahs.map(x=><option key={x.number} value={x.number}>{x.number}. {x.name} — {x.englishName}</option>)}</select></label></div>
 <div className="tafsir-reader"><header className="tafsir-reader-heading"><div><span className="library-kicker">READING NOW</span><h2>{selected?.name||"فهرس كتب التفسير"}</h2><p>{current?.name||"اختر سورة"}{current?` · ${current.numberOfAyahs} آية`:""}</p></div><span className="tafsir-source-mark">۞</span></header>
 {busy&&<p className="tafsir-message">جارٍ تحميل فهرس كتب التفسير…</p>}{reading&&<p className="tafsir-message">جارٍ تحميل نص السورة…</p>}{error&&<p className="tafsir-error" role="status">{error}</p>}
 {!reading&&ayahs.length>0&&<div className="tafsir-ayah-list">{ayahs.map(a=><article className="tafsir-ayah" key={a.number}><span className="tafsir-ayah-number">الآية {a.numberInSurah}</span><p>{a.text}</p></article>)}</div>}
 <footer className="tafsir-attribution"><b>المصدر والحقوق</b><p>النص مقدم عبر AlQuran Cloud API. تُعرض بيانات الطبعة كما يوردها المصدر، وقد تختلف الكتب المتاحة بحسب ما يوفره.</p><a href="https://alquran.cloud/api" target="_blank" rel="noreferrer">توثيق مصدر البيانات ↗</a></footer></div></div>
 <aside className="detail-aside"><span>✦</span><h3>أمانة النقل</h3><p>نعرض نص التفسير كما يقدمه المصدر، ونفصل بين كلام المفسر وأي شرح تحريري.</p><small>إذا لم تتوفر طبعة أو سورة، نوضح ذلك بدل استبدال النص بمحتوى غير موثق.</small></aside></section><LibraryFooter/></div></main>;
}
