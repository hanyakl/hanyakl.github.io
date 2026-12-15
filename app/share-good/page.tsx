"use client";

import { useMemo, useState } from "react";
import "./share-good.css";

type Kind = "آية قرآنية" | "حديث نبوي" | "ذكر" | "دعاء";\ntype FilterKind = Kind | "الكل";
type Card = { id:string; kind:Kind; title:string; text:string; source:string; en:string };
const cards:Card[] = [
 {id:"q1",kind:"آية قرآنية",title:"مع العسر يسر",text:"فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",source:"سورة الشرح، الآيتان ٥–٦",en:"For indeed, with hardship comes ease. Indeed, with hardship comes ease."},
 {id:"q2",kind:"آية قرآنية",title:"طمأنينة القلوب",text:"أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",source:"سورة الرعد، الآية ٢٨",en:"Surely in the remembrance of Allah do hearts find comfort."},
 {id:"h1",kind:"حديث نبوي",title:"الكلمة الطيبة",text:"وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ",source:"صحيح البخاري، حديث ٢٩٨٩؛ وصحيح مسلم، حديث ١٠٠٩",en:"A good word is charity."},
 {id:"h2",kind:"حديث نبوي",title:"طريق العلم",text:"مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ",source:"صحيح مسلم، حديث ٢٦٩٩",en:"Whoever follows a path seeking knowledge, Allah will make a path to Paradise easy for them."},
 {id:"d1",kind:"ذكر",title:"ذكر يسير وأجر عظيم",text:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",source:"صحيح البخاري، حديث ٦٤٠٥؛ صحيح مسلم، حديث ٢٦٩١",en:"Glory be to Allah and praise Him."},
 {id:"d2",kind:"ذكر",title:"كلمتان خفيفتان",text:"سُبْحَانَ اللَّهِ الْعَظِيمِ، سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",source:"صحيح البخاري، حديث ٦٤٠٦؛ صحيح مسلم، حديث ٢٦٩٤",en:"Glory be to Allah, the Magnificent; glory and praise be to Allah."},
 {id:"a1",kind:"دعاء",title:"دعاء جامع",text:"رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",source:"سورة البقرة، الآية ٢٠١",en:"Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire."},
 {id:"a2",kind:"دعاء",title:"دعاء العلم",text:"رَبِّ زِدْنِي عِلْمًا",source:"سورة طه، الآية ١١٤",en:"My Lord, increase me in knowledge."}
];
const kinds:FilterKind[]=["الكل","آية قرآنية","حديث نبوي","ذكر","دعاء"];
export default function ShareGoodPage(){
 const [kind,setKind]=useState<FilterKind>("الكل");
 const [selected,setSelected]=useState("q1");
 const [english,setEnglish]=useState(false);
 const [custom,setCustom]=useState(false);
 const [customText,setCustomText]=useState("");
 const [status,setStatus]=useState("");
 const [busy,setBusy]=useState(false);
 const current=useMemo(()=>cards.find(x=>x.id===selected)||cards[0],[selected]);
 const visible=kind==="الكل"?cards:cards.filter(x=>x.kind===kind);
 const shownText=custom?customText:(english?current.en:current.text);
 async function copy(){try{await navigator.clipboard.writeText((custom?customText:current.text)+"\n\n"+(custom?"":current.source+"\n")+"— رسالة خير");setStatus("تم نسخ النص مع المصدر والتوقيع.");}catch{setStatus("تعذر النسخ من المتصفح.");}}
 async function share(){const text=(custom?customText:current.text)+"\n\n"+(custom?"":current.source+"\n")+"— رسالة خير";try{if(navigator.share)await navigator.share({title:"انشر الخير | رسالة خير",text});else{await navigator.clipboard.writeText(text);setStatus("تم نسخ المحتوى؛ يمكنك لصقه في تطبيق المشاركة.");}}catch(e){if(e instanceof Error&&e.name!=="AbortError")setStatus("تعذرت المشاركة من هذا المتصفح.");}}
 async function download(){setBusy(true);setStatus("جارٍ تجهيز البطاقة…");try{
 const canvas=document.createElement("canvas");canvas.width=1080;canvas.height=1080;const c=canvas.getContext("2d");if(!c)throw new Error();
 const g=c.createLinearGradient(0,0,1080,1080);g.addColorStop(0,"#17150f");g.addColorStop(.55,"#090a09");g.addColorStop(1,"#242015");c.fillStyle=g;c.fillRect(0,0,1080,1080);
 c.strokeStyle="#b99652";c.lineWidth=3;c.strokeRect(42,42,996,996);c.strokeStyle="rgba(214,183,119,.35)";c.lineWidth=1;c.strokeRect(58,58,964,964);
 c.textAlign="center";c.direction="rtl";c.fillStyle="#d9bb7b";c.font="bold 36px Arial";c.fillText("✦ رسالة خير ✦",540,145);
 c.fillStyle="#d8c18e";c.font="28px Arial";c.fillText(custom?"كلمة طيبة":current.kind,540,245);
 c.fillStyle="#fff8e8";c.font="bold 47px Arial";
 const text=custom?customText:(english?current.en:current.text);const words=text.split(" ");let lines:string[]=[];let line="";for(const word of words){const test=line?line+" "+word:word;if(c.measureText(test).width>850&&line){lines.push(line);line=word;}else line=test;}if(line)lines.push(line);
 const lineHeight=english?66:88;let y=540-(lines.length*lineHeight)/2;for(const l of lines){c.fillText(l,540,y,880);y+=lineHeight;}
 c.fillStyle="#d6bd87";c.font="27px Arial";if(!custom)c.fillText(current.source,540,850,900);
 c.fillStyle="#d6bd87";c.font="bold 32px Arial";c.fillText("رسالة خير · هاني عقل",540,945);
 const blob=await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,"image/png"));if(!blob)throw new Error();const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="resalet-khair-share-good.png";a.click();URL.revokeObjectURL(url);setStatus("تم تنزيل البطاقة بصيغة PNG.");
 }catch{setStatus("تعذر إنشاء الصورة. حاول مرة أخرى.");}finally{setBusy(false);}}
 return <main className="share-good" dir="rtl">
 <header className="sg-header"><a href="/">✦ رسالة خير</a><span>انشر الخير</span></header>
 <section className="sg-hero"><small>RESALAT KHAIR · SHARE GOOD</small><h1>كلمة طيبة… وأجر يمتد</h1><p>اختر آية أو حديثًا أو ذكرًا أو دعاءً، وشاركه بتصميم أنيق ومصدر واضح.</p></section>
 <section className="sg-layout">
 <div className="sg-controls">
 <div className="sg-kinds">{kinds.map(k=><button key={k} className={kind===k?"active":""} onClick={()=>{setKind(k);if(k!=="الكل"){const first=cards.find(x=>x.kind===k);if(first)setSelected(first.id);}}}>{k}</button>)}</div>
 <div className="sg-list">{visible.map(card=><button key={card.id} className={selected===card.id?"chosen":""} onClick={()=>{setSelected(card.id);setCustom(false);setEnglish(false);}}><b>{card.title}</b><small>{card.kind} · {card.source}</small></button>)}</div>
 <label className="sg-check"><input type="checkbox" checked={english} onChange={e=>{setEnglish(e.target.checked);setCustom(false);}}/> عرض ترجمة إنجليزية</label>
 <label className="sg-check"><input type="checkbox" checked={custom} onChange={e=>setCustom(e.target.checked)}/> كتابة كلمة طيبة خاصة بي</label>
 {custom&&<textarea value={customText} onChange={e=>setCustomText(e.target.value)} placeholder="اكتب رسالتك هنا…" rows={4}/>}
 <div className="sg-actions"><button onClick={copy}>نسخ النص</button><button onClick={share}>مشاركة</button><button className="sg-gold" onClick={download} disabled={busy|| (custom&&!customText.trim())}>{busy?"جارٍ التجهيز…":"تنزيل البطاقة PNG"}</button></div>
 <p className="sg-status" role="status" aria-live="polite">{status||"المصادر ظاهرة مع كل نص، والتوقيع ثابت في البطاقة."}</p>
 </div>
 <aside className="sg-preview"><div className="sg-card"><div className="sg-card-brand">✦ رسالة خير ✦</div><span>{custom?"كلمة طيبة":current.kind}</span><h2>{shownText||"اكتب كلمتك الطيبة هنا"}</h2><p>{custom?"":current.source}</p><footer>رسالة خير · هاني عقل</footer></div><small>معاينة البطاقة — تصميم مربع مناسب للنشر</small></aside>
 </section>
 <footer className="sg-footer"><a href="/">العودة إلى رسالة خير</a><span>انشر الخير، فرب كلمة طيبة تبلغ قلبًا يحتاجها.</span></footer>
 </main>;
}
