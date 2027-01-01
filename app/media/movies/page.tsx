"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

type Category = "أفلام إسلامية" | "مسلسلات إسلامية" | "خطب ودروس" | "أطفال وكرتون" | "قصص الأنبياء" | "السيرة النبوية" | "قصص الصحابة" | "تفسير القرآن" | "الحديث النبوي" | "فقه وعبادات";
type Work = { id:string; title:string; description:string; source:string; detailUrl:string; posterUrl?:string; streamUrl?:string; mediaType?:"audio"|"video"; category:Category; license?:string; year?:string };

const featured: Work[] = [
  { id:"kids-islamweb", title:"بنين وبنات – كرتون إسلامي وقصص الأنبياء", description:"القناة الرسمية لموقع إسلام ويب: قصص الأنبياء، حياة النبي ﷺ، القرآن، الأخلاق وعظماء الإسلام.", source:"قناة بنين وبنات الرسمية · Islamweb", detailUrl:"https://www.youtube.com/playlist?list=UU pnXhjyFQL5JJMBqN215skg".replace(" ",""), category:"أطفال وكرتون" },
  { id:"kids-alam", title:"عالم الأطفال – عمر وإخوته وعائشة وصديقاتها", description:"رسوم متحركة إسلامية وقصص تربوية للأطفال عن الآداب والعبادات والسيرة والقيم.", source:"قناة عالم الأطفال · مركز الدعوة الإسلامية", detailUrl:"https://www.youtube.com/playlist?list=UU F_3yXu5rVcWPrRggtlocJw".replace(" ",""), category:"أطفال وكرتون" },
  { id:"sultan", title:"السلطان والقديس", description:"وثائقي تاريخي عن صلاح الدين الأيوبي والقديس فرنسيس.", source:"Unity Productions Foundation", detailUrl:"https://www.youtube.com/watch?v=53h52Vp0pus", posterUrl:"https://i.ytimg.com/vi/53h52Vp0pus/hqdefault.jpg", category:"أفلام إسلامية", year:"2025" },
  { id:"series-kalim", title:"كليم الله – مسلسل سيرة موسى عليه السلام", description:"مسلسل رسوم متحركة يتناول قصة موسى عليه السلام.", source:"قائمة تشغيل YouTube", detailUrl:"https://www.youtube.com/playlist?list=PLEbF07nYAB8I3d4lV_xK_Y_yI6Xf8rZ-Y", category:"مسلسلات إسلامية" },
  { id:"series-human", title:"قصص الإنسان في القرآن", description:"حلقات قصصية مستوحاة من القصص الواردة في القرآن الكريم.", source:"قائمة تشغيل YouTube", detailUrl:"https://www.youtube.com/playlist?list=PLJ0WU3XQoz49XWayvM7-m1N5ZgNNHL7fK", category:"مسلسلات إسلامية" },
  { id:"movie-angelos", title:"أصحاب الكهف – فيلم تاريخي", description:"قصة الفتية الذين آووا إلى الكهف وثباتهم على الإيمان.", source:"Salam Media Arabic · القناة موثقة", detailUrl:"https://www.youtube.com/watch?v=13S39pvPYlI", posterUrl:"https://i.ytimg.com/vi/13S39pvPYlI/hqdefault.jpg", category:"أفلام إسلامية", year:"1997" },
  { id:"movie-ibrahim", title:"النبي إبراهيم عليه السلام – فيلم", description:"قصة دعوة إبراهيم عليه السلام ومواجهته لعبادة الأصنام.", source:"Salam Media Arabic · القناة موثقة", detailUrl:"https://www.youtube.com/watch?v=08U_rDu1_1w", posterUrl:"https://i.ytimg.com/vi/08U_rDu1_1w/hqdefault.jpg", category:"أفلام إسلامية", year:"2005" },
  { id:"series-yusuf", title:"النبي يوسف الصديق – مسلسل", description:"مسلسل تاريخي يروي قصة يوسف عليه السلام، وتبدأ المشاهدة من الحلقة الأولى.", source:"Salam Media Arabic · القناة موثقة", detailUrl:"https://www.youtube.com/watch?v=ua_Xv-ahQMg", posterUrl:"https://i.ytimg.com/vi/ua_Xv-ahQMg/hqdefault.jpg", category:"مسلسلات إسلامية", year:"2009" },
  { id:"series-muhammad", title:"محمد رسول الله ﷺ – مسلسل", description:"عمل تاريخي يتناول بدايات السيرة النبوية وطفولة النبي ﷺ.", source:"Salam Media Arabic · القناة موثقة", detailUrl:"https://www.youtube.com/watch?v=futKTVTBoGE", posterUrl:"https://i.ytimg.com/vi/futKTVTBoGE/hqdefault.jpg", category:"مسلسلات إسلامية", year:"2015" },





  { id:"lesson-sharawi-tafsir", title:"تفسير القرآن الكريم – الحلقة الأولى | الشيخ الشعراوي", description:"درس من القناة الرسمية للشيخ محمد متولي الشعراوي.", source:"القناة الرسمية للشعراوي · YouTube", detailUrl:"https://www.youtube.com/watch?v=xFkb3lx9qNw", posterUrl:"https://i.ytimg.com/vi/xFkb3lx9qNw/hqdefault.jpg", category:"خطب ودروس" },
  { id:"lesson-sharawi-quran", title:"معجزة الرسول ﷺ – القرآن الكريم | الشيخ الشعراوي", description:"محاضرة منشورة على القناة الرسمية للشيخ الشعراوي.", source:"القناة الرسمية للشعراوي · YouTube", detailUrl:"https://www.youtube.com/watch?v=oTKd0r0q8Wg", posterUrl:"https://i.ytimg.com/vi/oTKd0r0q8Wg/hqdefault.jpg", category:"خطب ودروس" },
  { id:"lesson-binbaz-time", title:"الوقت وأهميته في حياة المسلم | الشيخ ابن باز", description:"محاضرة للشيخ عبدالعزيز بن باز من القناة الرسمية وموقعه الرسمي.", source:"القناة الرسمية وموقع ابن باز", detailUrl:"https://www.youtube.com/watch?v=2x-ew0ylTxA", posterUrl:"https://i.ytimg.com/vi/2x-ew0ylTxA/hqdefault.jpg", category:"خطب ودروس" },
  { id:"lesson-nabulsi-science", title:"الإعجاز العلمي وعظمة الله عز وجل | د. محمد راتب النابلسي", description:"درس مرئي للدكتور محمد راتب النابلسي، منشور في مكتبة المعهد العالمي للإعجاز القرآني.", source:"مكتبة المعهد العالمي للإعجاز القرآني · YouTube", detailUrl:"https://www.youtube.com/watch?v=uJlkYYuLskk", posterUrl:"https://i.ytimg.com/vi/uJlkYYuLskk/hqdefault.jpg", category:"خطب ودروس" },
  { id:"lesson-uthaymeen-arabic", title:"اللغة العربية هي لغة الإسلام | الشيخ ابن عثيمين", description:"مادة مرئية للشيخ محمد بن صالح العثيمين.", source:"مادة مرئية منشورة على YouTube", detailUrl:"https://www.youtube.com/watch?v=HbkdT7W52oo", posterUrl:"https://i.ytimg.com/vi/HbkdT7W52oo/hqdefault.jpg", category:"خطب ودروس" },
  { id:"kids-omarhana", title:"عمر وهنا – رسوم إسلامية للأطفال", description:"حلقات كرتونية تعليمية تساعد الأطفال على تعلم القيم الإسلامية.", source:"Omar & Hana Arabic", detailUrl:"https://www.youtube.com/watch?v=j0OmXYgt3BY", posterUrl:"https://i.ytimg.com/vi/j0OmXYgt3BY/hqdefault.jpg", category:"أطفال وكرتون" },
  { id:"kids-prophets", title:"قصص الحيوان في القرآن – للأطفال", description:"قصص تربوية مستوحاة من قصص الحيوان الواردة في القرآن الكريم.", source:"قائمة تشغيل YouTube", detailUrl:"https://www.youtube.com/playlist?list=PLhIKf_ywHzdyb5bfY1UPDzF7EPz_56qE3", category:"أطفال وكرتون" },
];

