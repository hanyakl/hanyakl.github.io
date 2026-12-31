"use client";
import Link from "next/link";
import {useMemo,useState} from "react";
const entries=[
{title:"القرآن الكريم",description:"المصحف الشريف وقراءة السور والآيات والتلاوة.",href:"/library/quran",icon:"📖",words:"قرآن مصحف سور آيات تلاوة"},
{title:"الأذكار والأدعية",description:"أذكار الصباح والمساء والأدعية المأثورة.",href:"/library/adhkar",icon:"🤲",words:"ذكر دعاء صباح مساء تسبيح"},
{title:"كتب التفسير",description:"تفسير الآيات وشرح المعاني.",href:"/library/tafsir",icon:"📚",words:"تفسير شرح معاني الشعراوي النابلسي"},
{title:"الحديث والسنة",description:"كتب الحديث النبوي ومصادر الروايات.",href:"/library/hadith",icon:"🕌",words:"حديث سنة بخاري مسلم ترمذي نسائي"},
{title:"السيرة النبوية",description:"حياة النبي ﷺ وأحداث السيرة.",href:"/library/seerah",icon:"🌙",words:"سيرة النبي الهجرة غزوات"},
{title:"قصص الأنبياء",description:"قصص الأنبياء والعبر.",href:"/library/prophets",icon:"🌿",words:"أنبياء قصص موسى عيسى إبراهيم"},
{title:"قصص الصحابة",description:"تراجم الصحابة والصحابيات ومواقفهم.",href:"/library/companions",icon:"⭐",words:"صحابة صحابيات"},
{title:"أكاديمية رسالة خير",description:"مسارات ودروس تعليمية.",href:"/academy",icon:"🎓",words:"تعليم دروس دورات أكاديمية"},
{title:"مركز الميديا",description:"الأفلام والمسلسلات والقنوات والإذاعة.",href:"/media",icon:"🎬",words:"فيلم أفلام مسلسل مسلسلات ميديا"},
{title:"التلفزيون الإسلامي",description:"القنوات الإسلامية والقرآنية.",href:"/tv",icon:"📺",words:"قنوات تلفزيون"},
{title:"إذاعة رسالة خير",description:"الإذاعة والتلاوات الصوتية.",href:"/radio",icon:"📻",words:"راديو إذاعة صوت تلاوة"},
{title:"استوديو رسالة خير",description:"كتابة المنشورات وتوليد الصور.",href:"/studio",icon:"✦",words:"استوديو منشورات صور تصميم توليد"},
{title:"مقالات اليوم",description:"مقالات ورسائل معرفية يومية.",href:"/daily-articles",icon:"✍️",words:"مقالات مقال يومي"},
{title:"مشاريع رسالة خير",description:"المشاريع والموسوعات العلمية.",href:"/projects",icon:"⊞",words:"مشاريع موسوعات"}];
export default function SearchPage(){
const [query,setQuery]=useState("");
const results=useMemo(()=>{const term=query.trim().toLocaleLowerCase("ar");if(!term)return entries;return entries.filter(item=>(item.title+" "+item.description+" "+item.words).toLocaleLowerCase("ar").includes(term));},[query]);
return <main className="rk-nav-page" dir="rtl"><div className="rk-nav-page-inner">
<header className="rk-nav-page-top"><Link className="rk-nav-page-brand" href="/">✦ رسالة خير</Link><Link href="/library">المكتبة ←</Link></header>
<section className="rk-nav-page-hero"><span className="rk-nav-page-kicker">SEARCH THE PLATFORM</span><h1>ابحث في رسالة خير</h1><p>ابحث عن قسم أو موضوع أو خدمة، وستظهر لك الصفحات المطابقة مباشرة.</p></section>
<section className="rk-nav-panel"><label htmlFor="rk-platform-search" style={{display:"block",color:"#f0d394",fontSize:13,marginBottom:9}}>ماذا تريد أن تجد؟</label>
<input id="rk-platform-search" className="rk-nav-input" type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="مثال: القرآن، الأذكار، الحديث، الإذاعة…" autoComplete="off"/>
<p className="rk-nav-muted" aria-live="polite" style={{marginTop:10}}>{query.trim()?"نتائج البحث: "+results.length:"الأقسام المتاحة: "+results.length}</p>
{results.length?<div className="rk-nav-grid">{results.map(item=><article className="rk-nav-card" key={item.href}><strong>{item.icon} {item.title}</strong><p>{item.description}</p><Link href={item.href}>افتح الصفحة ←</Link></article>)}</div>:<p className="rk-nav-empty">لا توجد نتائج مطابقة. جرّب كلمة أقصر أو مختلفة.</p>}</section>
</div></main>;
}
