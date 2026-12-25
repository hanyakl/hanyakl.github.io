"use client";

import {useEffect,useRef,useState} from "react";
import {usePathname} from "next/navigation";

declare global { interface Window { AndroidRadio?: {postMessage:(message:string)=>void;onmessage:((event:MessageEvent)=>void)|null}; } }
const stations=[
 {name:"تراتيل قرآنية",url:"https://backup.qurango.net/radio/tarateel"},
 {name:"عبدالباسط عبدالصمد — مجود",url:"https://backup.qurango.net/radio/abdulbasit_abdulsamad_mojawwad"},
 {name:"مشاري العفاسي",url:"https://qurango.net/radio/mishary_alafasi"},
 {name:"ماهر المعيقلي",url:"https://backup.qurango.net/radio/maher"},
 {name:"مصطفى إسماعيل",url:"https://qurango.net/radio/mustafa_ismail"},
 {name:"إذاعة القرآن الكريم — تلاوات",url:"https://usa3.fastcast4u.com/proxy/trtelalquran/stream"}
];

export default function GlobalAudioControl(){
 const pathname=usePathname();
 const audio=useRef<HTMLAudioElement>(null);
 const [open,setOpen]=useState(false);
 const [selected,setSelected]=useState(0);
 const [playing,setPlaying]=useState(false);
 const [native,setNative]=useState(false);
 const [title,setTitle]=useState("الصوتيات");
 const [error,setError]=useState("");
 const active=stations[selected];
 useEffect(()=>{
  const bridge=window.AndroidRadio;
  if(!bridge)return;
  setNative(true);
  const receive=(event:MessageEvent)=>{try{const state=JSON.parse(String(event.data));if(state.type==="state"){setPlaying(Boolean(state.playing));if(state.title)setTitle(String(state.title));if(state.error)setError(String(state.error));}}catch{}};
  bridge.onmessage=receive;
  const poll=()=>bridge.postMessage(JSON.stringify({action:"state"}));
  poll();const timer=window.setInterval(poll,1200);
  return ()=>{window.clearInterval(timer);if(bridge.onmessage===receive)bridge.onmessage=null;};
 },[]);
 function send(action:"play"|"pause"|"stop",station=active){window.AndroidRadio?.postMessage(JSON.stringify({action,url:station.url,title:station.name}));}
 async function choose(index:number){
  setSelected(index);setTitle(stations[index].name);setError("");
  if(window.AndroidRadio){send("play",stations[index]);setNative(true);return;}
  const player=audio.current;if(!player)return;player.src=stations[index].url;
  try{await player.play();setPlaying(true);}catch{setPlaying(false);setError("تعذر تشغيل المحطة في هذا المتصفح.");}
 }
 async function toggle(){
  setError("");
  if(window.AndroidRadio){send(playing?"pause":"play");setNative(true);return;}
  const player=audio.current;if(!player)return;
  if(player.paused){try{if(!player.src)player.src=active.url;await player.play();setPlaying(true);}catch{setError("تعذر التشغيل؛ حاول مرة أخرى.");}}
  else{player.pause();setPlaying(false);}
 }
 function stop(){
  if(window.AndroidRadio){send("stop");setNative(true);}
  else if(audio.current){audio.current.pause();audio.current.removeAttribute("src");audio.current.load();}
  setPlaying(false);setTitle("الصوتيات");
 }
 if(pathname==="/radio"||pathname==="/en/radio")return null;
 return <div className="rk-global-audio" dir="rtl">
  <section className={"rk-global-audio-panel "+(open?"open":"")} aria-hidden={!open}>
   <header><b>الصوتيات والإذاعات</b><button type="button" onClick={()=>setOpen(false)} aria-label="إغلاق">×</button></header>
   <div className="rk-global-stations">{stations.map((station,index)=><button type="button" key={station.url} className={selected===index?"active":""} onClick={()=>void choose(index)}><span>{String(index+1).padStart(2,"0")}</span>{station.name}{selected===index&&playing?<i>يعمل الآن</i>:null}</button>)}</div>
   {error&&<p role="status">{error}</p>}
   <div className="rk-global-controls"><button type="button" onClick={()=>void toggle()}>{playing?"إيقاف مؤقت":"تشغيل"}</button><button type="button" onClick={stop}>إيقاف</button></div>
   <small>{native?"يستمر التشغيل في الخلفية على تطبيق أندرويد":"التشغيل داخل المتصفح"}</small>
  </section>
  <button type="button" className={"rk-global-audio-fab "+(playing?"playing":"")} onClick={()=>setOpen(v=>!v)} aria-expanded={open}><span className="dot"/><span aria-hidden="true">♫</span><b>{playing?title:"الصوتيات"}</b><span className="chevron">{open?"⌄":"⌃"}</span></button>
  <audio ref={audio} preload="none" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/>
 </div>;
}
