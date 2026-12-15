"use client";
import { useMemo, useState } from "react";
import "./share-good.css";

type Kind="آيات قرآنية"|"أحاديث نبوية"|"أذكار"|"أدعية"|"رسائل إنسانية";
type Entry={id:string;kind:Kind;title:string;text:string;source:string;en:string;tag:string};
const entries:Entry[]=[
{id:"q1",kind:"آيات قرآنية",title:"مع العسر يسر",text:"فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",source:"سورة الشرح، الآيتان ٥–٦",en:"For indeed, with hardship comes ease. Indeed, with hardship comes ease.",tag:"طمأنينة وأمل"},
{id:"q2",kind:"آيات قرآنية",title:"طمأنينة القلوب",text:"أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",source:"سورة الرعد، الآية ٢٨",en:"Surely in the remembrance of Allah do hearts find comfort.",tag:"ذكر وسكينة"},
{id:"q3",kind:"آيات قرآنية",title:"رحمة وتيسير",text:"لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",source:"سورة البقرة، الآية ٢٨٦",en:"Allah does not burden a soul beyond what it can bear.",tag:"رحمة"},
{id:"q4",kind:"آيات قرآنية",title:"دعاء جامع",text:"رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",source:"سورة البقرة، الآية ٢٠١",en:"Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.",tag:"دعاء قرآني"},
{id:"h1",kind:"أحاديث نبوية",title:"الكلمة الطيبة",text:"وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ",source:"صحيح البخاري، حديث ٢٩٨٩؛ صحيح مسلم، حديث ١٠٠٩",en:"A good word is charity.",tag:"حسن الخلق"},
{id:"h2",kind:"أحاديث نبوية",title:"النية والعمل",text:"إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",source:"صحيح البخاري، حديث ١؛ صحيح مسلم، حديث ١٩٠٧",en:"Actions are judged by intentions.",tag:"إخلاص النية"},
{id:"h3",kind:"أحاديث نبوية",title:"أحب لأخيك",text:"لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",source:"صحيح البخاري، حديث ١٣؛ صحيح مسلم، حديث ٤٥",en:"None of you truly believes until he loves for his brother what he loves for himself.",tag:"محبة ورحمة"},
{id:"d1",kind:"أذكار",title:"ذكر يسير وأجر عظيم",text:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",source:"صحيح البخاري، حديث ٦٤٠٥؛ صحيح مسلم، حديث ٢٦٩١",en:"Glory be to Allah and praise Him.",tag:"ذكر يومي"},
{id:"d2",kind:"أذكار",title:"كلمتان خفيفتان",text:"سُبْحَانَ اللَّهِ الْعَظِيمِ، سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",source:"صحيح البخاري، حديث ٦٤٠٦؛ صحيح مسلم، حديث ٢٦٩٤",en:"Glory be to Allah, the Magnificent; glory and praise be to Allah.",tag:"فضل الذكر"},
{id:"a1",kind:"أدعية",title:"دعاء العلم",text:"رَبِّ زِدْنِي عِلْمًا",source:"سورة طه، الآية ١١٤",en:"My Lord, increase me in knowledge.",tag:"دعاء قرآني"},
{id:"a2",kind:"أدعية",title:"دعاء الوالدين",text:"رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",source:"سورة الإسراء، الآية ٢٤",en:"My Lord, have mercy upon them as they brought me up when I was small.",tag:"بر الوالدين"},
{id:"m1",kind:"رسائل إنسانية",title:"كن سببًا في جبر خاطر",text:"قد لا تملك تغيير العالم، لكنك تستطيع أن تجعل يوم إنسانٍ واحد أكثر لطفًا.",source:"رسالة إنسانية أصلية من إعداد رسالة خير",en:"You may not be able to change the world, but you can make one person's day a little kinder.",tag:"رسالة أصلية"},
{id:"q5",kind:"آيات قرآنية",title:"لا يكلف الله نفسًا",text:"لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",source:"سورة البقرة، الآية ٢٨٦ (جزء من الآية)",en:"Allah does not burden a soul beyond what it can bear.",tag:"رحمة وتيسير"},
{id:"q6",kind:"آيات قرآنية",title:"اذكروني أذكركم",text:"فَاذْكُرُونِي أَذْكُرْكُمْ",source:"سورة البقرة، الآية ١٥٢ (جزء من الآية)",en:"So remember Me; I will remember you.",tag:"ذكر وسكينة"},
{id:"q7",kind:"آيات قرآنية",title:"الله معكم",text:"وَهُوَ مَعَكُمْ أَيْنَ مَا كُنْتُمْ",source:"سورة الحديد، الآية ٤ (جزء من الآية)",en:"And He is with you wherever you are.",tag:"طمأنينة"},
{id:"q8",kind:"آيات قرآنية",title:"التوكل بعد العزم",text:"فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ",source:"سورة آل عمران، الآية ١٥٩ (جزء من الآية)",en:"And when you have decided, then rely upon Allah.",tag:"توكل"},
{id:"h4",kind:"أحاديث نبوية",title:"قل خيرًا أو اصمت",text:"مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",source:"صحيح البخاري، حديث ٦٠١٨؛ صحيح مسلم، حديث ٤٧",en:"Whoever believes in Allah and the Last Day should speak good or remain silent.",tag:"حفظ اللسان"},
{id:"h5",kind:"أحاديث نبوية",title:"سلامة الناس",text:"الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ",source:"صحيح البخاري، حديث ١٠؛ صحيح مسلم، حديث ٤٠",en:"A Muslim is one from whose tongue and hand other Muslims are safe.",tag:"حسن الخلق"},
{id:"h6",kind:"أحاديث نبوية",title:"يسروا ولا تعسروا",text:"يَسِّرُوا وَلَا تُعَسِّرُوا، وَبَشِّرُوا وَلَا تُنَفِّرُوا",source:"صحيح البخاري، حديث ٦٩؛ صحيح مسلم، حديث ١٧٣٤",en:"Make things easy and do not make them difficult; give glad tidings and do not repel people.",tag:"الرفق"},
{id:"d3",kind:"أذكار",title:"كنز من كنوز الجنة",text:"لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",source:"صحيح البخاري، حديث ٦٣٨٤؛ صحيح مسلم، حديث ٢٧٠٤",en:"There is no might nor power except with Allah.",tag:"ذكر مأثور"},
{id:"d4",kind:"أذكار",title:"الاستغفار",text:"أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ",source:"صحيح البخاري، حديث ٦٣٠٧",en:"I seek Allah's forgiveness and repent to Him.",tag:"استغفار"},
{id:"a3",kind:"أدعية",title:"ثبات القلب",text:"رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً",source:"سورة آل عمران، الآية ٨",en:"Our Lord, do not let our hearts deviate after You have guided us, and grant us mercy from Yourself.",tag:"دعاء قرآني"},
{id:"a4",kind:"أدعية",title:"دعاء موسى عليه السلام",text:"رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي",source:"سورة طه، الآيتان ٢٥–٢٦ (جزء من الدعاء)",en:"My Lord, expand for me my chest and ease for me my task.",tag:"دعاء قرآني"},
{id:"m2",kind:"رسائل إنسانية",title:"جبر الخواطر",text:"لا تستهِن بلطفٍ تقدمه؛ فقد يكون الشيء الصغير الذي فعلته هو أجمل ما حدث لشخص اليوم.",source:"رسالة إنسانية أصلية من إعداد رسالة خير",en:"Never underestimate a small kindness. It may be the best part of someone's day.",tag:"لطف ورفق"},
{id:"m3",kind:"رسائل إنسانية",title:"اترك أثرًا طيبًا",text:"عامل الناس بما تحب أن يبقى في ذاكرتهم عنك؛ فالأثر الطيب أطول عمرًا من اللحظة.",source:"رسالة إنسانية أصلية من إعداد رسالة خير",en:"Treat people in a way you would like to be remembered. Kindness outlives the moment.",tag:"أثر طيب"},
{id:"m4",kind:"رسائل إنسانية",title:"الاعتذار شجاعة",text:"الاعتذار الصادق لا يُنقص من قدرك؛ بل يكشف قلبًا يعرف كيف يُراجع نفسه.",source:"رسالة إنسانية أصلية من إعداد رسالة خير",en:"A sincere apology does not diminish you; it shows a heart willing to reflect.",tag:"قيم إنسانية"}

];
const filters=["الكل","آيات قرآنية","أحاديث نبوية","أذكار","أدعية","رسائل إنسانية"] as const;
type Format="مربع ١:١"|"قصة ٩:١٦";
type Theme="ليلي ذهبي"|"ورق دافئ"|"أخضر هادئ";
export default function ShareGoodPage(){
 const [filter,setFilter]=useState<(typeof filters)[number]>("الكل"),[query,setQuery]=useState(""),[selected,setSelected]=useState("q1");
 const [language,setLanguage]=useState<"ar"|"en">("ar"),[theme,setTheme]=useState<Theme>("ليلي ذهبي"),[format,setFormat]=useState<Format>("مربع ١:١");
 const [custom,setCustom]=useState(""),[status,setStatus]=useState(""),[busy,setBusy]=useState(false);
 const [mediaFilter,setMediaFilter]=useState("الكل"),[mediaQuery,setMediaQuery]=useState("");
 const mediaItems=[
  {id:"m01",kind:"مسلسلات",title:"يوسف الصديق",subtitle:"سيرة نبي الله يوسف عليه السلام",desc:"عمل درامي تاريخي يتناول قصة يوسف عليه السلام، وتتوفر حلقاته عبر قناة Selected Series.",source:"قناة Selected Series",url:"https://www.youtube.com/@SelectedSeries",meta:"مسلسل · ديني وتاريخي",art:"yusuf"},
  {id:"m02",kind:"مسلسلات",title:"مريم المقدسة",subtitle:"سيرة السيدة مريم عليها السلام",desc:"مسلسل تاريخي ديني عن سيرة السيدة مريم، مع حلقات منشورة على قناة Selected Series.",source:"قناة Selected Series",url:"https://www.youtube.com/@SelectedSeries",meta:"مسلسل · تاريخي",art:"maryam"},
  {id:"m03",kind:"مسلسلات",title:"السيد المسيح",subtitle:"عمل تاريخي عن نبي الله عيسى عليه السلام",desc:"تتوفر حلقات من العمل على قناة Selected Series، ويُفضّل مراجعة وصف الحلقة ومصدرها قبل المشاهدة.",source:"قناة Selected Series",url:"https://www.youtube.com/@SelectedSeries",meta:"مسلسل · تاريخي",art:"messiah"},
  {id:"m04",kind:"مسلسلات",title:"أصحاب الكهف",subtitle:"قصة قرآنية في قالب درامي",desc:"مُدرج ضمن فهرس المكتبة المرئية الطارق؛ انتقل إلى صفحة العمل للتحقق من خيارات العرض المتاحة.",source:"فهرس الطارق المرئي",url:"https://tasrikoran.com/media",meta:"مسلسل · قصص قرآنية",art:"cave"},
  {id:"m05",kind:"أفلام ووثائقيات",title:"مكة والمدينة",subtitle:"رحلة وثائقية إلى الحرمين الشريفين",desc:"عنوان وثائقي مُدرج في مكتبة الطارق المرئية. رابط البطاقة يفتح فهرس المصدر للعثور على المادة.",source:"مكتبة الطارق المرئية",url:"https://tasrikoran.com/media",meta:"وثائقي · السيرة والأماكن",art:"mecca"},
  {id:"m06",kind:"أفلام ووثائقيات",title:"الهجرة النبوية",subtitle:"محطات من الهجرة المباركة",desc:"مادة وثائقية مدرجة في مكتبة الطارق المرئية؛ تفاصيل المشاهدة تُراجع في صفحة المصدر.",source:"مكتبة الطارق المرئية",url:"https://tasrikoran.com/media",meta:"وثائقي · السيرة النبوية",art:"hijra"},
  {id:"m07",kind:"أفلام ووثائقيات",title:"الإسراء والمعراج",subtitle:"رحلة إيمانية وتاريخية",desc:"مادة وثائقية مدرجة في فهرس الطارق المرئي، مع إحالة للمصدر بدل إعادة استضافة الفيديو.",source:"مكتبة الطارق المرئية",url:"https://tasrikoran.com/media",meta:"وثائقي · السيرة النبوية",art:"isra"},
  {id:"m08",kind:"تمثيليات",title:"بلال مؤذن الرسول",subtitle:"مسرحية تاريخية من تراث المسرح",desc:"مسرحية مدرجة ضمن قوائم قناة صوت القاهرة للأعمال المسرحية الإسلامية.",source:"قناة SonoCairoMasraheyat",url:"https://www.youtube.com/channel/UC5pOrZFlr5N-Spj1TGtFEtA",meta:"مسرحية · تاريخية",art:"bilal"},
  {id:"m09",kind:"تمثيليات",title:"شروق الإسلام",subtitle:"مسرحية تاريخية",desc:"عمل مسرحي متاح ضمن قوائم قناة صوت القاهرة المتخصصة في المسرحيات.",source:"قناة SonoCairoMasraheyat",url:"https://www.youtube.com/channel/UC5pOrZFlr5N-Spj1TGtFEtA",meta:"مسرحية · تاريخية",art:"sunrise"},
  {id:"m10",kind:"تمثيليات",title:"مسيلمة الكذّاب",subtitle:"مسرحية من التاريخ الإسلامي",desc:"مسرحية مدرجة في قوائم القناة؛ افتح المصدر للوصول إلى الأجزاء المنشورة.",source:"قناة SonoCairoMasraheyat",url:"https://www.youtube.com/channel/UC5pOrZFlr5N-Spj1TGtFEtA",meta:"مسرحية · تاريخية",art:"history"},
  {id:"m11",kind:"أفلام ووثائقيات",title:"مقرئ الأقصى",subtitle:"رحلة القارئ محمد رشاد الشريف",desc:"فيلم وثائقي منشور على قناة الجزيرة الوثائقية الموثقة، عن رحلته مع القرآن والمسجد الأقصى.",source:"الجزيرة الوثائقية",url:"https://www.youtube.com/watch?v=ZqCPg9DSWDM",meta:"فيلم وثائقي · الجزيرة",art:"aqsa"},
  {id:"m12",kind:"أفلام ووثائقيات",title:"وثائقيات وقصص إسلامية",subtitle:"الأنبياء والسيرة والصحابة والتاريخ",desc:"قناة متخصصة في تقديم قصص ووثائقيات إسلامية بأسلوب وثائقي؛ راجع مصادر كل حلقة داخل القناة.",source:"قناة الموسوعة الإسلامية",url:"https://www.youtube.com/@musislamic",meta:"قناة وثائقية · حلقات متعددة",art:"doc"}
 ];
 const mediaKinds=["الكل","مسلسلات","أفلام ووثائقيات","تمثيليات"];
 const filteredMedia=mediaItems.filter(x=>(mediaFilter==="الكل"||x.kind===mediaFilter)&&(!mediaQuery||[x.title,x.subtitle,x.desc,x.kind].join(" ").includes(mediaQuery.trim())));
 const current=entries.find(x=>x.id===selected)||entries[0];
 const visible=useMemo(()=>entries.filter(x=>(filter==="الكل"||x.kind===filter)&&(!query||[x.title,x.text,x.kind,x.tag].join(" ").includes(query.trim()))),[filter,query]);
 const text=custom.trim()?custom:(language==="ar"?current.text:current.en),story=format==="قصة ٩:١٦";
 async function copy(){try{await navigator.clipboard.writeText([text,current.source,"— رسالة خير"].join("\n\n"));setStatus("تم نسخ النص والمصدر والتوقيع.");}catch{setStatus("تعذر النسخ من المتصفح.");}}
 async function share(){try{const value=[text,current.source,"— رسالة خير"].join("\n\n");if(navigator.share)await navigator.share({title:"انشر الخير | رسالة خير",text:value});else{await navigator.clipboard.writeText(value);setStatus("تم نسخ المحتوى للمشاركة.");}}catch(e){if(e instanceof Error&&e.name!=="AbortError")setStatus("تعذرت المشاركة من هذا المتصفح.");}}
 async function download(){if(!text.trim())return;setBusy(true);setStatus("جارٍ تجهيز التصميم…");try{
 const canvas=document.createElement("canvas");canvas.width=1080;canvas.height=story?1920:1080;const c=canvas.getContext("2d");if(!c)throw Error();
 const palettes:Record<Theme,{a:string;b:string;gold:string;ink:string}>={"ليلي ذهبي":{a:"#080a09",b:"#292216",gold:"#d7b66f",ink:"#fff8e8"},"ورق دافئ":{a:"#eee5d2",b:"#d8c7a6",gold:"#856b3d",ink:"#29251d"},"أخضر هادئ":{a:"#081d19",b:"#173b30",gold:"#c5ae77",ink:"#f5f0df"}};
 const p=palettes[theme],g=c.createLinearGradient(0,0,1080,canvas.height);g.addColorStop(0,p.a);g.addColorStop(1,p.b);c.fillStyle=g;c.fillRect(0,0,1080,canvas.height);c.strokeStyle=p.gold;c.lineWidth=3;c.strokeRect(42,42,996,canvas.height-84);c.globalAlpha=.3;c.lineWidth=1;c.strokeRect(60,60,960,canvas.height-120);c.globalAlpha=1;
 c.textAlign="center";c.direction="rtl";c.fillStyle=p.gold;c.font="bold 42px Arial";c.fillText("✦ رسالة خير ✦",540,story?190:145);c.font="28px Arial";c.fillText(custom.trim()?"رسالة خاصة":current.kind,540,story?330:260);
 c.fillStyle=p.ink;c.font="bold 52px Arial";const words=text.split(/\s+/),lines:string[]=[];let line="";for(const word of words){const next=line?line+" "+word:word;if(c.measureText(next).width>850&&line){lines.push(line);line=word;}else line=next;}if(line)lines.push(line);
 const lh=language==="en"?72:94;let y=(story?920:555)-(lines.length*lh)/2;for(const l of lines){c.fillText(l,540,y,850);y+=lh;}
 c.fillStyle=p.gold;c.font="26px Arial";if(!custom.trim())c.fillText(current.source,540,story?1585:850,900);c.font="bold 32px Arial";c.fillText("رسالة خير · هاني عقل",540,canvas.height-(story?145:95));
 const blob=await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,"image/png"));if(!blob)throw Error();const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=story?"resalet-khair-story.png":"resalet-khair-post.png";a.click();URL.revokeObjectURL(url);setStatus("تم تنزيل التصميم بصيغة PNG.");}catch{setStatus("تعذر إنشاء الصورة على هذا المتصفح.");}finally{setBusy(false);}}
 return <main className="share-good" dir="rtl">
 <header className="sg-header"><a href="/">✦ رسالة خير</a><nav><a href="/">الرئيسية</a><span>انشر الخير</span></nav></header>
 <section className="sg-hero"><div><small>RESALAT KHAIR · SHARE GOOD</small><h1>انشر الخير</h1><p>مكتبة مرئية من المعاني الطيبة، واستوديو يحوّل الكلمة إلى تصميم أنيق جاهز للمشاركة.</p></div><div className="sg-hero-mark">✧<b>كلمة طيبة</b><span>أثر يبقى</span></div></section>
 <section className="sg-stats"><div><b>{entries.length.toLocaleString("ar-EG")}</b><span>بطاقات مختارة</span></div><div><b>٥</b><span>أبواب للمحتوى</span></div><div><b>٢</b><span>مقاسات للنشر</span></div><div><b>PNG</b><span>تنزيل مباشر</span></div></section>
 <section className="sg-media">
  <div className="sg-media-head"><div><small>المكتبة المرئية</small><h2>دليل المشاهدة الدينية والتاريخية</h2><p>كتالوج منظم لمسلسلات وأفلام ووثائقيات وتمثيليات، مع إحالة مباشرة إلى القنوات والمنصات الناشرة.</p></div><span>VIDEO LIBRARY</span></div>
  <div className="sg-media-tools"><label className="sg-media-search">⌕ <input value={mediaQuery} onChange={e=>setMediaQuery(e.target.value)} placeholder="ابحث باسم العمل أو موضوعه…" aria-label="البحث في المكتبة المرئية"/></label><div className="sg-media-filters">{mediaKinds.map(k=><button key={k} className={mediaFilter===k?"active":""} onClick={()=>setMediaFilter(k)}>{k}</button>)}</div></div>
  <div className="sg-media-count">يعرض {filteredMedia.length} من {mediaItems.length} مادة مرئية</div>
  <div className="sg-media-grid">{filteredMedia.map(item=><article className="sg-media-card" key={item.id}>
   <div className={"sg-media-art "+item.art}><span>{item.kind}</span><b>{item.title}</b><small>{item.subtitle}</small><i>غلاف تعريفي · رسالة خير</i></div>
   <div className="sg-media-body"><div className="sg-media-meta">{item.meta}</div><h3>{item.title}</h3><p>{item.desc}</p><a href={item.url} target="_blank" rel="noreferrer">المشاهدة من المصدر · {item.source} ↗</a></div>
  </article>)}</div>
  {filteredMedia.length===0&&<div className="sg-media-empty">لا توجد نتائج مطابقة. جرّب كلمة أخرى أو اختر تصنيفًا مختلفًا.</div>}
  <p className="sg-media-foot">بعض البطاقات تفتح فهرس القناة أو المكتبة للوصول إلى العمل، ولا تعني أن كل عنوان متاح حاليًا في كل بلد. الأغلفة هنا تعريفية من تصميم رسالة خير وليست ملصقات رسمية. المشاهدة من المصدر الأصلي فقط، ولا نعيد رفع الأعمال أو نستضيفها دون إذن أصحاب الحقوق.</p>
 </section>
 <section className="sg-section-head"><div><small>مكتبة النصوص والبطاقات</small><h2>اختر معنى يستحق أن يُشارك</h2><p>آيات وأحاديث وأذكار وأدعية ورسائل قابلة للتحويل إلى تصميم.</p></div><label className="sg-search"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث عن آية، حديث، دعاء…" aria-label="البحث في المكتبة"/></label></section>
 <div className="sg-filters">{filters.map(f=><button key={f} className={filter===f?"active":""} onClick={()=>setFilter(f)}>{f}</button>)}</div>
 <section className="sg-workspace"><div className="sg-library"><div className="sg-library-top"><b>مكتبة الخير</b><span>{visible.length} نتيجة</span></div><div className="sg-grid">{visible.map(item=><button key={item.id} className={"sg-item "+(selected===item.id&&!custom.trim()?"selected":"")} onClick={()=>{setSelected(item.id);setCustom("");setLanguage("ar");}}><div className={"sg-thumb "+(item.kind==="رسائل إنسانية"?"human":"")}><small>{item.kind}</small><b>{item.text}</b><span>رسالة خير</span></div><div className="sg-item-copy"><b>{item.title}</b><span>{item.tag}</span><small>{item.source}</small></div></button>)}</div>{visible.length===0&&<div className="sg-empty">لا توجد نتائج. جرّب كلمة بحث أخرى أو اختر تصنيفًا مختلفًا.</div>}</div>
 <aside className="sg-studio"><div className="sg-studio-heading"><div><small>استوديو التصميم</small><h2>بطاقتك جاهزة للنشر</h2></div><span>LIVE</span></div>
 <div className="sg-preview-wrap"><div className={"sg-card "+(story?"story":"square")+" "+(theme==="ورق دافئ"?"paper":theme==="أخضر هادئ"?"green":"")}><div className="sg-card-brand">✦ رسالة خير ✦</div><span>{custom.trim()?"رسالة خاصة":current.kind}</span><h3>{text||"اكتب رسالتك لتظهر هنا"}</h3><p>{custom.trim()?"":current.source}</p><footer>رسالة خير · هاني عقل</footer></div></div>
 <div className="sg-editor"><label>أضف نصك الخاص <textarea rows={2} value={custom} onChange={e=>setCustom(e.target.value)} placeholder="اتركه فارغًا لاستخدام النص المختار…"/></label>
 <div className="sg-editor-row"><label>لغة النص<select value={language} onChange={e=>{setLanguage(e.target.value as "ar"|"en");setCustom("");}}><option value="ar">العربية</option><option value="en">English</option></select></label><label>المقاس<select value={format} onChange={e=>setFormat(e.target.value as Format)}><option>مربع ١:١</option><option>قصة ٩:١٦</option></select></label></div>
 <label>قالب التصميم<select value={theme} onChange={e=>setTheme(e.target.value as Theme)}>{["ليلي ذهبي","ورق دافئ","أخضر هادئ"].map(s=><option key={s}>{s}</option>)}</select></label>
 <div className="sg-actions"><button onClick={copy}>نسخ النص</button><button onClick={share}>مشاركة</button><button className="primary" onClick={download} disabled={busy||!text.trim()}>{busy?"جارٍ التجهيز…":"تنزيل التصميم PNG ↓"}</button></div><p className="sg-status" role="status" aria-live="polite">{status||"غيّر القالب والمقاس قبل التنزيل. المصدر ظاهر مع النصوص الموثقة."}</p></div></aside></section>
 <section className="sg-note"><span>✧</span><p>نُظهر مصدر الآيات والأحاديث والأذكار مع كل بطاقة. الرسائل الإنسانية موسومة بوضوح بأنها نصوص أصلية من إعداد رسالة خير.</p></section>
 <footer className="sg-footer"><a href="/">العودة إلى رسالة خير</a><span>انشر الخير… فرب كلمة طيبة تبلغ قلبًا يحتاجها.</span></footer></main>;
}
