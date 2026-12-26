"use client";
import Link from "next/link";
import { useState } from "react";
type Item = { id:string; title:string; type:string; detail:string; src:string; description:string };
const items:Item[] = [
 {id:"cave",title:"أصحاب الكهف",type:"فيلم كامل",detail:"فيلم تاريخي ديني · سلام ميديا",src:"https://www.youtube-nocookie.com/embed/TGfxXJgw_WE",description:"القصة القرآنية للفتية الذين آمنوا بربهم، منشورة على قناة سلام ميديا الموثقة."},
 {id:"mary",title:"مريم المقدسة",type:"فيلم كامل",detail:"فيلم تاريخي ديني · سلام ميديا",src:"https://www.youtube-nocookie.com/embed/_iiCvQ0__ME",description:"فيلم سيرة السيدة مريم عليها السلام، منشور على قناة سلام ميديا الموثقة."},
 {id:"egypt",title:"فتح مصر",type:"فيلم وثائقي تاريخي",detail:"مكتبة الإسكندرية · عارف",src:"https://www.youtube-nocookie.com/embed/LW-8iGLx1mQ",description:"فيلم يوثق الفتح الإسلامي لمصر، نشرته مكتبة الإسكندرية عبر مشروع عارف."},
 {id:"yusuf",title:"يوسف الصديق",type:"مسلسل كامل · 45 حلقة",detail:"مسلسل تاريخي ديني · سلام ميديا",src:"https://www.youtube-nocookie.com/embed/videoseries?list=PL21RKgCL_dsw5S40CDI-m-q_LJNgHQPgb",description:"المسلسل الكامل عن قصة النبي يوسف عليه السلام. اختر الحلقة التالية من قائمة التشغيل داخل المشغّل."},
 {id:"qamar",title:"قمر بني هاشم",type:"مسلسل كامل · 30 حلقة",detail:"السيرة النبوية · اشتراك إستكانة مطلوب",src:"https://www.istikana.com/ar/embed/qamar-bani-hashim-1",description:"مسلسل تاريخي من 30 حلقة عن السيرة النبوية. يتطلب اشتراكًا فعالًا لدى إستكانة."},
];
export default function MoviesPage(){
 const [selected,setSelected]=useState(items[0]);
 const [filter,setFilter]=useState("الكل");
 const visible=items.filter(x=>filter==="الكل"||(filter==="أفلام"&&x.type.includes("فيلم"))||(filter==="مسلسلات"&&x.type.includes("مسلسل")));
 return <main dir="rtl" className="movies">
  <Link href="/media" className="back">← العودة إلى الميديا</Link>
  <header><span>RESALAT KHAIR · CINEMA</span><h1>الأفلام والمسلسلات الكاملة</h1><p>اختر العمل ليُعرض في شاشة المشاهدة داخل منصة رسالة خير، دون فتح صفحة خارجية.</p></header>
  <section className="player-wrap">
   <div className="player-head"><div><b>{selected.title}</b><small>{selected.type} · {selected.detail}</small></div><span>مشاهدة داخل المنصة</span></div>
   <div className="player"><iframe key={selected.id} src={selected.src} title={selected.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></div>
   <p>{selected.description}</p>
  </section>
  <nav className="filters">{["الكل","أفلام","مسلسلات"].map(x=><button key={x} className={filter===x?"active":""} onClick={()=>setFilter(x)}>{x}</button>)}</nav>
  <section className="catalog">{visible.map(x=><button key={x.id} onClick={()=>setSelected(x)} className={selected.id===x.id?"work active":"work"}><span className="poster">▶</span><span className="copy"><b>{x.title}</b><small>{x.type}</small><em>{x.detail}</em><span>اضغط للتشغيل داخل المنصة</span></span></button>)}</section>
  <p className="notice">المحتوى يُعرض من مشغلات الناشرين المضمنة. قد تتطلب بعض الأعمال اشتراكًا، وقد يقيّد صاحب الحقوق التشغيل حسب البلد أو إعدادات الفيديو. لا يمكن إجبار مصدر يمنع التضمين على التشغيل.</p>
  <footer><Link href="/tv">تلفزيون رسالة خير</Link><Link href="/radio">راديو رسالة خير</Link><Link href="/">الرئيسية</Link></footer>
  <style jsx>{`
.movies{max-width:1100px;margin:auto;padding:24px;color:#f4ead4;min-height:100vh;background:#0b0b0a}.back,.movies footer a{color:#d7b96d;text-decoration:none}.movies header{padding:38px 8px 22px}.movies header span{color:#c8a45e;letter-spacing:.18em;font-size:11px}.movies h1{font-size:clamp(29px,5vw,44px);color:#e7c77b;margin:12px 0}.movies header p,.player-wrap>p{color:#b8ad9a;line-height:1.9}.player-wrap{padding:14px;border:1px solid #80653a;border-radius:18px;background:linear-gradient(130deg,#211b11,#10100e);margin-bottom:18px}.player-head{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:3px 4px 12px;color:#f0d99f}.player-head div{display:grid;gap:5px}.player-head small{color:#b8ad9a;font-size:11px}.player{position:relative;width:100%;aspect-ratio:16/9;background:#000;border-radius:12px;overflow:hidden}.player iframe{position:absolute;inset:0;width:100%;height:100%;border:0}.filters{display:flex;gap:9px;margin:18px 0}.filters button{border:1px solid #5a482a;border-radius:30px;padding:9px 18px;color:#d9c79d;background:#17140f;cursor:pointer}.filters button.active,.work.active{border-color:#d7b96d;background:#342817}.catalog{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}.work{display:flex;align-items:center;gap:13px;text-align:right;padding:14px;border:1px solid #493b25;border-radius:15px;background:#15120e;color:inherit;cursor:pointer}.poster{display:grid;place-items:center;flex:none;width:72px;height:82px;border:1px solid #987744;border-radius:12px;background:radial-gradient(circle,#4b3920,#10100e 72%);font-size:24px;color:#e7c77b}.copy{display:grid;gap:6px}.copy b{color:#f0d99f}.copy small,.copy em{color:#c8a45e;font-size:11px;font-style:normal}.copy span{color:#b8ad9a;font-size:12px}.notice{margin:22px 3px;color:#918773;font-size:11px;line-height:1.8}.movies footer{display:flex;gap:20px;flex-wrap:wrap;margin:35px 0}.movies footer a{font-size:13px}
  `}</style>
 </main>;
}