const scholarLibraries = [
  { name:"الشيخ محمد متولي الشعراوي", detail:"تفسير القرآن الكريم وخواطر إيمانية وصوتيات", source:"الصوتيات · إسلام ويب", url:"https://audio.islamweb.net/audio/index.php?page=lecview&read=0&sid=772" },
  { name:"الشيخ عبد العزيز بن باز", detail:"فتاوى ودروس ومحاضرات ومواد صوتية ومرئية", source:"الموقع الرسمي لمؤسسة ابن باز الخيرية", url:"https://binbaz.org.sa/" },
  { name:"الشيخ محمد بن صالح العثيمين", detail:"مكتبة صوتية واسعة في التفسير والفقه والخطب", source:"الموقع الرسمي للشيخ", url:"https://www.ibnuthaymeen.com/audios" },
  { name:"الدكتور محمد راتب النابلسي", detail:"دروس ومحاضرات ومكتبة صوتية ومرئية", source:"موسوعة النابلسي للعلوم الإسلامية", url:"https://www.nabulsi.com/" },
  { name:"علماء ودعاة – مكتبة متنوعة", detail:"فهرس محاضرين ودعاة ومواد صوتية مصنفة", source:"الصوتيات · إسلام ويب", url:"https://audio.islamweb.net/audio/" },
];

