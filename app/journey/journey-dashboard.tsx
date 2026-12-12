"use client";
import Link from "next/link";
import {useEffect,useMemo,useState} from "react";
type Task={id:string;title:string;detail:string;href:string};
const tasks:Task[]=[
{id:"quran",title:"ورد القرآن الكريم",detail:"اقرأ ما تيسر من كتاب الله",href:"/library/quran"},
{id:"adhkar",title:"أذكار الصباح والمساء",detail:"اجعل يومك عامرًا بذكر الله",href:"/library/adhkar"},
{id:"hadith",title:"حديث تتعلمه اليوم",detail:"اقرأ حديثًا وتعرّف على مصدره",href:"/library/hadith"},
{id:"tafsir",title:"آية وتدبّر",detail:"تأمل معنى آية من كتب التفسير",href:"/library/tafsir"},
{id:"benefit",title:"فائدة تنفع بها غيرك",detail:"اقرأ أو شارك كلمة طيبة",href:"/daily-articles"}
];
const today=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Amman",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
export default function JourneyDashboard(){
 const [done,setDone]=useState<string[]>([]);
 const [count,setCount]=useState(0);
 const [ready,setReady]=useState(false);
 const date=today();
 useEffect(()=>{try{const raw=localStorage.getItem("rk-journey-v1");if(raw){const data=JSON.parse(raw);if(data.date===date){setDone(Array.isArray(data.done)?data.done:[]);setCount(Number.isSafeInteger(data.count)?data.count:0);}}}catch{}setReady(true)},[date]);
 useEffect(()=>{if(ready){try{localStorage.setItem("rk-journey-v1",JSON.stringify({date,done,count}));}catch{}}},[date,done,count,ready]);
 const progress=useMemo(()=>Math.round(done.length/tasks.length*100),[done]);
 function toggle(id:string){setDone(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);}
 return <main className="journey-page" dir="rtl"><div className="journey-wrap">
 <header className="journey-header"><Link href="/" className="journey-brand"><span>✦</span><b>رسالة خير</b></Link><Link href="/library" className="journey-back">المكتبة ←</Link></header>
 <section className="journey-hero"><span className="journey-kicker">YOUR DAILY PATH · خُطْوَةٌ كُلَّ يَوْم</span><h1>رحلتك مع <em>رسالة خير</em></h1><p>لا يشترط أن تنجز الكثير دفعة واحدة؛ يكفي أن تداوم على خطوة صادقة كل يوم.</p><div className="journey-date">{new Intl.DateTimeFormat("ar-JO",{dateStyle:"full",timeZone:"Asia/Amman"}).format(new Date())}</div></section>
 <section className="journey-progress"><div className="journey-progress-top"><div><small>إنجاز ورد اليوم</small><strong>{done.length} من {tasks.length}</strong></div><b>{progress}%</b></div><div className="journey-track"><span style={{width:progress+"%"}}/></div><p>{progress===100?"ما شاء الله، أتممت خطوات اليوم. تقبّل الله منك.":"كل خطوة صغيرة تقرّبك من الاستمرار."}</p></section>
 <section className="journey-content"><div className="journey-list"><div className="journey-section-title"><span>01 / DAILY PRACTICE</span><h2>خطوات يومك</h2></div>{tasks.map((task,i)=><article className={"journey-task"+(done.includes(task.id)?" is-done":"")} key={task.id}><button type="button" aria-label={done.includes(task.id)?"إلغاء إتمام "+task.title:"تحديد "+task.title+" كمكتمل"} aria-pressed={done.includes(task.id)} onClick={()=>toggle(task.id)} className="journey-check">{done.includes(task.id)?"✓":String(i+1).padStart(2,"0")}</button><div className="journey-task-copy"><b>{task.title}</b><small>{task.detail}</small></div><Link href={task.href}>ابدأ ←</Link></article>)}</div>
 <aside className="journey-dhikr"><span className="journey-section-label">02 / DHIKR COUNTER</span><h2>سبحان الله وبحمده</h2><p>اجعل لسانك رطبًا بذكر الله.</p><strong className="journey-count">{count}</strong><button type="button" className="journey-count-button" onClick={()=>setCount(v=>v+1)}>تسبيحة جديدة +</button><button type="button" className="journey-reset" onClick={()=>setCount(0)}>تصفير العداد</button></aside></section>
 <footer className="journey-footer"><span>✧</span><p>القليل الدائم خير من الكثير المنقطع.</p><Link href="/">العودة إلى الرئيسية</Link></footer>
 </div></main>;
}
