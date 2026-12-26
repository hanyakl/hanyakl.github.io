"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

type Work = { id:string; title:string; type:"فيلم كامل"|"مسلسل"; genre:string; videoId:string; episode?:string; description:string; };
const works:Work[] = [
 {id:"cave",title:"أصحاب الكهف",type:"فيلم كامل",genre:"قصة قرآنية · تاريخي",videoId:"TGfxXJgw_WE",description:"الفيلم التاريخي عن الفتية الذين آمنوا بربهم ولجؤوا إلى الكهف."},
 {id:"solomon",title:"مملكة سليمان",type:"فيلم كامل",genre:"أنبياء · تاريخي",videoId:"2TUDe6OkMBE",description:"عمل تاريخي عن النبي سليمان عليه السلام وحكمته."},
 {id:"moses",title:"النبي موسى",type:"فيلم كامل",genre:"أنبياء · تاريخي",videoId:"ORbID2VOA0k",description:"فيلم تاريخي تدور أحداثه في زمن النبي موسى عليه السلام."},
 {id:"ibrahim",title:"إبراهيم خليل الله",type:"فيلم كامل",genre:"أنبياء · تاريخي",videoId:"Ry2nVnzVlIY",description:"قصة النبي إبراهيم عليه السلام ومواجهته لعبادة الأصنام."},
 {id:"ayoub",title:"النبي أيوب",type:"فيلم كامل",genre:"أنبياء · إيماني",videoId:"WQlAF3nlRk0",description:"قصة الصبر والابتلاء في حياة النبي أيوب عليه السلام."},
 {id:"mary",title:"مريم المقدسة",type:"فيلم كامل",genre:"سيرة · تاريخي",videoId:"p-15KtC00vY",description:"فيلم تاريخي عن السيدة مريم عليها السلام."},
 {id:"yusuf-film",title:"يوسف وزليخا",type:"فيلم كامل",genre:"دراما تاريخية",videoId:"cMtuVz6KV94",description:"النسخة السينمائية المستوحاة من قصة يوسف الصديق عليه السلام."},
 {id:"yusuf",title:"يوسف الصديق",type:"مسلسل",genre:"45 حلقة · سيرة نبوية",videoId:"ua_Xv-ahQMg",episode:"الحلقة الأولى",description:"المسلسل التاريخي عن قصة النبي يوسف عليه السلام."},
 {id:"mukhtar",title:"المختار الثقفي",type:"مسلسل",genre:"تاريخي · 4K",videoId:"h6iXCXIfbyc",episode:"الحلقة الأولى",description:"مسلسل تاريخي عن سيرة المختار الثقفي وأحداث ما بعد كربلاء."},
 {id:"muhammad",title:"محمد رسول الله ﷺ",type:"مسلسل",genre:"السيرة النبوية · 5 حلقات",videoId:"futKTVTBoGE",episode:"الحلقة الأولى",description:"مسلسل تاريخي يتناول طفولة النبي محمد ﷺ."},
];
const episodes:Record<string,{label:string;videoId:string}[]> = {
 yusuf:[{label:"الحلقة 1",videoId:"ua_Xv-ahQMg"},{label:"الحلقة 11",videoId:"50GIIN1NSps"},{label:"الحلقة 41",videoId:"mDshjEISJ-A"},{label:"الحلقة 44",videoId:"R9qReeQG4Fk"}],
};
export default function MoviesPage(){
 const [kind,setKind]=useState<"الكل"|"فيلم كامل"|"مسلسل">("الكل");
 const [selected,setSelected]=useState<Work>(works[0]);
 const [episode,setEpisode]=useState("");
 const visible=useMemo(()=>works.filter(w=>kind==="الكل"||w.type===kind),[kind]);
 const activeEpisode=episodes[selected.id]?.find(e=>e.label===episode);
 const videoId=activeEpisode?.videoId||selected.videoId;
 const choose=(work:Work)=>{setSelected(work);setEpisode("");};
 return <main dir="rtl" className="movies">
  <Link href="/media" className="back">← العودة إلى الميديا</Link>
  <header><span>RESALAT KHAIR · CINEMA</span><h1>مكتبة الأفلام والمسلسلات</h1><p>أعمال مرئية من القنوات الرسمية، تعمل داخل مشغّل رسالة خير دون الانتقال إلى صفحة خارجية.</p></header>
  <section className="player-wrap">
   <div className="player-head"><div><b>{selected.title}</b><small>{selected.type} · {selected.genre} {activeEpisode ? "· "+activeEpisode.label : selected.episode ? "· "+selected.episode : ""}</small></div><span className="live">مشاهدة داخل المنصة</span></div>
   <div className="player"><iframe key={videoId} src={"https://www.youtube-nocookie.com/embed/"+videoId+"?autoplay=0&rel=0&modestbranding=1"} title={selected.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></div>
   <p className="description">{selected.description}</p>
   {episodes[selected.id]&&<div className="episodes"><b>اختيار الحلقة</b>{episodes[selected.id].map(e=><button key={e.label} className={episode===e.label?"episode active":"episode"} onClick={()=>setEpisode(e.label)}>{e.label}</button>)}</div>}
  </section>
  <div className="filters">{(["الكل","فيلم كامل","مسلسل"] as const).map(k=><button key={k} onClick={()=>setKind(k)} className={kind===k?"filter active":"filter"}>{k==="الكل"?"كل الأعمال":k==="فيلم كامل"?"الأفلام":"المسلسلات"}</button>)}</div>
  <section className="catalog">{visible.map(w=><button type="button" key={w.id} onClick={()=>choose(w)} className={selected.id===w.id?"work active":"work"}><span className="poster">▶<small>{w.type}</small></span><span className="copy"><b>{w.title}</b><small>{w.genre}</small><span>{w.description}</span><em>▶ تشغيل الآن داخل رسالة خير</em></span></button>)}</section>
  <p className="notice">المحتوى يُعرض من مشغّل YouTube المضمّن التابع للناشر الرسمي؛ قد تظهر قيود جغرافية أو إعدادات يفرضها صاحب الحقوق، ولا يمكن تجاوزها من داخل المنصة.</p>
  <footer><Link href="/tv">تلفزيون رسالة خير</Link><Link href="/radio">راديو رسالة خير</Link><Link href="/">الرئيسية</Link></footer>
  <style jsx>{`
.movies{max-width:1100px;margin:auto;padding:24px;color:#f4ead4;min-height:100vh;background:#0b0b0a}.back,.movies footer a{color:#d7b96d;text-decoration:none}.movies header{padding:38px 8px 22px}.movies header span{color:#c8a45e;letter-spacing:.18em;font-size:11px}.movies h1{font-size:clamp(29px,5vw,44px);color:#e7c77b;margin:12px 0}.movies header p,.description{color:#b8ad9a;line-height:1.9}.player-wrap{padding:14px;border:1px solid #80653a;border-radius:18px;background:linear-gradient(130deg,#211b11,#10100e);margin-bottom:18px}.player-head{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:3px 4px 12px;color:#f0d99f}.player-head div{display:grid;gap:5px}.player-head small{color:#b8ad9a;font-size:11px}.live{color:#d7b96d;font-size:11px}.player{position:relative;width:100%;aspect-ratio:16/9;background:#000;border-radius:12px;overflow:hidden}.player iframe{position:absolute;inset:0;width:100%;height:100%;border:0}.description{font-size:13px;margin:10px 3px}.filters{display:flex;gap:9px;flex-wrap:wrap;margin:18px 0}.filter,.episode{border:1px solid #5a482a;border-radius:30px;padding:9px 18px;color:#d9c79d;background:#17140f;cursor:pointer}.filter.active,.episode.active{border-color:#d7b96d;background:#342817;color:#ffe5a6}.catalog{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}.work{display:flex;align-items:center;gap:13px;text-align:right;padding:13px;border:1px solid #493b25;border-radius:15px;background:linear-gradient(130deg,#201a11,#111);color:inherit;cursor:pointer}.work.active{border-color:#d7b96d;background:#282012}.poster{display:grid;place-content:center;justify-items:center;gap:7px;flex:none;width:88px;height:100px;border:1px solid #987744;border-radius:12px;background:radial-gradient(circle,#4b3920,#10100e 72%);font-size:24px;color:#e7c77b}.poster small{font-size:10px}.copy{display:grid;gap:6px}.copy b{color:#f0d99f}.copy small{color:#c8a45e;font-size:11px}.copy span{color:#b8ad9a;font-size:12px;line-height:1.6}.copy em{color:#e7c77b;font-size:11px;font-style:normal}.episodes{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:12px 3px 2px;color:#e7c77b;font-size:12px}.notice{margin:22px 3px;color:#918773;font-size:11px;line-height:1.8}.movies footer{display:flex;gap:20px;flex-wrap:wrap;margin:35px 0}.movies footer a{font-size:13px}
`}</style>
 </main>;
}
