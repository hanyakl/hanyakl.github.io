import { NextResponse } from "next/server";
import { env } from "cloudflare:workers";
export const runtime = "edge";
type Obj = { key: string; size: number };
type Bucket = { list: (o?: { prefix?: string; cursor?: string; limit?: number }) => Promise<{objects: Obj[]; truncated: boolean; cursor?: string}> };
export async function GET() {
 const bucket = (env as unknown as {RESALAT_MEDIA?: Bucket}).RESALAT_MEDIA;
 if (!bucket) return NextResponse.json({items:[],message:"تخزين رسالة خير غير مربوط بهذه النسخة."},{status:503,headers:{"Cache-Control":"no-store"}});
 try {
  const objects: Obj[]=[]; let cursor: string|undefined;
  for(let i=0;i<20;i++){const page=await bucket.list({prefix:"media/",cursor,limit:1000});objects.push(...page.objects);if(!page.truncated||!page.cursor)break;cursor=page.cursor;}
  const items=objects.filter(o=>[".mp4",".webm",".mov",".mp3",".m4a",".aac",".ogg",".wav"].some(ext=>o.key.toLowerCase().endsWith(ext))).map(o=>{
   const id=o.key.slice(6).replaceAll("/","__"); const audio=[".mp3",".m4a",".aac",".ogg",".wav"].some(ext=>o.key.toLowerCase().endsWith(ext));
   const folder=o.key.split("/")[1]?.toLowerCase()||"";
   const kind=/lecture|mohadra|محاض/.test(folder)?"محاضرة":/sermon|khutba|خطبة/.test(folder)?"خطبة":/program|barnam|برنامج/.test(folder)?"برنامج":"درس";
   const title=(o.key.split("/").pop()||o.key).replace(/\.[^.]+$/,"").replace(/[-_]+/g," ");
   return {id,title,kind,mediaType:audio?"audio":"video",fileUrl:"/api/media/"+encodeURIComponent(id)+"/stream",downloadUrl:"/api/media/"+encodeURIComponent(id)+"/stream?download=1",size:o.size};
  }).sort((a,b)=>a.title.localeCompare(b.title,"ar"));
  return NextResponse.json({items,message:items.length?"":"لا توجد ملفات فعلية في مكتبة R2 بعد."},{headers:{"Cache-Control":"no-store"}});
 } catch { return NextResponse.json({items:[],message:"تعذر قراءة مكتبة R2."},{status:503,headers:{"Cache-Control":"no-store"}}); }
}