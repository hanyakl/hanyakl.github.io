"use client";

import {useEffect,useMemo,useRef,useState} from "react";
import Link from "next/link";

type Surah={number:number;name:string;englishName:string;numberOfAyahs:number;revelationType:string};
type Ayah={number:number;numberInSurah:number;text:string;juz:number;page:number};
type SurahData={number:number;name:string;englishName:string;numberOfAyahs:number;revelationType:string;ayahs:Ayah[]};
type Reciter={id:string;name:string};
const RECITERS:Reciter[]=[{id:"ar.alafasy",name:"مشاري العفاسي"},{id:"ar.abdurrahmaansudais",name:"عبد الرحمن السديس"},{id:"ar.husary",name:"محمود خليل الحصري"},{id:"ar.minshawi",name:"محمد صديق المنشاوي"},{id:"ar.mahermuaiqly",name:"ماهر المعيقلي"},{id:"ar.saoodshuraym",name:"سعود الشريم"},{id:"ar.muhammadayyoub",name:"محمد أيوب"}];
declare global { interface Window { AndroidRadio?: { postMessage:(message:string)=>void; onmessage:((event:MessageEvent)=>void)|null } } }

const API="https://api.alquran.cloud/v1";
const POSITION_KEY="resalet-khair-quran-position";