const categories: {name:Category; icon:string; description:string}[] = [
  {name:"أفلام إسلامية",icon:"🎬",description:"أفلام هادفة وسير وشخصيات إسلامية"},
  {name:"مسلسلات إسلامية",icon:"📺",description:"مسلسلات تاريخية وسير إسلامية"},
  {name:"خطب ودروس",icon:"🎙️",description:"خطب ومحاضرات ودروس علمية"},
  {name:"أطفال وكرتون",icon:"🧒",description:"قصص تربوية وقيم إسلامية للصغار"},
  {name:"قصص الأنبياء",icon:"🕊️",description:"قصص الأنبياء من القرآن والسنة"},
  {name:"السيرة النبوية",icon:"🕌",description:"مواقف السيرة والغزوات والهجرة"},
  {name:"قصص الصحابة",icon:"⭐",description:"سير الصحابة والخلفاء الراشدين"},
  {name:"تفسير القرآن",icon:"📖",description:"تفسير الآيات وعلوم القرآن"},
  {name:"الحديث النبوي",icon:"📜",description:"شرح الأحاديث والسنة النبوية"},
  {name:"فقه وعبادات",icon:"🤲",description:"الصلاة والصيام والفقه والفتاوى"},
];

function youtubeId(url:string){try{const u=new URL(url);if(u.hostname.includes("youtu.be"))return u.pathname.slice(1).split("/")[0];if(u.hostname.includes("youtube.com")){if(u.pathname==="/watch")return u.searchParams.get("v")??"";const p=u.pathname.split("/").filter(Boolean);if(["embed","shorts","live"].includes(p[0]))return p[1]??"";}}catch{}return "";}
function youtubePlaylistId(url:string){try{return new URL(url).searchParams.get("list")??""}catch{return ""}}
// IDs verified against the official YouTube channel pages.
const channelIds:Record<string,string>={
 "@AlHuwayni":"UC43bHWI3eZwfxOONWdQBi-w",
 "@ibnothaimeentv":"UCtF3YygTiodnYSw8vD3UJtQ",
 "@Nabulsi1":"UCWwjNOhSoL-AC_IM3_SB66w",
 "@alsharawiofficial":"UCijSEIUA72pyzSNOf_lx5ng",
};
function youtubeChannelUploads(url:string){
 try{
  const u=new URL(url);const handle=u.pathname.match(/^\/@[^/]+/);
  const channel=u.pathname.match(/^\/channel\/(UC[a-zA-Z0-9_-]+)/);
  const id=channel?.[1]??(handle?channelIds[handle[0]]:"");
  return id?(id.startsWith("UC")?"UU"+id.slice(2):id):"";
 }catch{return ""}
}
function canPlayInside(url:string){return Boolean(youtubeId(url)||youtubePlaylistId(url)||youtubeChannelUploads(url));}
function youtubeEmbedUrl(url:string){
 const video=youtubeId(url),playlist=youtubePlaylistId(url),uploads=youtubeChannelUploads(url);
 const origin=typeof window!=="undefined"?"&origin="+encodeURIComponent(window.location.origin):"";
 if(video)return "https://www.youtube-nocookie.com/embed/"+video+"?autoplay=1&controls=1&playsinline=1&rel=0&enablejsapi=1"+origin;
 if(playlist)return "https://www.youtube-nocookie.com/embed/videoseries?list="+playlist+"&autoplay=1&controls=1&playsinline=1&enablejsapi=1"+origin;
 if(uploads)return "https://www.youtube-nocookie.com/embed/videoseries?list="+uploads+"&autoplay=1&controls=1&playsinline=1&enablejsapi=1"+origin;
 return "";
}
function classify(title:string):Category{
  if(/صحابي|صحابة|الصحابة|الخلفاء|companions|sahaba|abu bakr|umar ibn/i.test(title))return "قصص الصحابة";
  if(/تفسير|tafsir|tafseer|quran commentary|الشعراوي|السعدي/i.test(title))return "تفسير القرآن";
  if(/حديث|الحديث|السنة|hadith|hadeeth|sunnah|البخاري|مسلم/i.test(title))return "الحديث النبوي";
  if(/فقه|عبادات|فتاوى|صلاة|الصيام|زكاة|fiqh|worship|prayer|fasting|zakat/i.test(title))return "فقه وعبادات";
  if(/سيرة|السيرة|غزوة|غزوات|هجرة|seerah|sirah|biography|prophet muhammad/i.test(title))return "السيرة النبوية";
  if(/نبي|الأنبياء|أنبياء|موسى|إبراهيم|يوسف|نوح|عيسى|prophet|prophets|moses|ibrahim|yusuf/i.test(title))return "قصص الأنبياء";
  if(/طفل|أطفال|كرتون|انيميشن|animation|cartoon|kids|children|قصة.*صغير/i.test(title))return "أطفال وكرتون";
  if(/خطبة|خطب|درس|دروس|محاضرة|محاضرات|موعظة|lecture|sermon|khutbah|lesson/i.test(title))return "خطب ودروس";
  if(/مسلسل|حلقات|الحلقة|series|episode|season/i.test(title))return "مسلسلات إسلامية";
  return "أفلام إسلامية";
}

