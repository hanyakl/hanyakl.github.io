"use client";
import {useEffect,useRef,useState} from "react";
import "./studio.css";

export default function StudioClient(){
 const [title,setTitle]=useState("كلمة طيبة… وأثر يبقى");
 const [body,setBody]=useState("اجعل في يومك مساحة للقرآن، ووقتًا للذكر، وقلبًا يحسن الظن بالله. فالأثر الطيب قد يبدأ بكلمة صادقة.");
 const signature = "هاني عقل | رسالة خير";
 const [status,setStatus]=useState("");
 const [statusKind,setStatusKind]=useState<"info"|"success"|"error">("info");
 const [prompt,setPrompt]=useState("");
 const [busy,setBusy]=useState<"text"|"image"|null>(null);
 const canvasRef=useRef<HTMLCanvasElement>(null);

 useEffect(()=>{
  const canvas=canvasRef.current;if(!canvas)return;
  const ctx=canvas.getContext("2d");if(!ctx)return;
  canvas.width=1080;canvas.height=1350;
  const g=ctx.createLinearGradient(0,0,1080,1350);g.addColorStop(0,"#171510");g.addColorStop(.55,"#090a09");g.addColorStop(1,"#211a10");
  ctx.fillStyle=g;ctx.fillRect(0,0,1080,1350);
  ctx.strokeStyle="#b89555";ctx.lineWidth=3;ctx.strokeRect(42,42,996,1266);
  ctx.strokeStyle="rgba(184,149,85,.35)";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(170,250);ctx.lineTo(910,250);ctx.stroke();
  ctx.fillStyle="#c8a766";ctx.textAlign="center";ctx.direction="rtl";ctx.font="bold 42px Arial";ctx.fillText("رِسَالَةُ خَيْر",540,190);
  ctx.fillStyle="#f5eddd";ctx.textAlign="right";ctx.font="bold 64px Arial";
  const wrap=(text:string,max:number,font:string)=>{ctx.font=font;const words=text.split(/\s+/);const lines:string[]=[];let line="";for(const word of words){const test=line?line+" "+word:word;if(ctx.measureText(test).width>max&&line){lines.push(line);line=word;}else line=test;}if(line)lines.push(line);return lines;};
  const titleLines=wrap(title,790,"bold 64px Arial");let y=440;for(const line of titleLines){ctx.fillText(line,930,y);y+=88;}
  ctx.fillStyle="#d8cfbd";const bodyLines=wrap(body,790,"42px Arial");ctx.font="42px Arial";y+=70;for(const line of bodyLines){ctx.fillText(line,930,y);y+=70;}
  ctx.fillStyle="#c8a766";ctx.textAlign="left";ctx.font="30px Arial";ctx.fillText(signature,115,1210);
  ctx.textAlign="center";ctx.font="24px Arial";ctx.fillText("مَعْرِفَةٌ · هِدَايَةٌ · أَثَرٌ طَيِّب",540,1270);
 },[title,body,signature]);

 const generate=async(mode:"text")=>{
  const cleanPrompt=prompt.trim();
  if(!cleanPrompt){setStatus("اكتب وصف الفكرة في الخانة أولًا، ثم اضغط التوليد.");setStatusKind("error");return;}
  if(busy)return;
  setBusy(mode);setStatus("جارٍ كتابة المنشور…");setStatusKind("info");
  try{
   const controller=new AbortController();
   const timeout=window.setTimeout(()=>controller.abort(),65000);
   let response:Response;
   try{
    response=await fetch("/api/studio/generate",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({mode,prompt:cleanPrompt}),cache:"no-store",signal:controller.signal});
   }finally{window.clearTimeout(timeout);}
   const raw=await response.text();
   let data:any={};
   try{data=raw?JSON.parse(raw):{};}catch{throw new Error("وصل رد غير مفهوم من الخادم ("+response.status+"). أعد المحاولة بعد تحديث الصفحة.");}
   if(!response.ok)throw new Error(data.error||"تعذر التوليد. رمز الخطأ: "+response.status);
   if(mode==="text"){
    if(typeof data.title!=="string"||typeof data.body!=="string"||!data.title.trim()||!data.body.trim())throw new Error("لم يصل نص صالح من خدمة الكتابة.");
    setTitle(data.title);setBody(data.body);
    setStatus("تم إنشاء النص بنجاح وإضافته إلى المحرر.");setStatusKind("success");
   }
  }catch(error){
   const message=error instanceof Error&&error.name==="AbortError"?"تأخر رد خدمة الذكاء الاصطناعي أكثر من دقيقة. حاول مرة أخرى.":error instanceof Error?error.message:"حدث خطأ غير متوقع.";
   setStatus(message);setStatusKind("error");
  }finally{setBusy(null);}
 };

 const copy=async()=>{try{await navigator.clipboard.writeText(title+"\n\n"+body+"\n\n"+signature);setStatus("تم نسخ المنشور.");setStatusKind("success");}catch{setStatus("تعذر النسخ تلقائيًا؛ حدّد النص وانسخه.");setStatusKind("error");}};
 const download=()=>{
  const canvas=canvasRef.current;if(!canvas)return;const a=document.createElement("a");a.download="resalet-khair-post.png";a.href=canvas.toDataURL("image/png");a.click();setStatus("تم تجهيز صورة المنشور PNG.");setStatusKind("success");
 };
 const share=async()=>{const text=title+"\n\n"+body+"\n\n"+signature;try{if(navigator.share)await navigator.share({title,text});else{await navigator.clipboard.writeText(text);setStatus("المشاركة غير مدعومة هنا؛ تم نسخ النص.");setStatusKind("success");return;}setStatus("تم فتح نافذة المشاركة.");setStatusKind("success");}catch(e){if((e as Error).name!=="AbortError"){setStatus("لم تكتمل المشاركة.");setStatusKind("error");}}};

 return <main className="studio-page" dir="rtl">
  <a className="studio-skip" href="#studio-editor">انتقل إلى أدوات التحرير</a>
  <header className="studio-top"><a href="/">← رسالة خير</a><nav className="studio-nav" aria-label="التنقل داخل الاستوديو"><a href="#studio-editor">المحرر</a><a href="#studio-preview">المعاينة</a><a href="#studio-tools">أدوات النشر</a></nav><span>استوديو المحتوى</span></header>
  <section className="studio-intro"><span>استوديو رسالة خير</span><h1>اصنع منشورك… وشاركه</h1><p>اكتب وصف فكرتك، ودع الاستوديو يجهز لك النص، ثم حرّره ونزّله أو شاركه.</p></section>
  <section className="studio-layout">
   <div className="studio-editor" id="studio-editor">
    <label>فكرة المحتوى للذكاء الاصطناعي<textarea value={prompt} onChange={e=>setPrompt(e.target.value)} rows={3} maxLength={3000} placeholder="مثال: منشور مؤثر عن بر الوالدين…"/></label>
    <div className="studio-actions" id="studio-tools">
     <button type="button" disabled={busy!==null} onClick={()=>generate("text")}>{busy==="text"?"جارٍ توليد النص…":"توليد نص بالذكاء الاصطناعي"}</button>
    </div>
    <p className={"studio-status studio-status-"+statusKind} role="status" aria-live="polite">{status||"اكتب وصفك ثم اختر توليد النص."}</p>
    <label>عنوان المنشور<input value={title} onChange={e=>setTitle(e.target.value)} maxLength={90}/></label>
    <label>نص المنشور<textarea value={body} onChange={e=>setBody(e.target.value)} rows={7} maxLength={650}/></label>
    <p className="studio-signature-lock">التوقيع الثابت: هاني عقل | رسالة خير</p>
    <p className="studio-status studio-status-info" role="note">توليد الصور الفوتوغرافية بالذكاء الاصطناعي متوقف مؤقتًا حتى يتوفر رصيد للخدمة. زر التنزيل الحالي ينشئ بطاقة نصية أسود وذهبي من المعاينة، وليس صورة مولّدة بالذكاء الاصطناعي.</p>
    <div className="studio-actions"><button type="button" onClick={download}>تنزيل الصورة PNG</button><button type="button" onClick={copy}>نسخ النص</button><button type="button" onClick={share}>مشاركة</button></div>
   </div>
   <div className="studio-preview" id="studio-preview"><h2>معاينة المنشور</h2><canvas ref={canvasRef} aria-label="معاينة صورة المنشور"/><small>تصميم أسود وذهبي للنص قابل للتنزيل والنشر.</small></div>
  </section>
  <footer className="studio-foot">رسالة خير · إعداد وإشراف هاني عقل</footer>
 </main>;
}
