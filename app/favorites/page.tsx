"use client";
import Link from "next/link";
import {useEffect,useMemo,useState} from "react";
const KEY="resalet-khair-favorites-v1";
const options=[
{id:"quran",icon:"📖",title:"القرآن الكريم",description:"المصحف الشريف وقراءة السور والآيات.",href:"/library/quran"},
{id:"adhkar",icon:"🤲",title:"الأذكار والأدعية",description:"أذكار الصباح والمساء والأدعية.",href:"/library/adhkar"},
{id:"tafsir",icon:"📚",title:"كتب التفسير",description:"معاني الآيات وكتب التفسير.",href:"/library/tafsir"},
{id:"hadith",icon:"🕌",title:"الحديث والسنة",description:"موسوعة الحديث النبوي.",href:"/library/hadith"},
{id:"seerah",icon:"🌙",title:"السيرة النبوية",description:"أحداث السيرة في فصول مرتبة.",href:"/library/seerah"},
{id:"prophets",icon:"🌿",title:"قصص الأنبياء",description:"قصص الأنبياء والعبر المستفادة.",href:"/library/prophets"},
{id:"radio",icon:"📻",title:"إذاعة رسالة خير",description:"الإذاعة والتلاوات الصوتية.",href:"/radio"},
{id:"media",icon:"🎬",title:"مركز الميديا",description:"الأفلام والقنوات والإذاعة.",href:"/media"},
{id:"studio",icon:"✦",title:"استوديو رسالة خير",description:"إنشاء المنشورات وبطاقات المحتوى.",href:"/studio"},
{id:"articles",icon:"✍️",title:"مقالات اليوم",description:"المقالات والمواد المعرفية.",href:"/daily-articles"}];
export default function FavoritesPage(){
const [saved,setSaved]=useState<string[]>([]);const [ready,setReady]=useState(false);const [notice,setNotice]=useState("");
useEffect(()=>{try{const value=JSON.parse(localStorage.getItem(KEY)||"[]");if(Array.isArray(value))setSaved(value.filter((id):id is string=>typeof id==="string"&&options.some(item=>item.id===id)));}catch{setSaved([]);}setReady(true);},[]);
useEffect(()=>{if(!ready)return;try{localStorage.setItem(KEY,JSON.stringify(saved));}catch{setNotice("تعذر حفظ المفضلة في هذا المتصفح.");}},[saved,ready]);
const chosen=useMemo(()=>options.filter(item=>saved.includes(item.id)),[saved]);
function toggle(id:string){const exists=saved.includes(id);setSaved(current=>exists?current.filter(value=>value!==id):[...current,id]);setNotice(exists?"أُزيل القسم من المفضلة.":"أُضيف القسم إلى المفضلة على هذا الجهاز.");}
return <main className="rk-nav-page" dir="rtl"><div className="rk-nav-page-inner">
<header className="rk-nav-page-top"><Link className="rk-nav-page-brand" href="/">✦ رسالة خير</Link><Link href="/library">المكتبة ←</Link></header>
<section className="rk-nav-page-hero"><span className="rk-nav-page-kicker">YOUR SAVED COLLECTION</span><h1>مفضلتك في رسالة خير</h1><p>اجمع الأقسام التي تريد الرجوع إليها سريعًا. تُحفظ اختياراتك محليًا على هذا الجهاز والمتصفح.</p></section>
<section className="rk-nav-panel"><h2>الأقسام المحفوظة ({chosen.length})</h2>
{chosen.length?<div className="rk-nav-grid">{chosen.map(item=><article className="rk-nav-card" key={item.id}><strong>{item.icon} {item.title}</strong><p>{item.description}</p><Link href={item.href}>افتح القسم ←</Link><button className="rk-nav-action secondary" type="button" onClick={()=>toggle(item.id)}>إزالة من المفضلة</button></article>)}</div>:<p className="rk-nav-empty">لم تضف أقسامًا بعد. اختر من القائمة التالية لتظهر هنا.</p>}
{notice&&<p className="rk-nav-status" role="status">{notice}</p>}</section>
<section className="rk-nav-panel" style={{marginTop:16}}><h2>أضف إلى المفضلة</h2><div className="rk-nav-grid">{options.map(item=>{const active=saved.includes(item.id);return <article className="rk-nav-card" key={item.id}><strong>{item.icon} {item.title}</strong><p>{item.description}</p><button type="button" className={"rk-nav-action"+(active?" secondary":"")} aria-pressed={active} onClick={()=>toggle(item.id)}>{active?"✓ محفوظ":"إضافة للمفضلة"}</button></article>;})}</div></section>
</div></main>;
}
