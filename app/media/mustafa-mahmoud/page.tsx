"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Episode = { id: string; title: string; platform: "youtube" | "dailymotion"; source: string };
const episodes: Episode[] = [
  {id:"W-SIS-0rUWY",title:"لغة التخاطب في الحيوان",platform:"youtube",source:"القناة الرسمية للدكتور مصطفى محمود · YouTube"},
  {id:"_R7m05CKHIM",title:"الطب الهندي",platform:"youtube",source:"القناة الرسمية للدكتور مصطفى محمود · YouTube"},
  {id:"x2jb4pg",title:"الصراع من أجل البقاء – 2",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4pf",title:"كاموفلاج",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4rf",title:"الطفل المشاكس",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4pj",title:"فك طلاسم الكون",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4q8",title:"الشمس السوداء",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4qi",title:"أمطار حمضية",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4ps",title:"التخدير السحري",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4qf",title:"طبق سلطة بالهندسة الوراثية",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4po",title:"الصراع من أجل البقاء – 1",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4qk",title:"انتحار خلية",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4q3",title:"مهرجان العفاريت",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4q7",title:"هنا مسرحية ابن المخرج",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4p4",title:"صداقات عجيبة",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4pi",title:"استعمار المريخ",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4pq",title:"محفل تحت الماء",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4qa",title:"السم والترياق",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4pb",title:"بداية علم الوراثة",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4oz",title:"سباق البراغيث",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4r1",title:"الربو",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4pr",title:"حرب المياه",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4qd",title:"البحث عن شقة",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4pl",title:"الطب الصيني",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4pt",title:"الشريط الوراثي",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4q9",title:"الضفدعة الأسطورة",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4qh",title:"العلاج بالجينات",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4q1",title:"أطفال الأنابيب",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4p8",title:"إنسان الغابة",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
  {id:"x2jb4qe",title:"اللصوص",platform:"dailymotion",source:"القناة الرسمية للدكتور مصطفى محمود · Dailymotion"},
];

export default function MostafaMahmoudPage() {
  const [selected,setSelected]=useState(0);
  const [query,setQuery]=useState("");
  const [started,setStarted]=useState(false);
  const [playing,setPlaying]=useState(false);
  const [notice,setNotice]=useState("اختر حلقة من القائمة ثم اضغط تشغيل.");
  const current=episodes[selected];
  const visible=useMemo(()=>episodes.map((episode,index)=>({episode,index})).filter(({episode})=>episode.title.toLowerCase().includes(query.toLowerCase())),[query]);
  function choose(index:number){setSelected(index);setStarted(false);setPlaying(false);setNotice("الحلقة جاهزة للتشغيل داخل مشغل رسالة خير.");}
  function move(direction:-1|1){choose((selected+direction+episodes.length)%episodes.length);}
  function play(){
    if(current.platform==="dailymotion"){
      window.open(`https://www.dailymotion.com/video/${current.id}`,"_blank","noopener,noreferrer");
      setNotice("هذه الحلقة لا يتوفر لها تضمين مجاني موثّق حاليًا؛ فُتح المصدر الأصلي للمشاهدة.");
      return;
    }
    if(!started){setStarted(true);setPlaying(true);setNotice("جارٍ تشغيل الحلقة من القناة الرسمية على YouTube.");return;}
    const next=!playing;
    const frame=document.querySelector<HTMLIFrameElement>(".mm-frame iframe");
    frame?.contentWindow?.postMessage(JSON.stringify({event:"command",func:next?"playVideo":"pauseVideo",args:[]}),"https://www.youtube.com");
    setPlaying(next);setNotice(next?"التشغيل مستمر.":"تم إيقاف التشغيل مؤقتًا.");
  }
  async function fullscreen(){try{await document.querySelector<HTMLIFrameElement>(".mm-frame iframe")?.requestFullscreen();}catch{setNotice("ملء الشاشة غير متاح من المتصفح حاليًا.");}}
  return (
    <main dir="rtl" className="mm-page">
      <nav><Link href="/media">← مركز الميديا</Link><Link href="/">الرئيسية</Link></nav>
      <header><span className="eyebrow">RESALAT KHAIR · SCIENCE & FAITH</span><div className="symbol">🌌</div><h1>د. مصطفى محمود</h1><h2>العلم والإيمان</h2><p>أرشيف مرئي لحلقات برنامج العلم والإيمان، من قناة الدكتور مصطفى محمود على Dailymotion، داخل مشغل رسالة خير.</p></header>
      <section className="player">
        <div className="player-label"><span>● مشغل رسالة خير</span><small>{selected+1} / {episodes.length}</small></div>
        <div className="mm-frame">{current.platform==="youtube"&&started?<iframe key={current.id} src={`https://www.youtube.com/embed/${current.id}?autoplay=1&enablejsapi=1&origin=${typeof window!=="undefined"?window.location.origin:""}`} title={current.title} referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; fullscreen; picture-in-picture; web-share" allowFullScreen/>:<div className="placeholder"><span>▶</span><b>{current.title}</b><small>{current.platform==="youtube"?"اضغط تشغيل للمشاهدة داخل رسالة خير":"التضمين المجاني غير متاح لهذا المصدر حاليًا"}</small>{current.platform==="dailymotion"&&<a className="source-button" href={`https://www.dailymotion.com/video/${current.id}`} target="_blank" rel="noreferrer">مشاهدة الحلقة من المصدر ↗</a>}</div>}</div>
        <div className="now"><b>{current.title}</b><small>{notice}</small></div>
        <div className="controls"><button onClick={()=>move(-1)}>⏮ السابق</button><button className="main-control" onClick={play}>{current.platform==="youtube"&&playing?"Ⅱ إيقاف مؤقت":current.platform==="youtube"?"▶ تشغيل":"↗ مشاهدة الحلقة"} </button><button onClick={()=>move(1)}>التالي ⏭</button><button onClick={fullscreen}>⛶ ملء الشاشة</button></div>
        <p className="hint">الحلقات التي ثبت توفر تضمينها تُشغّل داخل المنصة من القناة الرسمية؛ والحلقات الأخرى تفتح من مصدرها الأصلي بدل عرض مشغل معطّل.</p>
        <a className="original" href={current.platform==="youtube"?`https://www.youtube.com/watch?v=${current.id}`:`https://www.dailymotion.com/video/${current.id}`} target="_blank" rel="noreferrer">فتح الحلقة في مصدرها الأصلي ↗</a>
      </section>
      <section className="episodes"><div className="section-head"><div><span>THE EPISODE COLLECTION</span><h2>أرشيف الحلقات</h2></div><b>{visible.length} حلقة متاحة</b></div>
        <input className="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث باسم الحلقة…"/>
        <div className="episode-grid">{visible.map(({episode,index})=><button className={selected===index?"episode active":"episode"} onClick={()=>choose(index)} key={episode.id}><span className="number">الحلقة {String(index+1).padStart(2,"0")}</span><span className="play">▶</span><b>{episode.title}</b><small>{episode.source}</small><em>{selected===index?"الحلقة المحددة":"تشغيل داخل المشغل ←"}</em></button>)}</div>
        {!visible.length&&<p className="empty">لا توجد حلقة بهذا الاسم في القائمة.</p>}
      </section>
      <section className="sources"><h2>المصادر والأرشيفات</h2><a href="https://www.dailymotion.com/user/MostafaMahmoudOfficial/videos" target="_blank" rel="noreferrer">القناة الرسمية على Dailymotion ↗</a><a href="https://vimeo.com/channels/198014" target="_blank" rel="noreferrer">أرشيف قناة الدكتور على Vimeo ↗</a><a href="https://www.youtube.com/@Science21Faith" target="_blank" rel="noreferrer">قناة Science21Faith على YouTube ↗</a><a href="https://play.anghami.com/podcast/1048656631" target="_blank" rel="noreferrer">أرشيف صوتي للبرنامج على أنغامي ↗</a></section>
      <footer><Link href="/media">العودة إلى مركز الميديا</Link><span>رسالة خير · محتوى هادف وأثر باقٍ</span></footer>
      <style jsx>{`
      .mm-page{min-height:100vh;max-width:1200px;margin:auto;padding:22px clamp(14px,4vw,42px);background:radial-gradient(ellipse at 50% 0%,#302414,#090908 70%);color:#f4ead4}
      nav,footer{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap}nav a,footer a,.original{color:#d8b96d;text-decoration:none;font-size:13px}
      header{text-align:center;padding:42px 10px 28px}header .eyebrow,.section-head span{font-size:10px;letter-spacing:.18em;color:#c8a45e}.symbol{font-size:38px;margin:18px 0 8px}header h1{font-size:clamp(32px,6vw,52px);color:#e8ca80;margin:8px}header h2{font-size:22px;color:#f2e4c5;margin:8px}header p{max-width:660px;margin:12px auto;color:#b8ad9a;line-height:2;font-size:14px}
      .player{padding:15px;border:1px solid #6b532c;border-radius:18px;background:linear-gradient(145deg,#211a10,#100f0c)}.player-label{display:flex;justify-content:space-between;color:#e8ca80;font-size:12px;margin:0 0 12px}.player-label small{color:#b8ad9a}.mm-frame{position:relative;aspect-ratio:16/9;background:#000;border:4px solid #342918;border-radius:12px;overflow:hidden}.mm-frame iframe{width:100%;height:100%;border:0}.placeholder{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:radial-gradient(ellipse at center,#211a10,#050505 75%);text-align:center}.placeholder span,.play{display:grid;place-items:center;width:46px;height:46px;border:1px solid #d7b96d;border-radius:50%;background:#d7b96d;color:#17130b}.placeholder b{color:#f0d99f}.placeholder small,.hint{color:#a99c83;font-size:11px}.source-button{margin-top:8px;padding:10px 16px;border:1px solid #d7b96d;border-radius:24px;background:#d7b96d;color:#17130b;text-decoration:none;font-size:12px;font-weight:800}.now{display:grid;gap:5px;text-align:center;padding:13px}.now b{color:#f0d99f}.now small{font-size:11px;color:#a99c83}.controls{display:flex;justify-content:center;gap:9px;flex-wrap:wrap}.controls button{border:1px solid #d2ad67;border-radius:30px;padding:10px 18px;background:linear-gradient(135deg,#e4c47e,#b88b3d);color:#17130b;font-weight:800;cursor:pointer}.controls .main-control{background:#f0d99f}.hint{text-align:center;margin:12px 0}.original{display:block;text-align:center;text-decoration:underline}
      .episodes{margin-top:34px}.section-head{display:flex;align-items:end;justify-content:space-between;gap:12px;margin-bottom:14px}.section-head h2,.sources h2{font-size:22px;color:#e8ca80;margin:7px 0}.section-head>b{font-size:11px;color:#a99c83}.search{display:block;width:100%;box-sizing:border-box;margin:14px 0;padding:12px 14px;border:1px solid #65502c;border-radius:10px;background:#0c0b09;color:#fff;font:inherit;font-size:13px;outline:none}.episode-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px}.episode{position:relative;min-height:170px;padding:18px;border:1px solid #493b25;border-radius:14px;background:linear-gradient(145deg,#211a10,#100f0c);color:inherit;text-align:right;display:flex;flex-direction:column;align-items:flex-start;gap:10px;cursor:pointer}.episode:hover,.episode.active{border-color:#d7b96d;background:#241c11}.number{font-size:11px;color:#c8a45e}.episode b{font-size:13px;color:#f0d99f}.episode small{font-size:10px;color:#a99c83}.episode em{font-size:11px;font-style:normal;color:#d8b96d;margin-top:auto}.sources{margin:34px 0;padding:20px;border:1px solid #493b25;border-radius:14px;background:#14110d;display:grid;gap:12px}.sources a{font-size:13px;color:#d8b96d;text-decoration:none}.empty{text-align:center;color:#a99c83}footer{border-top:1px solid #3e3322;padding:18px 0;color:#8f826a;font-size:11px}
      @media(max-width:600px){.episode-grid{grid-template-columns:1fr}.controls button{padding:10px 13px;font-size:12px}}
      `}</style>
    </main>
  );
}
