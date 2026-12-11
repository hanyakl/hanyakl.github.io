import { handleSchedule } from "@vercel/schedules";
import { createClient } from "@supabase/supabase-js";

const images=[
 "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=88",
 "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=88",
 "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=88",
 "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=88",
 "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=88",
 "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=88",
 "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=1200&q=88",
 "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=88"
];
function jordanDate(){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Amman",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());}
async function generateEdition(edition:"morning"|"evening"){
 const apiKey=process.env.GEMINI_API_KEY,url=process.env.NEXT_PUBLIC_SUPABASE_URL,serviceKey=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!apiKey||!url||!serviceKey)throw new Error("Set GEMINI_API_KEY and SUPABASE_SERVICE_ROLE_KEY in Vercel Production.");
 const date=jordanDate(),supabase=createClient(url,serviceKey,{auth:{persistSession:false,autoRefreshToken:false}});
 const {data:existing,error:readError}=await supabase.from("daily_editorial_entries").select("id").eq("jordan_date",date).eq("edition",edition).limit(1);
 if(readError)throw new Error("Apply the daily editorial SQL migration: "+readError.message);
 if(existing?.length){console.log("Edition already generated",date,edition);return;}
 const prompt=[
 "اكتب أربعة مقالات عربية أصلية لمنصة رسالة خير. موضوعاتها متنوعة بين الحكمة والخواطر الهادئة وتأملات الحياة والأخلاق والعلاقات والصبر والامتنان والعمل النافع.",
 "كل مقال بعنوان جذاب وتصنيف ونص من 80 إلى 120 كلمة بلغة عربية فصيحة هادئة وطبيعية. نوّع الأفكار ولا تكرر العبارات.",
 "لا تنسب آية أو حديثًا أو قولًا إلى مصدر إلا مع اليقين بصحته؛ والأفضل عدم اقتباس نصوص دينية حرفية. لا تصدر فتاوى ولا نصائح طبية أو مالية.",
 "الإصدار: "+(edition==="morning"?"صباحي":"مسائي")+".",
 'أعد JSON فقط بالشكل {"articles":[{"category":"...","title":"...","body":"...","imageIndex":0}]} واجعل imageIndex عددًا صحيحًا بين 0 و7.'
 ].join(" ");
 const response=await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key="+encodeURIComponent(apiKey),{
  method:"POST",headers:{"Content-Type":"application/json"},
  body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:0.85,responseMimeType:"application/json"}}),
  signal:AbortSignal.timeout(45000)
 });
 if(!response.ok)throw new Error("Gemini generation failed: "+(await response.text()).slice(0,350));
 const payload=await response.json(),raw=payload?.candidates?.[0]?.content?.parts?.map((part:{text?:string})=>part.text??"").join("")??"";
 let parsed:{articles?:Array<{category?:string;title?:string;body?:string;imageIndex?:number}>};
 try{parsed=JSON.parse(raw.replace(/^\s*\x60{3}(?:json)?/i,"").replace(/\x60{3}\s*$/,"").trim());}catch{throw new Error("Gemini returned invalid JSON.");}
 const rows=(parsed.articles??[]).slice(0,4).map((article,index)=>({
  jordan_date:date,edition,position:index+1,
  category:String(article.category??"تأملات الحياة").slice(0,60),
  title:String(article.title??"كلمة طيبة").slice(0,140),
  body:String(article.body??"").slice(0,1800),
  image_url:images[Math.max(0,Math.min(7,Number(article.imageIndex)||0))]
 })).filter(row=>row.body.length>=100);
 if(rows.length!==4)throw new Error("AI did not return four complete articles.");
 const {error}=await supabase.from("daily_editorial_entries").insert(rows);
 if(error)throw new Error("Could not save daily edition: "+error.message);
 console.log("Generated daily edition",date,edition,rows.length);
}

export const POST=handleSchedule(async(metadata)=>{
 const name=String(metadata.name??"");
 const edition=name.endsWith("evening")?"evening":name.endsWith("morning")?"morning":null;
 if(!edition)throw new Error("Unknown schedule name: "+name);
 await generateEdition(edition);
});