export default function MoviesPage(){
 const [works,setWorks]=useState<Work[]>(featured),[active,setActive]=useState<Category>("أفلام إسلامية"),[query,setQuery]=useState(""),[loading,setLoading]=useState(true),[selected,setSelected]=useState<Work|null>(featured.find(w=>w.category==="أفلام إسلامية")??null),[playing,setPlaying]=useState(false),[started,setStarted]=useState(false),[autoAdvance,setAutoAdvance]=useState(false),[notice,setNotice]=useState("اختر مادة إسلامية من التصنيفات لعرضها هنا.");
 const videoRef=useRef<HTMLVideoElement>(null),audioRef=useRef<HTMLAudioElement>(null),frameRef=useRef<HTMLIFrameElement>(null),screenRef=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  if(!autoAdvance||!selected)return;
  setAutoAdvance(false);
  if(selected.streamUrl){
   const media=selected.mediaType==="audio"?audioRef.current:videoRef.current;
   if(media) void media.play().then(()=>{setPlaying(true);setNotice("انتقلت تلقائيًا إلى المادة التالية.");}).catch(()=>{setPlaying(false);setNotice("تعذر التشغيل التلقائي للمادة التالية؛ اضغط تشغيل.");});
  }else if(canPlayInside(selected.detailUrl)){
   setStarted(true);setPlaying(true);setNotice("جارٍ تشغيل المادة التالية داخل المشغل.");
  }
 },[selected,autoAdvance]);

 useEffect(()=>{let live=true;fetch("/api/media/library",{cache:"no-store"}).then(r=>r.json()).then(data=>{if(!live)return;const items:Work[]=(data.items??[]).map((x:any)=>({id:"ia-"+x.id,title:x.title,description:x.description||"مادة مرئية من مصدر مفتوح.",source:x.source||"Internet Archive",detailUrl:x.detailUrl,posterUrl:x.posterUrl,streamUrl:x.streamUrl,mediaType:x.mediaType,category:x.category||classify(x.title),license:x.license,year:x.year}));const merged=[...featured,...items];const seenIds=new Set<string>();const seenUrls=new Set<string>();const unique=merged.filter(w=>{const id=w.id.trim().toLowerCase();const url=w.detailUrl.trim().toLowerCase();if(seenIds.has(id)||seenUrls.has(url))return false;seenIds.add(id);seenUrls.add(url);return true;});setWorks(unique);}).catch(()=>{}).finally(()=>{if(live)setLoading(false)});return()=>{live=false}},[]);
 const visible=useMemo(()=>works.filter(w=>w.category===active&&[w.title,w.description,w.source].join(" ").toLowerCase().includes(query.toLowerCase())),[works,active,query]);
 function choose(w:Work){setAutoAdvance(false);setSelected(w);setPlaying(false);setStarted(false);setNotice("المادة جاهزة. اضغط تشغيل.");[videoRef.current,audioRef.current].forEach(media=>{if(media){media.pause();media.removeAttribute("src");media.load();}});}
 function moveSelection(direction:-1|1){if(!visible.length)return;const index=selected?visible.findIndex(w=>w.id===selected.id):-1;const nextIndex=index<0?(direction===1?0:visible.length-1):(index+direction+visible.length)%visible.length;choose(visible[nextIndex]);}
 function play(){if(!selected)return;if(selected.streamUrl){const media=selected.mediaType==="audio"?audioRef.current:videoRef.current;if(media){if(media.paused)void media.play().then(()=>{setPlaying(true);setNotice("يعمل المحتوى الآن.");}).catch(()=>{setPlaying(false);setNotice("تعذر التشغيل من المصدر حاليًا؛ جرّب فتح المصدر الأصلي.");});else media.pause();}return;}if(canPlayInside(selected.detailUrl)){if(!started){setStarted(true);setPlaying(true);setNotice("جارٍ فتح العرض داخل المشغل.");}else{const next=!playing;frameRef.current?.contentWindow?.postMessage(JSON.stringify({event:"command",func:next?"playVideo":"pauseVideo",args:[]}),"*");setPlaying(next);}}}
 async function fullscreen(){try{if(screenRef.current&&!document.fullscreenElement)await screenRef.current.requestFullscreen();else if(document.fullscreenElement)await document.exitFullscreen()}catch{setNotice("ملء الشاشة غير مدعوم في هذا المتصفح.")}}
 return <main className="rk-media" dir="rtl">
  <nav><Link href="/media">← مركز الميديا</Link><Link href="/">الرئيسية</Link></nav>
  <header className="intro"><span>RESALAT KHAIR · ISLAMIC MEDIA</span><h1>المشاهدة الهادفة</h1><p>محتوى إسلامي نافع للأسرة: أفلام، مسلسلات، خطب، دروس، وبرامج أطفال.</p></header>
  <section className="categories">{categories.map(c=><button key={c.name} className={active===c.name?"category active":"category"} onClick={()=>{setAutoAdvance(false);setActive(c.name);setSelected(works.find(w=>w.category===c.name)??null);setPlaying(false);setStarted(false);setNotice("اختر مادة من هذا القسم لبدء المشاهدة.");}}><span>{c.icon}</span><b>{c.name}</b><small>{c.description}</small></button>)}</section>
  <section className="theater">
   <div className="screen-head"><span>● شاشة رسالة خير</span><small>{active}</small></div>
   <div className="screen" ref={screenRef}>
    {selected?.streamUrl?(selected.mediaType==="audio"?<audio ref={audioRef} key={selected.id} src={selected.streamUrl} controls preload="metadata" onPlay={()=>{setPlaying(true);setNotice("يعمل المحتوى الصوتي الآن.");}} onPause={()=>setPlaying(false)} onWaiting={()=>setNotice("جارٍ تحميل الصوت من المصدر…")} onStalled={()=>setNotice("توقف تحميل الصوت مؤقتًا؛ انتظر قليلًا أو افتح المصدر الأصلي.")} onCanPlay={()=>setNotice("الصوت جاهز للتشغيل.")} onEnded={()=>{moveSelection(1);}} onError={()=>{setPlaying(false);setNotice("تعذر تحميل الصوت من المصدر؛ استخدم رابط المصدر الأصلي أسفل المشغل.");}}/>:<video ref={videoRef} key={selected.id} src={selected.streamUrl} controls playsInline preload="metadata" onPlay={()=>{setPlaying(true);setNotice("يعمل الفيديو الآن.");}} onPause={()=>setPlaying(false)} onWaiting={()=>setNotice("جارٍ تحميل الفيديو…")} onStalled={()=>setNotice("توقف تحميل الفيديو مؤقتًا؛ تحقق من الاتصال أو افتح المصدر الأصلي.")} onCanPlay={()=>setNotice("الفيديو جاهز للتشغيل.")} onEnded={()=>{moveSelection(1);}} onError={()=>{setPlaying(false);setNotice("تعذر تشغيل ملف الفيديو من المصدر؛ استخدم رابط المصدر الأصلي أسفل المشغل.");}}/>):
     selected&&canPlayInside(selected.detailUrl)?started?<iframe ref={frameRef} key={selected.id} src={youtubeEmbedUrl(selected.detailUrl)} title={selected.title} referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write" allowFullScreen onError={()=>{setPlaying(false);setNotice("تعذر تضمين هذا الفيديو من YouTube. استخدم زر المصدر الأصلي للمشاهدة.");}}/>:<div className="placeholder"><span>▶</span><b>{selected.title}</b><small>اضغط تشغيل لعرض الحلقات داخل المنصة</small></div>:
     <div className="placeholder"><span>✦</span><b>اختر محتوى إسلاميًا</b><small>اختر عملاً من القائمة أسفل الشاشة</small></div>}
   </div>
   <div className="now"><b>{selected?.title??"لم يتم اختيار محتوى"}</b><small>{notice}</small></div>
   <div className="controls"><button onClick={()=>moveSelection(-1)} disabled={!visible.length}>⏮ السابق</button><button onClick={play} disabled={!selected}>{playing?"Ⅱ إيقاف مؤقت":"▶ تشغيل"}</button><button onClick={()=>moveSelection(1)} disabled={!visible.length}>التالي ⏭</button><button onClick={fullscreen}>⛶ ملء الشاشة</button></div>
   {selected&&<a className="source" href={selected.detailUrl} target="_blank" rel="noopener noreferrer">المصدر الأصلي ↗</a>}
  </section>
  <section className="catalog"><div className="catalog-title"><div><small>ISLAMIC COLLECTION</small><h2>{active}</h2></div><span>{visible.length} مادة</span></div>
   <input className="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={"ابحث في "+active+"…"} />
   {loading?<p className="empty">جارٍ تجهيز المحتوى…</p>:visible.length?<div className="grid">{visible.map(w=><button key={w.id} className={selected?.id===w.id?"work selected":"work"} onClick={()=>choose(w)}><span className="poster" style={w.posterUrl?{backgroundImage:"linear-gradient(0deg,#0009,#0001),url("+w.posterUrl+")"}:undefined}>▶</span><span className="details"><b>{w.title}</b><small>{w.category}{w.year?" · "+w.year:""}</small><em>{w.description}</em><em>{w.license?"ترخيص مفتوح":"من المصدر الأصلي"}</em></span></button>)}</div>:<p className="empty">لا توجد مواد متاحة في هذا القسم حاليًا. ستظهر هنا المواد التي يجري التحقق من مصدرها وإتاحتها.</p>}
  </section>
  <section className="scholar-libraries">
   <div className="catalog-title"><div><small>TRUSTED KNOWLEDGE SOURCES</small><h2>مكتبات العلماء والدعاة</h2></div><span>مصادر علمية للرجوع والاستماع</span></div>
   <div className="scholar-grid">{scholarLibraries.map((item)=><a className="scholar-card" key={item.name} href={item.url} target="_blank" rel="noopener noreferrer"><span>✦</span><b>{item.name}</b><small>{item.detail}</small><em>{item.source} ↗</em></a>)}</div>
   <p className="source-note">تُفتح هذه المكتبات من مصادرها الأصلية. ولا تظهر أي مادة كأنها تعمل داخل مشغل رسالة خير إلا بعد التحقق من رابط تشغيلها المباشر وإتاحته.</p>
  </section>
  <footer><Link href="/media">مركز الميديا</Link><Link href="/">رسالة خير</Link></footer>
  <style jsx>{`
  .rk-media{min-height:100vh;max-width:1200px;margin:auto;padding:20px clamp(14px,4vw,42px);background:#090908;color:#f4ead4}
  nav,footer{display:flex;justify-content:space-between;gap:16px}nav a,footer a,.source{color:#d8b96d;text-decoration:none;font-size:13px}
  .intro{text-align:center;padding:34px 8px 24px}.intro>span,.catalog-title small{font-size:10px;letter-spacing:.16em;color:#c8a45e}.intro h1{font-size:clamp(29px,5vw,46px);color:#e8ca80;margin:10px 0}.intro p{color:#b8ad9a;line-height:1.9;font-size:14px}
  .categories{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:11px;margin:0 0 18px}.category{display:flex;flex-direction:column;align-items:flex-start;text-align:right;gap:8px;padding:17px 14px;min-height:135px;border:1px solid #514126;border-radius:14px;background:linear-gradient(145deg,#211a10,#100f0c);color:#f4ead4;cursor:pointer}.category>span{font-size:24px}.category b{color:#f0d99f;font-size:14px}.category small{font-size:11px;line-height:1.7;color:#b8ad9a}.category.active{border-color:#e2c477;background:linear-gradient(145deg,#392b17,#1b150e);box-shadow:0 0 20px #d2ad6720}
  .theater{padding:15px;border:1px solid #6b532c;border-radius:18px;background:linear-gradient(145deg,#211a10,#100f0c);box-shadow:0 18px 55px #0008}.screen-head{display:flex;justify-content:space-between;color:#e8ca80;font-size:12px;margin:0 0 12px}.screen-head small{color:#b8ad9a}.screen{position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;border:5px solid #342918;border-radius:12px;background:#000;display:grid;place-items:center}.screen video,.screen iframe{width:100%;height:100%;border:0;object-fit:contain;background:#000}.screen audio{width:min(92%,620px);accent-color:#d7b66d}.placeholder{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:radial-gradient(ellipse at center,#211a10,#050505 75%);color:#f0d99f;text-align:center;padding:12px}.placeholder span{display:grid;place-items:center;width:64px;height:64px;border:2px solid #d7b66d;border-radius:50%;background:linear-gradient(145deg,#e7c477,#9c712e);color:#211707;font-size:25px}.placeholder b{font-size:clamp(16px,3vw,22px)}.placeholder small{font-size:11px;color:#b8ad9a}
  .now{text-align:center;display:grid;gap:5px;padding:13px}.now b{color:#f0d99f}.now small{color:#a99c83;font-size:11px}.controls{display:flex;justify-content:center;gap:9px;flex-wrap:wrap}.controls button{border:1px solid #d2ad67;border-radius:30px;padding:10px 20px;background:linear-gradient(135deg,#e4c47e,#b88b3d);color:#17130b;font-weight:800;cursor:pointer}.controls button:disabled{opacity:.45;cursor:not-allowed}.source{display:block;text-align:center;margin:12px auto 0;text-decoration:underline}
  .catalog{margin-top:32px}.catalog-title{display:flex;justify-content:space-between;align-items:end;gap:12px}.catalog-title h2{font-size:22px;color:#e8ca80;margin:6px 0}.catalog-title>span{font-size:11px;color:#a99c83}.search{display:block;width:100%;margin:14px 0;padding:12px 14px;border:1px solid #65502c;border-radius:10px;background:#0c0b09;color:#fff;font:inherit;font-size:13px;outline:none}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:11px}.work{display:flex;align-items:center;gap:11px;text-align:right;padding:10px;border:1px solid #493b25;border-radius:13px;background:#14110d;color:inherit;cursor:pointer}.work.selected,.work:hover{border-color:#d7b96d;background:#241c11}.poster{flex:none;width:78px;height:88px;border-radius:9px;border:1px solid #735b31;background:linear-gradient(145deg,#342714,#090908);background-size:cover;background-position:center;display:grid;place-items:center;color:#e8ca80;font-size:23px}.details{display:grid;gap:5px;min-width:0}.details b{font-size:13px;color:#f0d99f}.details small{font-size:11px;color:#c8a45e}.details em{font-size:10px;color:#a99c83;font-style:normal;line-height:1.5}  .scholar-libraries{margin-top:34px;padding:20px;border:1px solid #594728;border-radius:16px;background:linear-gradient(145deg,#1b160e,#0d0c0a)}.scholar-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:11px;margin-top:16px}.scholar-card{display:flex;flex-direction:column;gap:8px;min-height:145px;padding:16px;border:1px solid #493b25;border-radius:12px;background:#14110d;color:inherit;text-decoration:none;transition:border-color .2s,transform .2s}.scholar-card:hover{border-color:#d7b96d;transform:translateY(-2px)}.scholar-card>span{color:#d7b66d;font-size:20px}.scholar-card b{color:#f0d99f;font-size:14px}.scholar-card small{color:#b8ad9a;font-size:11px;line-height:1.7}.scholar-card em{margin-top:auto;color:#d8b96d;font-size:10px;font-style:normal}.source-note{margin:14px 0 0;color:#9f927b;font-size:11px;line-height:1.8}
.empty{padding:20px;text-align:center;color:#b8ad9a;border:1px dashed #67512e;border-radius:12px}footer{justify-content:center;margin:36px 0 8px}
  @media(max-width:760px){.categories{grid-template-columns:repeat(2,minmax(0,1fr))}.category{min-height:120px}.grid{grid-template-columns:1fr}.catalog-title{align-items:flex-start;flex-direction:column}}
  `}</style>
 </main>;
}
