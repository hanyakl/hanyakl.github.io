"use client";

import { useMemo, useState } from "react";
import "./share-good.css";

type Kind = "آية قرآنية" | "حديث نبوي" | "ذكر" | "دعاء";
type FilterKind = Kind | "الكل";
type Card = { id:string; kind:Kind; title:string; text:string; source:string; en:string };
const cards:Card[] = [
 {id:"q1",kind:"آية قرآنية",title:"مع العسر يسر",text:"فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",source:"سورة الشرح، الآيتان ٥–٦",en:"For indeed, with hardship comes ease. Indeed, with hardship comes ease."},
 {id:"q2",kind:"آية قرآنية",title:"طمأنينة القلوب",text:"أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",source:"سورة الرعد، الآية ٢٨",en:"Surely in the remembrance of Allah do hearts find comfort."},
 {id:"q3",kind:"آية قرآنية",title:"لا تيأسوا",text:"لَا تَقْنَطُوا مِنْ رَحْمَةِ اللَّهِ",source:"سورة الزمر، الآية ٥٣ (جزء من الآية)",en:"Do not despair of the mercy of Allah."},
 {id:"h1",kind:"حديث نبوي",title:"الكلمة الطيبة",text:"وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ",source:"صحيح البخاري وصحيح مسلم",en:"A good word is charity."},
 {id:"h2",kind:"حديث نبوي",title:"طريق العلم",text:"مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ",source:"صحيح مسلم",en:"Whoever follows a path seeking knowledge, Allah will make a path to Paradise easy for them."},
 {id:"d1",kind:"ذكر",title:"ذكر يسير وأجر عظيم",text:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",source:"صحيح البخاري وصحيح مسلم",en:"Glory be to Allah and praise Him."},
 {id:"d2",kind:"ذكر",title:"كلمتان خفيفتان",text:"سُبْحَانَ اللَّهِ الْعَظِيمِ، سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",source:"صحيح البخاري وصحيح مسلم",en:"Glory be to Allah, the Magnificent; glory and praise be to Allah."},
 {id:"a1",kind:"دعاء",title:"دعاء جامع",text:"رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",source:"سورة البقرة، الآية ٢٠١",en:"Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire."},
 {id:"a2",kind:"دعاء",title:"دعاء العلم",text:"رَبِّ زِدْنِي عِلْمًا",source:"سورة طه، الآية ١١٤",en:"My Lord, increase me in knowledge."}
];
const kinds:FilterKind[]=["الكل","آية قرآنية","حديث نبوي","ذكر","دعاء"];
const shelves=[
 {id:"quran",name:"آيات وتدبر",sub:"آيات مختارة مع اسم السورة ورقم الآية",icon:"۞",tone:"sand",count:"قرآن كريم"},
 {id:"hadith",name:"السنة النبوية",sub:"أحاديث صحيحة مع عزو المصدر",icon:"ﷺ",tone:"olive",count:"حديث موثق"},
 {id:"adhkar",name:"الأذكار",sub:"أذكار الصباح والمساء والتسبيح",icon:"✧",tone:"green",count:"ورد يومي"},
 {id:"dua",name:"الأدعية",sub:"أدعية قرآنية ونبوية جامعة",icon:"🤲",tone:"night",count:"دعاء"},
 {id:"wisdom",name:"خواطر إيمانية",sub:"رسائل قصيرة للتأمل والتذكير",icon:"☾",tone:"plum",count:"خواطر"},
 {id:"values",name:"قيم وإنسانية",sub:"الرحمة والصدق والإحسان وصلة الرحم",icon:"♡",tone:"rose",count:"رسائل"},
 {id:"seerah",name:"من السيرة",sub:"مواقف ودروس من السيرة النبوية",icon:"☼",tone:"blue",count:"سيرة وعبرة"},
 {id:"occasions",name:"مناسبات ومواسم",sub:"بطاقات للمواسم والأيام المباركة",icon:"✦",tone:"gold",count:"موسمي"}
];
const templates=[
 {id:"classic",name:"ذهبي كلاسيكي",desc:"إطار ذهبي هادئ",className:"classic"},
 {id:"minimal",name:"بساطة راقية",desc:"مساحة نظيفة ونص بارز",className:"minimal"},
 {id:"night",name:"ليل وسكينة",desc:"تدرج داكن ولمسة ضوء",className:"night"},
 {id:"olive",name:"زيتوني هادئ",desc:"ألوان طبيعية دافئة",className:"olive"},
 {id:"editorial",name:"تحرير فاخر",desc:"أسلوب مجلة أنيق",className:"editorial"}
];
export default function ShareGoodPage(){
 const [kind,setKind]=useState<FilterKind>("الكل");
 const [selected,setSelected]=useState("q1");
 const [english,setEnglish]=useState(false);
 const [custom,setCustom]=useState(false);
 const [customText,setCustomText]=useState("");
 const [status,setStatus]=useState("");
 const [busy,setBusy]=useState(false);
 const [tab,setTab]=useState<"library"|"studio">("library");
 const [query,setQuery]=useState("");
 const [template,setTemplate]=useState("classic");
 const current=useMemo(()=>cards.find(x=>x.id===selected)||cards[0],[selected]);
 const visible=useMemo(()=>cards.filter(x=>(kind==="الكل"||x.kind===kind)&&(!query||(x.title+" "+x.text+" "+x.source).includes(query))),[kind,query]);
 const shownText=custom?customText:(english?current.en:current.text);
 const selectedTemplate=templates.find(x=>x.id===template)||templates[0];
 async function copy(){try{await navigator.clipboard.writeText((custom?customText:current.text)+"\n\n"+(custom?"":current.source+"\n")+"— رسالة خير");setStatus("تم نسخ النص مع المصدر والتوقيع.");}catch{setStatus("تعذر النسخ من المتصفح.");}}
 async function share(){const text=(custom?customText:current.text)+"\n\n"+(custom?"":current.source+"\n")+"— رسالة خير";try{if(navigator.share)await navigator.share({title:"انشر الخير | رسالة خير",text});else{await navigator.clipboard.writeText(text);setStatus("تم نسخ المحتوى؛ يمكنك لصقه في تطبيق المشاركة.");}}catch(e){if(e instanceof Error&&e.name!=="AbortError")setStatus("تعذرت المشاركة من هذا المتصفح.");}}
 async function download(){setBusy(true);setStatus("جارٍ تجهيز البطاقة…");try{
 const canvas=document.createElement("canvas");canvas.width=1080;canvas.height=1080;const c=canvas.getContext("2d");if(!c)throw new Error();
 const palettes:Record<string,string[]>={classic:["#17150f","#090a09","#242015","#b99652","#fff8e8"],minimal:["#f0eadc","#e6ddca","#f8f4eb","#82704d","#242018"],night:["#101a27","#080d17","#17283a","#9db8cf","#f2f5f8"],olive:["#283326","#172019","#38432f","#c6b98b","#fff9e8"],editorial:["#261b18","#120e0d","#3b2921","#d2a96d","#fff3dc"]};
 const pal=palettes[template]||palettes.classic;const g=c.createLinearGradient(0,0,1080,1080);g.addColorStop(0,pal[0]);g.addColorStop(.55,pal[1]);g.addColorStop(1,pal[2]);c.fillStyle=g;c.fillRect(0,0,1080,1080);
 c.strokeStyle=pal[3];c.lineWidth=template==="minimal"?1:3;c.strokeRect(42,42,996,996);if(template!=="minimal"){c.strokeStyle="rgba(214,183,119,.28)";c.lineWidth=1;c.strokeRect(58,58,964,964);}
 c.textAlign="center";c.direction="rtl";c.fillStyle=pal[3];c.font="bold 38px Arial";c.fillText("✦ رسالة خير ✦",540,145);
 c.fillStyle=pal[3];c.font="28px Arial";c.fillText(custom?"كلمة طيبة":current.kind,540,245);
 c.fillStyle=pal[4];c.font="bold 48px Arial";const text=custom?customText:(english?current.en:current.text);const words=text.split(" ");let lines:string[]=[];let line="";for(const word of words){const test=line?line+" "+word:word;if(c.measureText(test).width>850&&line){lines.push(line);line=word;}else line=test;}if(line)lines.push(line);
 const lineHeight=english?66:88;let y=540-(lines.length*lineHeight)/2;for(const l of lines){c.fillText(l,540,y,880);y+=lineHeight;}
 c.fillStyle=pal[3];c.font="27px Arial";if(!custom)c.fillText(current.source,540,850,900);
 c.fillStyle=pal[3];c.font="bold 32px Arial";c.fillText("رسالة خير · هاني عقل",540,945);
 const blob=await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,"image/png"));if(!blob)throw new Error();const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="resalet-khair-share-good.png";a.click();URL.revokeObjectURL(url);setStatus("تم تنزيل البطاقة بصيغة PNG.");
 }catch{setStatus("تعذر إنشاء الصورة. حاول مرة أخرى.");}finally{setBusy(false);}}
 return <main className="share-good" dir="rtl">
 <header className="sg-header"><a href="/">✦ رسالة خير</a><span>انشر الخير</span></header>
 <section className="sg-hero"><small>RESALAT KHAIR · SHARE GOOD</small><h1>انشر الخير… واترك أثرًا طيبًا</h1><p>مكتبة مرئية للمحتوى النافع، واستوديو لصناعة بطاقات أنيقة جاهزة للمشاركة.</p></section>
 <nav className="sg-tabs" aria-label="أقسام انشر الخير"><button className={tab==="library"?"active":""} onClick={()=>setTab("library")}>المكتبة المرئية</button><button className={tab==="studio"?"active":""} onClick={()=>setTab("studio")}>استوديو التصميم</button></nav>
 {tab==="library"&&<section className="sg-library">
 <div className="sg-section-title"><div><small>مكتبة رسالة خير</small><h2>تصفّح أبواب الخير</h2><p>اختر القسم لتصل إلى محتوى مناسب للتصميم والمشاركة.</p></div><span className="sg-library-mark">۞</span></div>
 <div className="sg-shelf-grid">{shelves.map(s=><button key={s.id} className={"sg-shelf sg-"+s.tone} onClick={()=>{const map:Record<string,FilterKind>={quran:"آية قرآنية",hadith:"حديث نبوي",adhkar:"ذكر",dua:"دعاء"};setKind(map[s.id]||"الكل");setQuery("");setTab("studio");const first=cards.find(x=>x.kind===map[s.id]);if(first)setSelected(first.id);}}><span className="sg-shelf-icon">{s.icon}</span><span className="sg-shelf-copy"><b>{s.name}</b><small>{s.sub}</small><em>{s.count} <i>←</i></em></span></button>)}</div>
 <div className="sg-content-head"><div><small>مختارات قابلة للتصميم</small><h2>محتوى جاهز للنشر</h2></div><span>{visible.length} مواد</span></div>
 <div className="sg-search"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث عن آية أو ذكر أو موضوع…" aria-label="البحث في المحتوى"/></div>
 <div className="sg-kinds">{kinds.map(k=><button key={k} className={kind===k?"active":""} onClick={()=>setKind(k)}>{k}</button>)}</div>
 <div className="sg-content-grid">{visible.map((card,i)=><button key={card.id} className={"sg-content-card sg-content-"+(i%4)} onClick={()=>{setSelected(card.id);setCustom(false);setEnglish(false);setTab("studio");}}><span>{card.kind}</span><b>{card.title}</b><p>{card.text}</p><small>{card.source}</small><em>صمّم هذه البطاقة ←</em></button>)}</div>
 {visible.length===0&&<p className="sg-empty">لا توجد نتائج مطابقة. جرّب كلمة أخرى.</p>}
 </section>}
 {tab==="studio"&&<section className="sg-studio">
 <div className="sg-section-title"><div><small>استوديو رسالة خير</small><h2>اصنع بطاقة تليق بالكلمة</h2><p>اختر المحتوى والقالب، ثم عاين التصميم ونزّله بجودة عالية.</p></div><span className="sg-library-mark">✦</span></div>
 <div className="sg-template-row">{templates.map(t=><button key={t.id} className={"sg-template sg-template-"+t.id+(template===t.id?" chosen":"")} onClick={()=>setTemplate(t.id)}><span className="sg-template-swatch">✦</span><b>{t.name}</b><small>{t.desc}</small></button>)}</div>
 <div className="sg-layout"><div className="sg-controls">
 <div className="sg-content-head"><div><small>المحتوى</small><h2>اختر رسالتك</h2></div><button className="sg-back-library" onClick={()=>setTab("library")}>العودة للمكتبة</button></div>
 <div className="sg-kinds">{kinds.map(k=><button key={k} className={kind===k?"active":""} onClick={()=>{setKind(k);const first=cards.find(x=>x.kind===k);if(first)setSelected(first.id);}}>{k}</button>)}</div>
 <div className="sg-list">{cards.filter(x=>kind==="الكل"||x.kind===kind).map(card=><button key={card.id} className={selected===card.id?"chosen":""} onClick={()=>{setSelected(card.id);setCustom(false);setEnglish(false);}}><b>{card.title}</b><small>{card.kind} · {card.source}</small></button>)}</div>
 <label className="sg-check"><input type="checkbox" checked={english} onChange={e=>{setEnglish(e.target.checked);setCustom(false);}}/> عرض ترجمة إنجليزية</label>
 <label className="sg-check"><input type="checkbox" checked={custom} onChange={e=>setCustom(e.target.checked)}/> كتابة كلمة طيبة خاصة بي</label>
 {custom&&<textarea value={customText} onChange={e=>setCustomText(e.target.value)} placeholder="اكتب رسالتك هنا…" rows={4}/>}
 <div className="sg-actions"><button onClick={copy}>نسخ النص</button><button onClick={share}>مشاركة</button><button className="sg-gold" onClick={download} disabled={busy||(custom&&!customText.trim())}>{busy?"جارٍ التجهيز…":"تنزيل البطاقة PNG"}</button></div>
 <p className="sg-status" role="status" aria-live="polite">{status||"يمكنك تغيير القالب ومعاينة البطاقة قبل التنزيل."}</p>
 </div><aside className="sg-preview"><div className={"sg-card sg-card-"+selectedTemplate.className}><div className="sg-card-brand">✦ رسالة خير ✦</div><span>{custom?"كلمة طيبة":current.kind}</span><h2>{shownText||"اكتب كلمتك الطيبة هنا"}</h2><p>{custom?"":current.source}</p><footer>رسالة خير · هاني عقل</footer></div><small>معاينة مربعة — مناسبة لمنشورات فيسبوك وإنستغرام</small></aside></div>
 </section>}
 <footer className="sg-footer"><a href="/">العودة إلى رسالة خير</a><span>انشر الخير، فرب كلمة طيبة تبلغ قلبًا يحتاجها.</span></footer>
 </main>;
}
