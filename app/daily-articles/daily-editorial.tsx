"use client";

import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "../../lib/supabase/browser";

type Edition = "morning" | "evening";
type Entry = { id:string; category:string; title:string; text:string; image:string; createdAt?:string; verse?:string };

const morning:Entry[] = [
 {id:"m1",category:"حكمة اليوم",title:"ابدأ يومك بقلبٍ مطمئن",text:"ليس المطلوب أن تعرف كيف ستنتهي كل الطرق؛ يكفي أن تبدأ يومك بنية صالحة، وتسعى فيما تستطيع، وتستودع الله ما عجزت عنه. الطمأنينة لا تعني غياب المسؤوليات، بل أن تحملها بقلب يعرف أين يتجه.",image:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=88"},
 {id:"m2",category:"خواطر هادئة",title:"للأشياء الجميلة وقتها",text:"لا تستعجل نضج الثمار، ولا تقارن بدايتك بمنتصف طريق غيرك. بعض الأمور تحتاج صبرًا وعملًا هادئًا، وبعض الأبواب لا تُفتح إلا حين نكون مستعدين لما وراءها. امضِ بخطوات ثابتة، ولا تحتقر التقدم الصغير.",image:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=88"},
 {id:"m3",category:"تأملات الحياة",title:"ما تزرعه في الناس يعود أثره",text:"عامل الناس بما تحب أن يبقى منك في ذاكرتهم. قد ينسون تفاصيل اللقاء، لكنهم يتذكرون كيف شعروا في حضورك: هل وجدوا احترامًا أم قسوة، إنصافًا أم استعلاء؟ اجعل مرورك خفيفًا، وكلمتك طيبة، وموقفك عادلًا.",image:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=88"},
 {id:"m4",category:"حكمة اليوم",title:"القوة أن تبدأ من جديد",text:"التعثر لا يلغي ما تعلمته، والتأخر لا يعني أن الفرصة انتهت. راجع خطوتك، أصلح ما تستطيع، وابدأ من النقطة التي تقف عندها الآن. لا تجعل خطأ الأمس يسلبك مسؤولية اليوم وأمله.",image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=88"},
 {id:"m5",category:"خواطر هادئة",title:"امنح يومك معنى",text:"قد لا تستطيع تغيير العالم في صباح واحد، لكنك تستطيع أن تنجز عملًا بإتقان، وتطمئن على قريب، وتكف أذى، وتمنح أحدًا كلمة تشجعه. المعاني الكبيرة تبدأ أحيانًا من أفعال صغيرة لا يصفق لها أحد.",image:"https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=88"},
 {id:"m6",category:"تأملات الحياة",title:"لا تحمل الأمس إلى كل صباح",text:"خذ من الأمس درسه، لا ثقله كله. اعتذر إن أخطأت، وتعلم إن قصّرت، ثم اترك مساحة لنهار جديد. لا يتغير الماضي بتكرار الندم، لكن الحاضر قد يتغير بخطوة صادقة.",image:"https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=88"},
 {id:"m7",category:"حكمة اليوم",title:"رتّب أولويات قلبك",text:"ليس كل عاجل مهمًا، وليس كل ما يطلبه الناس منك واجبًا عليك. امنح حق الله حقه، وأهلك وقتهم، وعملك أمانته، ونفسك بعض الراحة. التوازن ليس أن تفعل كل شيء، بل أن تضع كل شيء في موضعه.",image:"https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=1200&q=88"},
 {id:"m8",category:"تأملات الحياة",title:"الأمل عملٌ أيضًا",text:"الأمل ليس أمنية ننتظرها مكتوفي الأيدي؛ هو أن نرى إمكان الإصلاح ثم نتحرك نحوه. ازرع ما تستطيع اليوم، ولو كان الطريق طويلًا، فكل خطوة صادقة تقرّبك من حياة أكثر اتزانًا.",image:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=88"}
];

const evening:Entry[] = [
 {id:"e1",category:"وقفة مسائية",title:"أغلق يومك بالرضا",text:"قبل أن تنام، لا تحاسب نفسك على ما لم تستطع إنجازه فقط. تذكر ما أحسنت فيه، وما تعلمته، ومن يحتاج منك اعتذارًا أو شكرًا. ثم اترك ما خرج عن قدرتك، واستقبل الغد بعزم أهدأ وقلب أصفى.",image:"https://images.unsplash.com/photo-1472120435266-53107fd0c44a?auto=format&fit=crop&w=1200&q=88"},
 {id:"e2",category:"خواطر هادئة",title:"بعض الراحة في التغافل",text:"ليس كل تصرف يحتاج إلى تفسير، ولا كل كلمة تستحق أن تسكن قلبك طويلًا. تغافل عن الهفوات الصغيرة ما استطعت، واحتفظ بوضوحك فيما يمس الحقوق والكرامة. الحكمة أن تعرف ما تتجاوزه وما لا يجوز التفريط فيه.",image:"https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=88"},
 {id:"e3",category:"تأملات الحياة",title:"القلوب تُرمّمها المواقف",text:"قد لا يحتاج من تحب إلى نصيحة طويلة؛ ربما يحتاج أن يجدك حاضرًا حين تضيق به الأيام. الوفاء ليس وعدًا جميلًا فحسب، بل موقف يتكرر، واهتمام لا ينتظر مناسبة، وصدق يظهر وقت الحاجة.",image:"https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1200&q=88"},
 {id:"e4",category:"حكمة المساء",title:"لا تجعل المقارنة تسرق سلامك",text:"لكل إنسان ظروفه وبدايته وأعباؤه. ما تراه من حياة الآخرين لقطة، لا الحكاية كلها. قِس تقدمك بما تعلمته وما أصلحته، لا بما تملكه مقارنة بغيرك. كن طموحًا دون أن تكون قاسيًا على نفسك.",image:"https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=88"},
 {id:"e5",category:"وقفة مسائية",title:"العفو لا يعني نسيان الدرس",text:"يمكن أن تسامح لتريح قلبك، وأن تضع حدودًا تحفظ كرامتك في الوقت نفسه. الصفح خلق كريم، لكنه لا يطلب منك تكرار تعريض نفسك للأذى. خذ العبرة، واترك الحقد، واختر السلام بوعي.",image:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=88"},
 {id:"e6",category:"خواطر هادئة",title:"ما بين الدعاء والسعي",text:"هناك أمور لا تملك مفاتيحها كلها، لكنك تملك أن تدعو وتسعى وتحسن الظن بالله. لا تجعل الدعاء بديلًا عن العمل، ولا تجعل العمل سببًا للغفلة عن ربك. اجمع قلبك على الرجاء، وجوارحك على الأخذ بالأسباب.",image:"https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=88"},
 {id:"e7",category:"حكمة المساء",title:"الاعتذار رفعة لا هزيمة",text:"حين تخطئ، لا تبحث عن عبارة تبرر بها كل شيء. الاعتذار الصادق اعتراف بالمسؤولية واحترام لمشاعر الآخرين، ثم محاولة حقيقية ألا يتكرر الخطأ. لا تنقصك كلمة آسف؛ الذي ينقص هو الإصرار على المكابرة.",image:"https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=88"},
 {id:"e8",category:"تأملات الحياة",title:"يكفي أنك لم تتوقف",text:"ربما لم تصل إلى ما أردت اليوم، وربما كانت خطواتك أبطأ مما تمنيت. لكنك حاولت، وتعلمت، وقاومت الاستسلام. استرح حين تحتاج، ثم أكمل. لا تقلل من شأن قلب ينهض كل مرة ويختار أن يحاول من جديد.",image:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=88"}
];

function getJordanClock(){
 const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Amman",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date());
 const value=(type:string)=>parts.find(p=>p.type===type)?.value??"00";
 return {date:value("year")+"-"+value("month")+"-"+value("day"),hour:Number(value("hour")),time:value("hour")+":"+value("minute")};
}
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
 const [clock,setClock]=useState({date:"",hour:8,time:"--:--"});
 const [manual,setManual]=useState<Edition|null>(null);
 const [message,setMessage]=useState("");
 const [remote,setRemote]=useState<Entry[]>([]);
 const [loading,setLoading]=useState(true);
 const [loadError,setLoadError]=useState("");
 const [refreshTick,setRefreshTick]=useState(0);
 const [requestedDate,setRequestedDate]=useState<string|null>(null);
 const [lastUpdated,setLastUpdated]=useState<string|null>(null);
 const automatic:Edition=clock.hour<12?"morning":"evening";const edition=manual??automatic;
 const displayDate=requestedDate??clock.date;
 useEffect(()=>{const update=()=>setClock(getJordanClock());update();const id=window.setInterval(update,30000);return()=>window.clearInterval(id);},[]);
 useEffect(()=>{let active=true;if(!displayDate)return;setLoading(true);setLoadError("");
 const load=async()=>{
  let rows:Array<{id:string;category:string;title:string;body:string;image_url:string|null;created_at?:string;position?:number}>=[];
  let lastUpdated:string|null=null;
  try{
   const response=await fetch("/api/daily-articles?edition="+edition+"&date="+displayDate+"&v="+refreshTick,{cache:"no-store",headers:{"Cache-Control":"no-cache"}});
   const data=await response.json();
   if(response.ok){rows=(data.articles??[]) as typeof rows;lastUpdated=data.lastUpdated??null;}
  }catch{}
  if(!rows.length){
   const supabase=getSupabaseBrowserClient();
   if(!supabase)throw new Error("تعذر الاتصال بقاعدة بيانات المقالات.");
   const {data,error}=await supabase.from("daily_editorial_entries").select("id,jordan_date,edition,position,category,title,body,image_url,created_at").eq("jordan_date",displayDate).eq("edition",edition).order("position",{ascending:true});
   if(error)throw new Error("تعذر تحميل منشورات هذا الإصدار: "+error.message);
   rows=(data??[]) as typeof rows;
   lastUpdated=rows.reduce<string|null>((latest,item)=>!latest||String(item.created_at??"")>latest?String(item.created_at??""):latest,null);
  }
  if(!active)return;
  setRemote(rows.map((a,i)=>({id:a.id,category:a.category,title:a.title,text:a.body,image:a.image_url||morning[i%morning.length].image,createdAt:a.created_at})));
  setLastUpdated(lastUpdated);
  setLoadError(rows.length?"":"لا توجد منشورات لهذا الإصدار في هذا التاريخ.");
 };
 void load().catch(error=>{if(active){setRemote([]);setLastUpdated(null);setLoadError(error instanceof Error?error.message:"تعذر الاتصال بخدمة المقالات.");}}).finally(()=>{if(active)setLoading(false);});
 return()=>{active=false;};
},[edition,displayDate,refreshTick]);
 useEffect(()=>{const timer=window.setInterval(()=>setRefreshTick(v=>v+1),5*60*1000);const onVisible=()=>{if(document.visibilityState==="visible")setRefreshTick(v=>v+1);};document.addEventListener("visibilitychange",onVisible);return()=>{window.clearInterval(timer);document.removeEventListener("visibilitychange",onVisible);};},[]);
 useEffect(()=>{const params=new URLSearchParams(window.location.search);const date=params.get("date");const selected=params.get("edition");if(date&&/^\d{4}-\d{2}-\d{2}$/.test(date))setRequestedDate(date);if(selected==="morning"||selected==="evening")setManual(selected);},[]);
 const labelDate=displayDate?new Intl.DateTimeFormat("ar-JO",{timeZone:"Asia/Amman",dateStyle:"full"}).format(new Date(displayDate+"T12:00:00+03:00")):"جارٍ تحديث التاريخ…";
 const articles=remote;
 const shareText=(a:Entry)=>a.title+"\n\n"+a.text+"\n\nهاني عقل | رسالة خير";
 const download=async(a:Entry)=>{const blob=await makeCard(a,edition,displayDate);const url=URL.createObjectURL(blob);const anchor=document.createElement("a");anchor.href=url;anchor.download="رسالة-خير-"+a.id+".png";anchor.click();URL.revokeObjectURL(url);};
 const instagram=async(a:Entry)=>{await download(a);await copyText(shareText(a));window.location.href="https://www.instagram.com/";setMessage("تم تجهيز الصورة وتنزيلها ونسخ النص. أرفق الصورة في إنستغرام والصق النص في وصف المنشور.");};
 const facebook=(a:Entry)=>{const url=window.location.origin+"/daily-articles";const share="https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(url)+"&quote="+encodeURIComponent(shareText(a));window.open(share,"_blank","noopener,noreferrer,width=720,height=620");};
 const whatsapp=(a:Entry)=>{const url="https://wa.me/?text="+encodeURIComponent(shareText(a)+"\n"+window.location.origin+"/daily-articles");window.open(url,"_blank","noopener,noreferrer");};
 return <main className="daily-page" dir="rtl">
  <header className="daily-header"><a href="/" className="daily-brand"><span>✦</span><b>رسالة خير</b><small>من قلمي · هاني عقل</small></a><a href="/articles">أرشيف المقالات ←</a></header>
  <section className="daily-intro"><span className="daily-kicker">كَلِمَاتٌ تُضِيءُ الْيَوْم</span><h1>مقالات اليوم</h1><p>حكمٌ وخواطر هادئة وتأملات في الحياة… كلمة طيبة لكل وقت.</p><div className="daily-author">إعداد وتوقيع <strong>هاني عقل</strong></div><div className="daily-clock"><span>{labelDate}</span><b>{clock.time} · توقيت الأردن</b>{lastUpdated&&<small>آخر تحديث: {new Intl.DateTimeFormat("ar-JO",{timeZone:"Asia/Amman",hour:"2-digit",minute:"2-digit"}).format(new Date(lastUpdated))}</small>}</div></section>
  <section className="daily-switch" aria-label="اختيار إصدار المقالات"><div><span className="daily-kicker">إصدار اليوم</span><h2>{edition==="morning"?"الصباحي":"المسائي"}</h2><small>{edition==="morning"?"من 12:00 ليلاً حتى 11:59 صباحًا":"من 12:00 ظهرًا حتى نهاية اليوم"}</small></div><div className="daily-switch-buttons"><button className={edition==="morning"?"selected":""} onClick={()=>setManual("morning")}>الصباحي</button><button className={edition==="evening"?"selected":""} onClick={()=>setManual("evening")}>المسائي</button><button className="auto-button" onClick={()=>setManual(null)}>تلقائي</button><button onClick={()=>setRefreshTick(v=>v+1)} disabled={loading}>{loading?"جارٍ التحديث…":"تحديث المحتوى"}</button></div></section>
  {loading&&<p className="daily-message" role="status">جارٍ تحميل محتوى اليوم…</p>}
  {!loading&&articles.length>0&&<section className="daily-grid">{articles.map((a,i)=><article className="daily-card" key={a.id}>
   <div className="daily-photo" style={{backgroundImage:"linear-gradient(0deg,rgba(0,0,0,.8),transparent 65%),url("+a.image+")"}}><span>{a.category}</span><small>0{i+1}</small></div>
   <div className="daily-card-body"><h2>{a.title}</h2><p>{a.text}</p><div className="daily-signature">هاني عقل</div>
    <div className="daily-actions"><button onClick={()=>void download(a)}>تحميل PNG</button><button onClick={()=>void copyText(shareText(a)).then(()=>setMessage("تم نسخ نص المقال."))}>نسخ النص</button></div>
    <div className="daily-share"><button onClick={()=>whatsapp(a)}>واتساب</button><button onClick={()=>facebook(a)}>فيسبوك</button><button onClick={()=>void instagram(a)}>إنستغرام</button></div>
   </div>
  </article>)}</section>}
  {!loading&&articles.length===0&&<p className="daily-message" role="status">{loadError||"لا توجد مواد لهذا الإصدار حتى الآن."}</p>}
  {message&&<p className="daily-message" role="status">{message}</p>}
  <footer className="daily-footer">رسالة خير <span>✦</span> هاني عقل · الكلمة الطيبة أثرٌ يبقى</footer>
 </main>;
}