export default function QuranReader(){
 const [surahs,setSurahs]=useState<Surah[]>([]);
 const [surahNumber,setSurahNumber]=useState(1);
 const [surah,setSurah]=useState<SurahData|null>(null);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState("");
 const [query,setQuery]=useState("");
 const audioRef=useRef<HTMLAudioElement>(null);
 const [audioUrl,setAudioUrl]=useState("");
 const [reciterId,setReciterId]=useState("ar.alafasy");
 const [isPlaying,setIsPlaying]=useState(false);
 const [currentTime,setCurrentTime]=useState(0);
 const [duration,setDuration]=useState(0);
 const [audioVerse,setAudioVerse]=useState<number|null>(null);
 const [audioLoading,setAudioLoading]=useState<number|null>(null);
 const [savedPosition,setSavedPosition]=useState<{surah:number;ayah:number}|null>(null);
 const [notice,setNotice]=useState("");
 const [nativeAvailable,setNativeAvailable]=useState(false);

 useEffect(()=>{
  const bridge=window.AndroidRadio;
  if(!bridge)return;
  setNativeAvailable(true);
  const receive=(event:MessageEvent)=>{try{const state=JSON.parse(String(event.data));if(state.type==="state"){setIsPlaying(Boolean(state.playing));if(state.error)setError(String(state.error));}}catch{}};
  bridge.onmessage=receive;
  const request=()=>bridge.postMessage(JSON.stringify({action:"state"}));
  request();
  const timer=window.setInterval(request,1000);
  return ()=>{window.clearInterval(timer);if(bridge.onmessage===receive)bridge.onmessage=null;};
 },[]);

 useEffect(()=>{
  try{
   const raw=localStorage.getItem(POSITION_KEY);
   if(raw){
    const parsed=JSON.parse(raw);
    if(Number.isInteger(parsed?.surah)&&parsed.surah>=1&&parsed.surah<=114&&Number.isInteger(parsed?.ayah)&&parsed.ayah>=1){
     setSavedPosition({surah:parsed.surah,ayah:parsed.ayah});
    }
   }
  }catch{ /* Ignore invalid or unavailable local storage. */ }
 },[]);

 useEffect(()=>{
  let active=true;
  fetch(API+"/surah").then(r=>{if(!r.ok)throw new Error("تعذر تحميل فهرس السور");return r.json()})
   .then(json=>{if(active&&json.code===200)setSurahs(json.data)})
   .catch(()=>{if(active)setError("تعذر الاتصال بمصدر القرآن الآن. حاول تحديث الصفحة بعد قليل.")});
  return ()=>{active=false};
 },[]);

 useEffect(()=>{
  let active=true;
  setLoading(true);setError("");setAudioUrl("");setAudioVerse(null);setIsPlaying(false);setCurrentTime(0);setDuration(0);
  fetch(API+"/surah/"+surahNumber+"/quran-uthmani")
   .then(r=>{if(!r.ok)throw new Error("تعذر تحميل السورة");return r.json()})
   .then(json=>{if(active&&json.code===200)setSurah(json.data);else if(active)throw new Error("استجابة غير مكتملة من المصدر")})
   .catch(()=>{if(active){setSurah(null);setError("لم نتمكن من تحميل السورة. تحقق من اتصال الإنترنت ثم أعد المحاولة.")}})
   .finally(()=>{if(active)setLoading(false)});
  return ()=>{active=false};
 },[surahNumber]);

 const visibleSurahs=useMemo(()=>surahs.filter(s=>s.name.includes(query.trim())||s.englishName.toLowerCase().includes(query.trim().toLowerCase())||String(s.number)===query.trim()),[surahs,query]);

 function savePosition(ayah:number){
  const position={surah:surahNumber,ayah};
  setSavedPosition(position);
  try{localStorage.setItem(POSITION_KEY,JSON.stringify(position));setNotice("تم حفظ موضع القراءة على هذا الجهاز.");}
  catch{setNotice("تعذر حفظ الموضع في هذا المتصفح.");}
 }
 function continueReading(){
  if(!savedPosition)return;
  setQuery("");
  if(savedPosition.surah!==surahNumber)setSurahNumber(savedPosition.surah);
  window.setTimeout(()=>document.getElementById("ayah-"+savedPosition.ayah)?.scrollIntoView({behavior:"smooth",block:"center"}),savedPosition.surah===surahNumber?50:450);
 }
 async function copyAyah(text:string){
  try{await navigator.clipboard.writeText(text);setNotice("تم نسخ الآية.");}
  catch{setNotice("تعذر النسخ التلقائي؛ يمكنك تحديد نص الآية ونسخه يدويًا.");}
 }
 async function shareAyah(ayah:number){
  const url=window.location.origin+"/library/quran#ayah-"+ayah;
  try{
   if(navigator.share){await navigator.share({title:"رسالة خير – القرآن الكريم",text:"آية من سورة "+(surah?.name||""),url});setNotice("تم فتح خيارات المشاركة.");}
   else{await navigator.clipboard.writeText(url);setNotice("تم نسخ رابط الآية للمشاركة.");}
  }catch(error){
   if(error instanceof Error&&error.name==="AbortError")return;
   setNotice("تعذرت المشاركة من هذا المتصفح.");
  }
 }
 async function playAyah(ayahNumber:number){
  savePosition(ayahNumber);
  setAudioLoading(ayahNumber);setAudioUrl("");setAudioVerse(null);setError("");
  try{
   const response=await fetch(API+"/ayah/"+ayahNumber+"/"+reciterId);
   if(!response.ok)throw new Error("audio");
   const json=await response.json();
   if(json.code===200&&json.data?.audio){setAudioUrl(json.data.audio);setAudioVerse(ayahNumber);if(window.AndroidRadio){window.AndroidRadio.postMessage(JSON.stringify({action:"play",url:json.data.audio,title:"القرآن الكريم — "+(surah?.name||"تلاوة")+"، "+(RECITERS.find(r=>r.id===reciterId)?.name||"القارئ")+"، الآية "+ayahNumber}));setNativeAvailable(true);setIsPlaying(true);}}
   else throw new Error("audio");
  }catch{setError("تعذر جلب التلاوة الصوتية لهذه الآية الآن.");}
  finally{setAudioLoading(null);}
 }


 function formatTime(value:number){
  if(!Number.isFinite(value)||value<0)return "0:00";
  const minutes=Math.floor(value/60);
  const seconds=Math.floor(value%60);
  return minutes+":"+String(seconds).padStart(2,"0");
 }
 async function toggleAudio(){
  // إذا لم تُحمّل آية بعد، ابدأ تلقائيًا من أول آية في السورة الحالية.
  if(!audioUrl){
   const firstAyah=surah?.ayahs?.[0];
   if(!firstAyah){
    setError("انتظر تحميل السورة أولاً ثم اضغط تشغيل.");
    return;
   }
   await playAyah(firstAyah.number);
   return;
  }
  if(nativeAvailable&&window.AndroidRadio){
   window.AndroidRadio.postMessage(JSON.stringify({action:isPlaying?"pause":"play",url:audioUrl,title:"القرآن الكريم — "+(surah?.name||"تلاوة")}));
   return;
  }
  const audio=audioRef.current;
  if(!audio)return;
  try{
   if(audio.paused){
    if(!audio.src)audio.src=audioUrl;
    await audio.play();
   }else audio.pause();
  }catch{
   setIsPlaying(false);
   setError("تعذر تشغيل التلاوة. اضغط تشغيل مرة أخرى أو تحقق من اتصال الإنترنت.");
  }
 }
 function seekAudio(value:number){
  const audio=audioRef.current;
  if(!audio||!Number.isFinite(value))return;
  audio.currentTime=Math.max(0,Math.min(value,audio.duration||0));
  setCurrentTime(audio.currentTime);
 }
 function moveAudio(direction:number){
  if(!surah||audioVerse===null)return;
  const index=surah.ayahs.findIndex(a=>a.number===audioVerse);
  const next=surah.ayahs[index+direction];
  if(next)void playAyah(next.number);
 }
 useEffect(()=>{
  const audio=audioRef.current;
  if(!audio||!audioUrl)return;
  if(nativeAvailable&&window.AndroidRadio)return;
  audio.src=audioUrl;
  audio.load();
  audio.play().then(()=>setIsPlaying(true)).catch(()=>{
   setIsPlaying(false);
   setError("تم تحميل التلاوة. اضغط زر التشغيل لبدئها.");
  });
 },[audioUrl]);

 return <main className="quran-reader-page" dir="rtl">
  <div className="quran-reader-wrap">
   <header className="quran-reader-top"><Link href="/library">← المكتبة</Link><span>رسالة خير · المصحف الشريف</span></header>
   <section className="quran-reader-intro"><p className="library-kicker">THE HOLY QURAN</p><h1>اقرأ كتاب الله</h1><p>المصحف الشريف بالرسم العثماني، مع مشغل تلاوة داخلي وتحكم كامل بالصوت.</p></section>
   <section className="quran-reader-tools" aria-label="أدوات المصحف">
    <div className="quran-surah-search"><label htmlFor="quran-surah-search">ابحث عن سورة</label><input id="quran-surah-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="اسم السورة أو رقمها"/></div>
    <div className="quran-surah-select"><label htmlFor="quran-surah-select">اختر السورة</label><select id="quran-surah-select" value={surahNumber} onChange={e=>setSurahNumber(Number(e.target.value))}>{(query?visibleSurahs:surahs).map(s=><option key={s.number} value={s.number}>{s.number}. {s.name}</option>)}</select></div><div className="quran-surah-select"><label htmlFor="quran-reciter-select">اختر القارئ</label><select id="quran-reciter-select" value={reciterId} onChange={e=>{setReciterId(e.target.value);setIsPlaying(false);setAudioUrl("");setAudioVerse(null);setCurrentTime(0);setDuration(0);}}>{RECITERS.map(r=><option key={r.id} value={r.id}>{r.name}</option>)}</select></div>
    {savedPosition&&<button type="button" className="quran-continue-button" onClick={continueReading}>تابع من حيث توقفت · سورة {savedPosition.surah}، آية {savedPosition.ayah}</button>}
   </section>
   <section className="quran-internal-player" aria-label="مشغل القرآن الكريم">
    <div className="quran-player-art"><img src="https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=500&q=85" alt="مصحف شريف مزخرف"/><span>القرآن الكريم</span></div>
    <div className="quran-player-main"><div className="quran-player-track"><small>تلاوة {RECITERS.find(r=>r.id===reciterId)?.name}</small><strong>{audioVerse!==null?"سورة "+(surah?.name||"")+" · الآية "+(surah?.ayahs.find(a=>a.number===audioVerse)?.numberInSurah||""):"اختر آية من المصحف لبدء التلاوة"}</strong></div>
     <div className="quran-player-controls"><button type="button" onClick={()=>moveAudio(-1)} aria-label="الآية السابقة" disabled={!surah||surah.ayahs.findIndex(a=>a.number===audioVerse)<=0}>⏮</button><button type="button" className="quran-player-play" onClick={toggleAudio} aria-label={isPlaying?"إيقاف مؤقت":audioLoading!==null?"جارٍ تجهيز التلاوة":"تشغيل"} disabled={!surah||loading||audioLoading!==null}>{isPlaying?"Ⅱ":audioLoading!==null?"…":"▶"}</button><button type="button" onClick={()=>moveAudio(1)} aria-label="الآية التالية" disabled={!surah||surah.ayahs.findIndex(a=>a.number===audioVerse)>=((surah?.ayahs.length||1)-1)}>⏭</button></div>
     {!nativeAvailable&&<div className="quran-player-progress"><span>{formatTime(currentTime)}</span><input type="range" min="0" max={duration||0} step="0.1" value={Math.min(currentTime,duration||0)} onChange={e=>seekAudio(Number(e.target.value))} aria-label="تقديم وتأخير التلاوة"/><span>{formatTime(duration)}</span></div>}
    </div><audio ref={audioRef} src={nativeAvailable?"":audioUrl} preload="metadata" onTimeUpdate={e=>setCurrentTime(e.currentTarget.currentTime)} onLoadedMetadata={e=>setDuration(e.currentTarget.duration)} onPlay={()=>setIsPlaying(true)} onPause={()=>setIsPlaying(false)} onEnded={()=>moveAudio(1)}/>
   </section>
    {query&&visibleSurahs.length===0&&<p className="quran-error" role="status">لا توجد سورة مطابقة لبحثك.</p>}
   {notice&&<p className="quran-notice" role="status">{notice}</p>}
   {error&&<p className="quran-error" role="alert">{error}</p>}
   {loading?<div className="quran-loading">جارٍ تحميل آيات السورة…</div>:surah&&<><section className="quran-surah-heading"><span>سورة {surah.name}</span><h2>{surah.name}</h2><p>{surah.revelationType==="Meccan"?"مكية":"مدنية"} · {surah.numberOfAyahs} آية</p></section>
    <section className="quran-mushaf-text" aria-label={"النص الكامل لسورة "+surah.name}>{surah.ayahs.map(ayah=><span className="quran-mushaf-ayah" id={"ayah-"+ayah.numberInSurah} key={ayah.number} role="button" tabIndex={0} aria-label={"تشغيل الآية "+ayah.numberInSurah} onClick={()=>void playAyah(ayah.number)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();void playAyah(ayah.number);}}}>{ayah.text}<span className="quran-mushaf-end" aria-label={"الآية "+ayah.numberInSurah}> ۞{ayah.numberInSurah} </span></span>)}</section>
    <div className="quran-surah-nav"><button type="button" disabled={surahNumber===1} onClick={()=>setSurahNumber(n=>Math.max(1,n-1))}>السورة السابقة</button><button type="button" disabled={surahNumber===114} onClick={()=>setSurahNumber(n=>Math.min(114,n+1))}>السورة التالية</button></div>
   </>}

   <footer className="quran-reader-source">مصدر النص والتلاوة: AlQuran Cloud API · النص العربي: quran-uthmani · التلاوة: عدة قراء، ويمكن اختيار القارئ من مشغل التلاوة. <a href="https://alquran.cloud/api" target="_blank" rel="noreferrer">توثيق المصدر</a></footer>
  </div>
 </main>
}
