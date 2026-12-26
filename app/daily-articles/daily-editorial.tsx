"use client";

import { useEffect, useMemo, useState } from "react";
import SacredText from "../sacred-text";

type Edition = "morning" | "evening";
type Entry = { id:string; category:string; title:string; text:string; image:string; verse?:string };

const morning:Entry[] = [
 {id:"m1",category:"ديني",title:"اجعل للقرآن نصيبًا ثابتًا من يومك",text:"ليس المقصود أن تقرأ صفحات كثيرة ثم تنقطع، بل أن تجعل لك وردًا تستطيع المحافظة عليه. اختر وقتًا هادئًا، واقرأ بتأنٍّ، وافهم معنى ما تقرأ من تفسير موثوق. وإذا مررت بآية تدعوك إلى خلق أو عمل، فاجعل لها أثرًا في سلوكك. القليل الدائم يربّي الصلة ويجعل القرآن حاضرًا في قرارات اليوم، لا في أوقات التلاوة وحدها.",image:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=88"},
 {id:"m2",category:"إنساني وأسري",title:"اتصل بوالديك قبل أن ينشغلا بطلبك",text:"قد لا يحتاج الأب أو الأم إلى شيء مادي بقدر حاجتهما إلى صوت يسأل عنهما. مكالمة قصيرة، أو زيارة بلا مناسبة، أو متابعة موعد مهم، تفاصيل بسيطة لكنها تقول إنهما ليسا خارج جدول حياتك. لا تجعل التواصل مرتبطًا بالحاجة أو بالمناسبات فقط. اسأل عن صحتهما، واستمع إلى الحكاية التي يكررانها، وامنحهما وقتًا يشعران فيه أن وجودهما مهم.",image:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=88"},
 {id:"m3",category:"مجتمعي",title:"الشارع مسؤولية مشتركة",text:"نظافة الحي لا تبدأ من البلدية وحدها؛ تبدأ من شخص لا يلقي ورقة على الرصيف، وصاحب متجر يحافظ على المساحة أمام محله، وسائق لا يوقف مركبته بما يعطل الآخرين. حين يحترم كل فرد المساحة العامة، تصبح الحياة أسهل للجميع، خصوصًا للأطفال وكبار السن وذوي الإعاقة. لا تنتظر حملة كبيرة لتؤدي دورك؛ ابدأ من المكان الذي تستخدمه كل يوم.",image:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=88"},
 {id:"m4",category:"حياة وعمل",title:"خطوة عملية لتنظيم يوم مزدحم",text:"قبل فتح الهاتف صباحًا، اكتب ثلاث مهام فقط: واحدة لا تحتمل التأجيل، وأخرى مهمة لمستقبلك، وثالثة تخص بيتك أو صحتك. حدّد لكل مهمة وقتًا تقريبيًا، واترك مساحة للطوارئ. هذه الطريقة لا تجعل اليوم مثاليًا، لكنها تمنع التفاصيل الصغيرة من ابتلاع الأولويات. وفي نهاية اليوم راجع ما أنجزته، وانقل ما لم يكتمل إلى موعد واضح بدل حمله في ذهنك.",image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=88"},
 {id:"m5",category:"ديني",title:"الأمانة تظهر حين لا يراك أحد",text:"الأمانة ليست في الكلام عن الصدق فقط؛ تظهر في ثمن تذكره كما هو، وموعد تلتزم به، وبضاعة تصفها بلا مبالغة، وحق لا تؤخره مع قدرتك على أدائه. وهي خلق يتصل بحقوق الله وحقوق الناس، فلا يصح أن نطلب البركة ونحن نتساهل في حقوق الآخرين. راجع تعاملًا واحدًا اليوم، وأصلح ما يحتاج إلى إصلاح.",image:"https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=88"},
 {id:"m6",category:"إنساني وأسري",title:"لا تترك المريض وحيدًا مع قلقه",text:"زيارة المريض ليست اختبارًا لطول الحديث، بل فرصة لتخفيف شعوره بالوحدة. اسأله عما يحتاجه فعلًا، واعرض مساعدة محددة مثل إيصال دواء أو إنجاز معاملة أو الجلوس معه قليلًا. تجنب المقارنات والقصص المخيفة والنصائح الطبية غير المختصة. أحيانًا يكون أفضل ما تقدمه حضورًا هادئًا يحترم تعبه وخصوصيته.",image:"https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=88"},
 {id:"m7",category:"مجتمعي",title:"احترام الدور يحفظ حق الجميع",text:"في طابور الخبز أو المستشفى أو الدائرة الرسمية، قد يبدو تجاوز الدور أمرًا صغيرًا، لكنه يسلب الآخرين وقتهم ويحوّل المكان إلى فوضى. احترام النظام ليس مجاملة للموظف؛ إنه اعتراف بأن وقت الناس متساوٍ وأن حاجة غيرك لا تقل قيمة عن حاجتك. علّم أبناءك ذلك بالممارسة، وكن قدوة حين تكون مستعجلًا قبل أن تكون مرتاحًا.",image:"https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=1200&q=88"},
 {id:"m8",category:"معرفة نافعة",title:"تعلّم مهارة صغيرة كل أسبوع",text:"لا يشترط أن تبدأ دورة طويلة حتى تطور نفسك. اختر مهارة تخدم حياتك أو عملك، مثل كتابة بريد واضح، استخدام جدول للمصروفات، إصلاح أمر منزلي بسيط، أو تعلم أساس رقمي جديد. خصص لها نصف ساعة أسبوعيًا، وطبّق ما تتعلمه فورًا. المعرفة التي تتحول إلى ممارسة تبقى أكثر من معلومات كثيرة لا تجد طريقها إلى الواقع.",image:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=88"}
];

const evening:Entry[] = [
 {id:"e1",category:"ديني",title:"راجع حقًا من حقوق الناس",text:"قبل أن تنهي يومك، تذكّر أن العبادة لا تنفصل عن حسن التعامل. هل تأخر عليك حق لأحد؟ هل وعدت ولم تفِ؟ هل نقلت كلامًا أضر بإنسان؟ إن وجدت تقصيرًا، فابدأ بإصلاحه ما استطعت، ورد الحقوق إلى أصحابها، واطلب المسامحة بصدق. لا تجعل محاسبة النفس شعورًا عابرًا؛ حوّلها إلى خطوة واضحة.",image:"https://images.unsplash.com/photo-1472120435266-53107fd0c44a?auto=format&fit=crop&w=1200&q=88"},
 {id:"e2",category:"إنساني وأسري",title:"اسأل أبناءك عمّا لم يقولوه",text:"قد يعود الابن من يومه هادئًا، فيظن الأهل أن كل شيء بخير. بدل الاكتفاء بسؤال سريع عن الدراسة، امنحه مساحة ليحكي عن موقف أزعجه أو أمر أسعده. استمع دون مقاطعة أو سخرية، ولا تحول كل حديث إلى محاضرة. حين يشعر الأبناء بالأمان في الكلام، يصبح البيت مكانًا يعودون إليه عند الحيرة بدل أن يبحثوا عن مستمع بعيد.",image:"https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=88"},
 {id:"e3",category:"مجتمعي",title:"المبادرة الصغيرة تسند الجار",text:"قد يكون في المبنى جار مسن يحتاج من يشتري له حاجاته، أو أسرة تمر بظرف صعب ولا تعرف كيف تطلب المساعدة. اسأل باحترام، ولا تحرج أحدًا بإظهار حاجته أمام الناس. يمكن تنظيم تعاون بسيط بين الجيران لتوصيل طلب أو متابعة أمر طارئ. المجتمع المتماسك لا ينتظر الأزمات الكبيرة؛ يبني الثقة من مبادرات تحفظ الكرامة.",image:"https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1200&q=88"},
 {id:"e4",category:"حياة وعمل",title:"افصل بين وقت العمل ووقت البيت",text:"إذا انتهى دوامك وبقي ذهنك عالقًا في الرسائل والمهام، جرّب طقسًا بسيطًا عند العودة: دوّن ما تبقى من العمل وحدد موعد الرجوع إليه، ثم أغلق التنبيهات غير الضرورية لفترة. أخبر أسرتك إن كان هناك أمر عاجل فعلًا، وامنح بقية الوقت حضورًا حقيقيًا. التوازن لا يعني إهمال المسؤولية، بل توزيع الانتباه بعدل.",image:"https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=88"},
 {id:"e5",category:"ديني",title:"الرفق خُلُق في تفاصيل البيت",text:"يظهر الرفق في طريقة التنبيه، وفي احتمال الخطأ، وفي اختيار الوقت المناسب للنصيحة. لا تجعل التعب مبررًا لقسوة اللسان على أقرب الناس إليك. ابدأ الليلة بكلمة طيبة، واعتذر إن تجاوزت، وساعد في عمل منزلي دون انتظار طلب. حسن الخلق ليس شعارًا عامًا؛ هو سلوك يومي يراه أهل بيتك قبل غيرهم.",image:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=88"},
 {id:"e6",category:"إنساني وأسري",title:"احفظ كرامة من يطلب المساعدة",text:"إذا قصدك محتاج، فلا تجعل مساعدتك مناسبة للسؤال المحرج أو التصوير أو نشر قصته. اسأله عما يناسبه، وقدّم ما تستطيع بسرية، أو دلّه على جهة موثوقة إن لم تستطع. الحاجة ظرف يمر به الإنسان، وليست تعريفًا له. الكلمة المحترمة قد تحفظ كرامة أكثر مما تحفظه قيمة المساعدة نفسها.",image:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=88"},
 {id:"e7",category:"مجتمعي",title:"خلاف الرأي لا يبرر الإساءة",text:"قد تختلف مع قريب أو زميل أو جار في قرار أو فكرة، لكن الاختلاف لا يمنحك حق التشهير أو التقليل من شأنه. ناقش الفكرة، واذكر سبب اعتراضك، واترك مساحة للطرف الآخر كي يوضح موقفه. وإذا احتد النقاش، فالتوقف المؤقت أفضل من كلمة يصعب إصلاح أثرها. نحتاج في بيوتنا ومجالسنا إلى أدب الحوار بقدر حاجتنا إلى الرأي.",image:"https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=88"},
 {id:"e8",category:"معرفة نافعة",title:"خطوة بسيطة لحماية حساباتك",text:"لا تستخدم كلمة المرور نفسها لكل حساب، وفعّل التحقق بخطوتين متى توفر. تجنب فتح الروابط التي تصلك من جهة مجهولة، ولا تشارك رمز الدخول مع أي شخص حتى لو ادعى أنه من الدعم الفني. خصص دقائق لمراجعة الأجهزة المتصلة بحساباتك. هذه عادات رقمية أساسية تقلل فرص الاحتيال وتحمي صورك ومراسلاتك وبياناتك.",image:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=88"}
];

function getJordanClock(){
 const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Amman",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date());
 const value=(type:string)=>parts.find(p=>p.type===type)?.value??"00";
 return {date:value("year")+"-"+value("month")+"-"+value("day"),hour:Number(value("hour")),time:value("hour")+":"+value("minute")};
}
function dayNumber(date:string){return Math.floor(Date.parse(date+"T00:00:00Z")/86400000);}
function wrapText(ctx:CanvasRenderingContext2D,text:string,maxWidth:number){const words=text.split(" ");const lines:string[]=[];let line="";for(const word of words){const next=line?line+" "+word:word;if(ctx.measureText(next).width>maxWidth&&line){lines.push(line);line=word;}else line=next;}if(line)lines.push(line);return lines;}
async function makeCard(entry:Entry,edition:Edition,date:string){
 const canvas=document.createElement("canvas");canvas.width=1080;canvas.height=1350;const ctx=canvas.getContext("2d");if(!ctx)throw new Error("تعذر تجهيز الصورة");
 const bg=ctx.createLinearGradient(0,0,1080,1350);bg.addColorStop(0,"#17140e");bg.addColorStop(.55,"#080807");bg.addColorStop(1,"#21180b");ctx.fillStyle=bg;ctx.fillRect(0,0,1080,1350);
 try{const img=new Image();img.crossOrigin="anonymous";img.src=entry.image;await new Promise<void>((resolve,reject)=>{img.onload=()=>resolve();img.onerror=()=>reject(new Error("image"));});ctx.globalAlpha=.28;ctx.drawImage(img,0,0,1080,1350);ctx.globalAlpha=1;}catch{}
 const shade=ctx.createLinearGradient(0,0,0,1350);shade.addColorStop(0,"rgba(0,0,0,.56)");shade.addColorStop(.32,"rgba(0,0,0,.74)");shade.addColorStop(1,"rgba(0,0,0,.94)");ctx.fillStyle=shade;ctx.fillRect(0,0,1080,1350);
 ctx.strokeStyle="#c9a45d";ctx.lineWidth=3;ctx.strokeRect(38,38,1004,1274);ctx.lineWidth=1;ctx.strokeRect(52,52,976,1246);
 ctx.textAlign="center";ctx.direction="rtl";ctx.fillStyle="#e3c47d";ctx.font="bold 42px Georgia,serif";ctx.fillText("رسالة خير",540,145);ctx.font="24px Arial";ctx.fillStyle="#c9a45d";ctx.fillText(edition==="morning"?"الإصدار الصباحي":"الإصدار المسائي",540,198);
 ctx.font="24px Arial";ctx.fillStyle="#d5b66f";ctx.fillText(entry.category,540,300);
 ctx.font="bold 58px Georgia,serif";ctx.fillStyle="#f3dfb0";const titleLines=wrapText(ctx,entry.title,850);let y=410;for(const line of titleLines){ctx.fillText(line,540,y);y+=78;}
 ctx.strokeStyle="#b98d45";ctx.beginPath();ctx.moveTo(360,y+8);ctx.lineTo(720,y+8);ctx.stroke();
 ctx.font="34px Arial";ctx.fillStyle="#f1eadc";const bodyLines=wrapText(ctx,entry.text,820);y+=95;for(const line of bodyLines.slice(0,9)){ctx.fillText(line,540,y);y+=66;}
 ctx.font="24px Arial";ctx.fillStyle="#c9b17b";ctx.fillText(new Intl.DateTimeFormat("ar",{timeZone:"Asia/Amman",dateStyle:"long"}).format(new Date(date+"T12:00:00+03:00")),540,1160);
 ctx.font="bold 40px Georgia,serif";ctx.fillStyle="#e1bd70";ctx.fillText("هاني عقل",540,1240);
 return new Promise<Blob>((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error("تعذر حفظ الصورة")),"image/png"));
}
async function copyText(text:string){await navigator.clipboard.writeText(text);}
export default function DailyEditorial(){
 const [clock,setClock]=useState({date:"2026-01-01",hour:8,time:"08:00"});
 const [manual,setManual]=useState<Edition|null>(null);
 const [message,setMessage]=useState("");
 const [remote,setRemote]=useState<Entry[]>([]);
 const automatic:Edition=clock.hour<12?"morning":"evening";const edition=manual??automatic;
 useEffect(()=>{const update=()=>setClock(getJordanClock());update();const id=window.setInterval(update,30000);return()=>window.clearInterval(id);},[]);
 useEffect(()=>{let active=true;fetch("/api/daily-articles?edition="+edition+"&date="+clock.date,{cache:"no-store"}).then(r=>r.json()).then(data=>{if(active)setRemote((data.articles??[]).map((a: {id:string;category:string;title:string;body:string;image_url:string})=>({id:a.id,category:a.category,title:a.title,text:a.body,image:a.image_url})));}).catch(()=>{if(active)setRemote([]);});return()=>{active=false;};},[edition,clock.date]);
 const list=edition==="morning"?morning:evening;
 const offset=((dayNumber(clock.date)%list.length)+list.length)%list.length;
 const articles=useMemo(()=>remote.length?remote.slice(0,4):Array.from({length:4},(_,i)=>list[(offset+i)%list.length]),[remote,edition,offset]);
 const labelDate=new Intl.DateTimeFormat("ar-JO",{timeZone:"Asia/Amman",dateStyle:"full"}).format(new Date(clock.date+"T12:00:00+03:00"));
 const shareText=(a:Entry)=>a.title+"\n\n"+a.text+"\n\nهاني عقل | رسالة خير";
 const download=async(a:Entry)=>{const blob=await makeCard(a,edition,clock.date);const url=URL.createObjectURL(blob);const anchor=document.createElement("a");anchor.href=url;anchor.download="رسالة-خير-"+a.id+".png";anchor.click();URL.revokeObjectURL(url);};
 const instagram=async(a:Entry)=>{await download(a);await copyText(shareText(a));window.location.href="https://www.instagram.com/";setMessage("تم تجهيز الصورة وتنزيلها ونسخ النص. أرفق الصورة في إنستغرام والصق النص في وصف المنشور.");};
 const facebook=(a:Entry)=>{const url=window.location.origin+"/daily-articles";const share="https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(url)+"&quote="+encodeURIComponent(shareText(a));window.open(share,"_blank","noopener,noreferrer,width=720,height=620");};
 const whatsapp=(a:Entry)=>{const url="https://wa.me/?text="+encodeURIComponent(shareText(a)+"\n"+window.location.origin+"/daily-articles");window.open(url,"_blank","noopener,noreferrer");};
 return <main className="daily-page" dir="rtl">
  <header className="daily-header"><a href="/" className="daily-brand"><span>✦</span><b>رسالة خير</b><small>من قلمي · هاني عقل</small></a><a href="/articles">أرشيف المقالات ←</a></header>
  <section className="daily-intro"><span className="daily-kicker">كَلِمَاتٌ تُضِيءُ الْيَوْم</span><h1>مقالات اليوم</h1><p>مقالات متنوعة في الدين والإنسان والأسرة والمجتمع والحياة العملية… معرفة نافعة وكلمة طيبة لكل وقت.</p><div className="daily-author">إعداد وتوقيع <strong>هاني عقل</strong></div><div className="daily-clock"><span>{labelDate}</span><b>{clock.time} · توقيت الأردن</b></div></section>
  <section className="daily-switch" aria-label="اختيار إصدار المقالات"><div><span className="daily-kicker">إصدار اليوم</span><h2>{edition==="morning"?"الصباحي":"المسائي"}</h2><small>{edition==="morning"?"من 12:00 ليلاً حتى 11:59 صباحًا":"من 12:00 ظهرًا حتى نهاية اليوم"}</small></div><div className="daily-switch-buttons"><button className={edition==="morning"?"selected":""} onClick={()=>setManual("morning")}>الصباحي</button><button className={edition==="evening"?"selected":""} onClick={()=>setManual("evening")}>المسائي</button><button className="auto-button" onClick={()=>setManual(null)}>تلقائي</button></div></section>
  <section className="daily-grid">{articles.map((a,i)=><article className="daily-card" key={a.id}>
   <div className="daily-photo" style={{backgroundImage:"linear-gradient(0deg,rgba(0,0,0,.8),transparent 65%),url("+a.image+")"}}><span>{a.category}</span><small>0{i+1}</small></div>
   <div className="daily-card-body"><h2>{a.title}</h2><p><SacredText text={a.text}/></p><div className="daily-signature">هاني عقل</div>
    <div className="daily-actions"><button onClick={()=>void download(a)}>تحميل PNG</button><button onClick={()=>void copyText(shareText(a)).then(()=>setMessage("تم نسخ نص المقال."))}>نسخ النص</button></div>
    <div className="daily-share"><button onClick={()=>whatsapp(a)}>واتساب</button><button onClick={()=>facebook(a)}>فيسبوك</button><button onClick={()=>void instagram(a)}>إنستغرام</button></div>
   </div>
  </article>)}</section>
  {!remote.length&&<p className="daily-message" role="status">لا توجد منشورات محفوظة لهذا الإصدار اليوم حتى الآن. تُعرض مواد تمهيدية مؤقتًا إلى أن يصل الإصدار اليومي من الخادم.</p>}
  {message&&<p className="daily-message" role="status">{message}</p>}
  <footer className="daily-footer">رسالة خير <span>✦</span> هاني عقل · الكلمة الطيبة أثرٌ يبقى</footer>
 </main>;
}
