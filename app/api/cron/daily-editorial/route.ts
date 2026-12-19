import {createClient} from "@supabase/supabase-js";
import {NextRequest,NextResponse} from "next/server";
export const dynamic="force-dynamic";
export const maxDuration=60;
const images=[
"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=88",
"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=88",
"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=88",
"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=88",
"https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=88",
"https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=88",
"https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=1200&q=88",
"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=88"];
function jordanDate(){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Amman",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());}
export async function GET(request:NextRequest){
 const secret=process.env.CRON_SECRET;
 if(!secret||request.headers.get("authorization")!=="Bearer "+secret)return NextResponse.json({error:"Unauthorized"},{status:401});
 const edition=request.nextUrl.searchParams.get("edition");
 if(edition!=="morning"&&edition!=="evening")return NextResponse.json({error:"Invalid edition"},{status:400});
 const apiKey=process.env.GEMINI_API_KEY,url=process.env.NEXT_PUBLIC_SUPABASE_URL,serviceKey=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!apiKey||!url||!serviceKey)return NextResponse.json({error:"Missing GEMINI_API_KEY or SUPABASE_SERVICE_ROLE_KEY"},{status:503});
 const date=jordanDate(),supabase=createClient(url,serviceKey,{auth:{persistSession:false,autoRefreshToken:false}});
 const {data:existing,error:readError}=await supabase.from("daily_editorial_entries").select("id").eq("jordan_date",date).eq("edition",edition).limit(1);
 if(readError)return NextResponse.json({error:"Database table not ready; apply migration 20261211_daily_editorial_entries.sql",details:readError.message},{status:503});
 if(existing?.length)return NextResponse.json({ok:true,edition,date,created:false});
 const prompt=[
 "اكتب أربعة مقالات عربية أصلية لمنصة رسالة خير. موضوعاتها متنوعة بين الحكمة والخواطر الهادئة وتأملات الحياة والأخلاق والعلاقات والصبر والامتنان والعمل النافع.",
 "كل مقال بعنوان جذاب وتصنيف ونص من 80 إلى 120 كلمة بلغة عربية فصيحة هادئة وطبيعية. نوّع الأفكار ولا تكرر العبارات.",
 "لا تنسب آية أو حديثًا أو قولًا إلى مصدر إلا مع اليقين بصحته؛ والأفضل عدم اقتباس نصوص دينية حرفية. لا تصدر فتاوى ولا نصائح طبية أو مالية.",
 "الإصدار: "+(edition==="morning"?"صباحي":"مسائي")+".",
 'أعد JSON فقط بالشكل {"articles":[{"category":"...","title":"...","body":"...","imageIndex":0}]} واجعل imageIndex عددًا صحيحًا بين 0 و7.'
 ].join(" ");
 const aiResponse=await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key="+encodeURIComponent(apiKey),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:0.85,responseMimeType:"application/json"}}),signal:AbortSignal.timeout(45000)});
 if(!aiResponse.ok)return NextResponse.json({error:"AI generation failed",details:(await aiResponse.text()).slice(0,400)},{status:502});
 const ai=await aiResponse.json(),raw=ai?.candidates?.[0]?.content?.parts?.map((p:{text?:string})=>p.text??"").join("")??"";
 let parsed:{articles?:Array<{category?:string;title?:string;body?:string;imageIndex?:number}>};
 try{parsed=JSON.parse(raw.replace(/^\s*\x60{3}(?:json)?/i,"").replace(/\x60{3}\s*$/,"").trim());}catch{return NextResponse.json({error:"AI returned invalid JSON"},{status:502});}
 const entries=(parsed.articles??[]).slice(0,4).map((a,i)=>({jordan_date:date,edition,position:i+1,category:String(a.category??"تأملات الحياة").slice(0,60),title:String(a.title??"كلمة طيبة").slice(0,140),body:String(a.body??"").slice(0,1800),image_url:images[Math.max(0,Math.min(7,Number(a.imageIndex)||0))]})).filter(a=>a.body.length>=100);
 if(entries.length!==4)return NextResponse.json({error:"AI did not return four complete articles"},{status:502});
 const {error}=await supabase.from("daily_editorial_entries").insert(entries);
 if(error)return NextResponse.json({error:"Could not save daily edition",details:error.message},{status:500});
 return NextResponse.json({ok:true,edition,date,created:true,count:entries.length});
}
