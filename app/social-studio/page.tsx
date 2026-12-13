"use client";
import {useMemo,useRef,useState} from "react";
import "./social-studio.css";

const backgrounds=[
"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1600&q=90",
"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=90",
"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=90",
"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1600&q=90"
];
const themes=[
{label:"إيماني",title:"حين يطمئن القلب",body:"لا تحمل همّ الغد وحدك؛ خذ بالأسباب، وأحسن الظن بالله، واجعل الدعاء رفيق سعيك. ما عند الله لا يُنال بالقلق، بل بالتوكل والعمل والصبر."},
{label:"أخلاقي",title:"الأثر الطيب يبقى",body:"قد تنسى الوجوه كلمات كثيرة، لكنها لا تنسى من عاملها برحمة واحترام. اجعل مرورك خفيفًا على القلوب، واترك في كل مكان أثرًا يليق بك."},
{label:"تأملات",title:"لا تؤجل الخير",body:"ليس مطلوبًا أن تغيّر العالم دفعة واحدة. ابدأ بخطوة صادقة، وكلمة طيبة، وحق تؤديه، وقلب لا يحمل الأذى. الأعمال الصغيرة إذا داومت عليها صنعت أثرًا كبيرًا."},
{label:"دعاء",title:"اللهم طمأنينة لا تزول",body:"اللهم اشرح صدورنا، ويسّر أمورنا، واغفر ذنوبنا، واحفظ أهلنا وأحبتنا، وارزقنا قلوبًا راضية وأعمالًا صالحة وأيامًا عامرة بذكرك."},
{label:"صباحي",title:"صباح يبدأ بالحمد",body:"صباح الخير لكل قلب يبدأ يومه بالحمد، ويسعى بالحلال، ويزرع المعروف، ويترك النتائج على الله. اللهم اجعل يومنا خيرًا وبركة."},
{label:"إنساني",title:"كن سندًا",body:"لا تعرف ما الذي يمر به الآخرون؛ فكن لينًا في حديثك، كريمًا في عذرك، حاضرًا حين تستطيع المساعدة. الرحمة لا تحتاج مناسبة، بل قلبًا يشعر."}
];
export default function SocialStudioPage(){
 const [mode,setMode]=useState<"post"|"article"|"image">("image");
 const [topic,setTopic]=useState("الأمل وحسن التوكل");
 const [tone,setTone]=useState("إيماني");
 const [title,setTitle]=useState(themes[0].title);
 const [body,setBody]=useState(themes[0].body);
 const [caption,setCaption]=useState("");
 const [bg,setBg]=useState(0);
 const [format,setFormat]=useState("square");
 const [notice,setNotice]=useState("");
 const [imagePrompt,setImagePrompt]=useState("مشهد فوتوغرافي سينمائي هادئ يعبّر عن الأمل والسكينة، ضوء ذهبي ناعم ومساحة فارغة أنيقة للنص.");
 const [aiImage,setAiImage]=useState("");
 const [isGenerating,setIsGenerating]=useState(false);
 const canvasRef=useRef<HTMLCanvasElement>(null);
 const dimensions=format==="story"?{w:1080,h:1920}:format==="landscape"?{w:1200,h:630}:{w:1080,h:1080};
 const generated=useMemo(()=>({title:title||"رسالة خير",body:body||"كلمات طيبة تترك أثرًا طيبًا."}),[title,body]);
 async function generateAIImage(){
  if(isGenerating)return;
  setIsGenerating(true);
  setNotice("⏳ بدأ طلب إنشاء الصورة… انتظر حتى تكتمل العملية.");
  try{
   const ratio=format==="story"?"9:16":format==="landscape"?"16:9":"1:1";
   const response=await fetch("/api/social-studio/generate-image",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({prompt:imagePrompt,aspectRatio:ratio})});
   const raw=await response.text();
   let data:{image?:string;error?:string}={};
   try{data=JSON.parse(raw);}catch{throw new Error("الخادم أعاد استجابة غير مفهومة ("+response.status+").");}
   if(!response.ok||!data.image)throw new Error(data.error||"تعذر إنشاء الصورة (HTTP "+response.status+").");
   setAiImage(data.image);
   setNotice("✓ تم إنشاء صورة جديدة. ظهرت في المعاينة ويمكن تنزيلها.");
  }catch(error){
   setNotice("تعذر إنشاء الصورة: "+(error instanceof Error?error.message:"خطأ غير معروف"));
  }finally{setIsGenerating(false);}
 }
 function generate(){
  const chosen=themes.find(x=>x.label===tone)||themes[0];
  const cleanTopic=topic.trim();
  const topicTag=cleanTopic?`#${cleanTopic.replace(/\\s+/g,"_")}`:"";
  const finalTitle=cleanTopic?`${chosen.title}.. ${cleanTopic}`:chosen.title;
  const finalBody=cleanTopic
   ?`في رحاب الحديث عن (${cleanTopic}): ${chosen.body}`
   :chosen.body;
  setTitle(finalTitle);
  setBody(finalBody);
  setCaption(`${finalTitle}\\n\\n${finalBody}\\n\\n#رسالة_خير #هاني_عقل #كلمة_طيبة ${topicTag}`.trim());
  setNotice("✓ تم تجهيز النص وربطه بموضوع المحتوى مع التوقيع الثابت.");
 }

 async function download(){
  const canvas=canvasRef.current;if(!canvas)return;
  const {w,h}=dimensions;canvas.width=w;canvas.height=h;
  const ctx=canvas.getContext("2d");if(!ctx)return;
  const img=new Image();img.crossOrigin="anonymous";
  img.onload=()=>{
   ctx.drawImage(img,0,0,w,h);
   const shade=ctx.createLinearGradient(0,0,0,h);shade.addColorStop(0,"rgba(0,0,0,.28)");shade.addColorStop(.48,"rgba(0,0,0,.48)");shade.addColorStop(1,"rgba(0,0,0,.82)");ctx.fillStyle=shade;ctx.fillRect(0,0,w,h);
   ctx.textAlign="right";ctx.direction="rtl";ctx.fillStyle="#e8d2a0";ctx.font="bold "+Math.round(w*.065)+"px Arial";
   const max=w*.78;const lines=wrap(ctx,generated.title,max);let y=h*.42;lines.forEach(line=>{ctx.fillText(line,w*.86,y);y+=w*.09;});
   ctx.fillStyle="#fff";ctx.font=Math.round(w*.036)+"px Arial";wrap(ctx,generated.body,max).slice(0,7).forEach(line=>{y+=w*.065;ctx.fillText(line,w*.86,y);});
   ctx.textAlign="left";ctx.fillStyle="#e4c47f";ctx.font="bold "+Math.round(w*.034)+"px Arial";ctx.fillText("هاني عقل",w*.07,h*.93);
   ctx.strokeStyle="rgba(228,196,127,.85)";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(w*.07,h*.945);ctx.lineTo(w*.31,h*.945);ctx.stroke();
   canvas.toBlob(blob=>{if(!blob){setNotice("تعذر تجهيز الصورة؛ جرّب صورة خلفية أخرى.");return;}const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="resalet-khair-social.png";a.click();URL.revokeObjectURL(a.href);setNotice("تم تنزيل الصورة بتوقيع ثابت مدمج داخلها.");},"image/png");
  };
  img.onerror=()=>setNotice("تعذر تحميل الخلفية المختارة. اختر صورة أخرى.");
  img.src=aiImage||backgrounds[bg];
 }
 async function copy(){try{await navigator.clipboard.writeText((caption||generated.title+"\n\n"+generated.body)+"\n\n— هاني عقل | رسالة خير");setNotice("تم نسخ المنشور مع التوقيع.");}catch{setNotice("تعذر النسخ من المتصفح.");}}
 function wrap(ctx:CanvasRenderingContext2D,text:string,max:number){const words=text.split(" ");const lines:string[]=[];let line="";for(const word of words){const test=line?line+" "+word:word;if(ctx.measureText(test).width>max&&line){lines.push(line);line=word;}else line=test;}if(line)lines.push(line);return lines;}
 return <main className="social-studio" dir="rtl">
 <header><a href="/">✦ رسالة خير</a><span>استوديو النشر</span></header>
 <section className="studio-hero"><small>RESALAT KHAIR · SOCIAL STUDIO</small><h1>اصنع منشورك… واترك أثرًا</h1><p>جهّز مقالات ومنشورات وصورًا للنشر على منصات التواصل، بتوقيع ثابت يحمل هويتك.</p></section>
 <nav className="studio-tabs">{(["post","article","image"] as const).map((v)=><button className={mode===v?"active":""} onClick={()=>setMode(v)} key={v}>{v==="post"?"منشور جاهز":v==="article"?"مقال للنشر":"تصميم صورة"}</button>)}</nav>
 <section className="studio-work">
 <div className="studio-controls">
 {mode==="image"&&<div className="ai-image-controls"><label>وصف الصورة التي تريد إنشاءها<textarea rows={4} maxLength={1500} value={imagePrompt} onChange={e=>setImagePrompt(e.target.value)} placeholder="اكتب أي فكرة تريدها؛ لا توجد قوالب أو مشاهد محددة…"/><small>{imagePrompt.length}/1500 حرف · وصف مفتوح بلا خيارات صور محددة</small></label><button type="button" className="gold-button" onClick={generateAIImage} disabled={isGenerating}>{isGenerating?"جارٍ إنشاء الصورة…":"✦ أنشئ صورة بالذكاء الاصطناعي"}</button><p className="studio-notice" role="status" aria-live="polite">{notice||"ستظهر هنا حالة إنشاء الصورة أو سبب تعذّرها."}</p></div>}
 <label>موضوع المحتوى<input value={topic} onChange={e=>setTopic(e.target.value)} placeholder="اكتب موضوع المنشور"/></label>
 <label>التصنيف<select value={tone} onChange={e=>setTone(e.target.value)}>{themes.map(t=><option key={t.label}>{t.label}</option>)}</select></label>
 <button className="gold-button" onClick={generate}>توليد محتوى جاهز</button>
 <label>عنوان المنشور<input value={title} onChange={e=>setTitle(e.target.value)}/></label>
 <label>النص<textarea rows={mode==="article"?9:6} value={body} onChange={e=>setBody(e.target.value)}/></label>
 {mode==="article"&&<p className="studio-hint">يمكنك إعداد مقال أطول هنا؛ أضف فقراته في مربع النص ثم انسخه للنشر.</p>}
 <label>وصف النشر والوسوم<textarea rows={3} value={caption} onChange={e=>setCaption(e.target.value)} placeholder="وصف مختصر ووسوم اختيارية"/></label>
 <div className="studio-buttons"><button onClick={copy}>نسخ المنشور</button><button onClick={download}>تنزيل الصورة PNG</button></div>
 </div>
 <div className="studio-preview-wrap"><div className="studio-preview" style={{backgroundImage:"linear-gradient(180deg,rgba(0,0,0,.18),rgba(0,0,0,.82)),url("+(aiImage||backgrounds[bg])+")",aspectRatio:format==="story"?"9/16":format==="landscape"?"1200/630":"1/1"}}><div className="preview-copy"><h2>{generated.title}</h2><p>{generated.body}</p></div><div className="fixed-signature">هاني عقل</div></div>
 <div className="studio-options"><label>مقاس الصورة<select value={format} onChange={e=>setFormat(e.target.value)}><option value="square">مربع 1:1</option><option value="story">ستوري / ريلز 9:16</option><option value="landscape">أفقي 1.91:1</option></select></label>{mode!=="image"&&<label>الخلفية<select value={bg} onChange={e=>setBg(Number(e.target.value))}><option value={0}>شروق هادئ</option><option value={1}>طبيعة سينمائية</option><option value={2}>غابة خضراء</option><option value={3}>جبال وضباب</option></select></label>}</div>
 <p className="fixed-note">التوقيع أسفل يسار الصورة ثابت، مدمج عند التنزيل، ولا يوجد حقل لتعديله أو حذفه.</p></div>
 </section>
 <canvas ref={canvasRef} className="studio-hidden-canvas"/>
 </main>;
}