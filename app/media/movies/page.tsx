"use client";
import Link from "next/link";
import { useState } from "react";

const collections = [
 {id:"salam",videoId:"ua_Xv-ahQMg",title:"سلام ميديا العربية",kind:"مسلسلات وأفلام تاريخية ودينية",desc:"أعمال تاريخية وإيمانية من القناة العربية.",url:"https://www.youtube.com/@SalamMedia-Arabic"},
 {id:"isqat",title:"إسقاط | ISQAT",kind:"وثائقيات إسلامية وتاريخية",desc:"سلاسل وثائقية عن الأنبياء والصحابة والتاريخ الإسلامي.",url:"https://isqatofficial.com/"},
 {id:"aljazeera",title:"الجزيرة 360",kind:"دراما ووثائقيات وبرامج",desc:"منصة عربية تضم أعمالًا درامية وأفلامًا وثائقية وبرامج؛ قد يتطلب بعض المحتوى اشتراكًا.",url:"https://www.aljazeera360.com/"},
 {id:"turath",title:"منصة التراث المرئية",kind:"أفلام تاريخية وثقافية",desc:"أفلام المؤسسة ولقاءاتها ومحاضراتها وتغطياتها المرئية.",url:"https://al-turath.org/ar/visual-channel"},
];
export default function MoviesPage(){
 const [selected,setSelected]=useState(collections[0]);
 return <main dir="rtl" className="movies">
  <Link href="/media" className="back">← العودة إلى الميديا</Link>
  <header><span>RESALAT KHAIR · CINEMA</span><h1>أفلام ومسلسلات هادفة</h1><p>اختر عملًا من المصادر الرسمية وشاهده داخل المنصة عندما يسمح المصدر بالتضمين.</p></header>
  <section className="player-wrap">
   <div className="player-head"><b>{selected.title}</b><a href={selected.url} target="_blank" rel="noreferrer">فتح المصدر الرسمي ↗</a></div>
   {selected.videoId ? <div className="player"><iframe key={selected.videoId} src={`https://www.youtube-nocookie.com/embed/${selected.videoId}?autoplay=1&rel=0`} title={selected.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></div> : <div className="unavailable"><b>المشاهدة المضمنة غير متاحة لهذا المصدر</b><p>افتح الموقع الرسمي للمشاهدة، وقد يتطلب اشتراكًا أو تسجيل دخول.</p><a href={selected.url} target="_blank" rel="noreferrer">انتقل للمصدر الرسمي ↗</a></div>}
  </section>
  <section className="collections">{collections.map(x=><button type="button" key={x.id} onClick={()=>setSelected(x)} className={selected.id===x.id?"item active":"item"}><span className="poster">▶<small>رسالة خير</small></span><span className="copy"><small>{x.kind}</small><b>{x.title}</b><span>{x.desc}</span><em>اضغط للمشاهدة أو فتح المصدر</em></span></button>)}</section>
  <footer><Link href="/tv">تلفزيون رسالة خير</Link><Link href="/radio">راديو رسالة خير</Link><Link href="/">الرئيسية</Link></footer>
  <style jsx>{`
.movies{max-width:1050px;margin:auto;padding:24px;color:#f4ead4;min-height:100vh;background:#0b0b0a}.back,.movies footer a{color:#d7b96d;text-decoration:none}.movies header{padding:38px 8px 22px}.movies header span{color:#c8a45e;letter-spacing:.18em;font-size:11px}.movies h1{font-size:clamp(29px,5vw,44px);color:#e7c77b;margin:12px 0}.movies header p{color:#b8ad9a;line-height:1.9}.player-wrap{padding:14px;border:1px solid #80653a;border-radius:18px;background:linear-gradient(130deg,#211b11,#10100e);margin-bottom:18px}.player-head{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:3px 4px 12px;color:#f0d99f}.player-head a,.unavailable a{color:#e7c77b;text-decoration:none;font-size:12px}.player{position:relative;width:100%;aspect-ratio:16/9;background:#000;border-radius:12px;overflow:hidden}.player iframe{position:absolute;inset:0;width:100%;height:100%;border:0}.unavailable{min-height:190px;display:grid;place-content:center;text-align:center;gap:10px;color:#f0d99f}.unavailable p{color:#b8ad9a;font-size:13px}.collections{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}.item{display:flex;align-items:center;gap:13px;text-align:right;padding:13px;border:1px solid #493b25;border-radius:15px;background:linear-gradient(130deg,#201a11,#111);color:inherit;cursor:pointer}.item.active{border-color:#d7b96d;background:#282012}.poster{display:grid;place-content:center;justify-items:center;gap:7px;flex:none;width:88px;height:88px;border:1px solid #987744;border-radius:12px;background:radial-gradient(circle,#4b3920,#10100e 72%);font-size:24px;color:#e7c77b}.poster small{font-size:9px}.copy{display:grid;gap:6px}.copy small{color:#c8a45e;font-size:11px}.copy b{color:#f0d99f}.copy span{color:#b8ad9a;font-size:12px;line-height:1.6}.copy em{color:#e7c77b;font-size:11px;font-style:normal}.movies footer{display:flex;gap:20px;flex-wrap:wrap;margin:35px 0}.movies footer a{font-size:13px}
`}</style>
 </main>;
}