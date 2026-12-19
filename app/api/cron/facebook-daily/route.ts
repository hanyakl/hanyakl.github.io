import {createClient} from "@supabase/supabase-js";
import {NextRequest,NextResponse} from "next/server";

export const dynamic="force-dynamic";
export const maxDuration=60;

function jordanDate() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone:"Asia/Amman",
    year:"numeric",
    month:"2-digit",
    day:"2-digit"
  }).format(new Date());
}

export async function GET(request:NextRequest) {
  const secret=process.env.CRON_SECRET;
  if(!secret||request.headers.get("authorization")!=="Bearer "+secret) {
    return NextResponse.json({error:"Unauthorized"},{status:401});
  }

  const pageId=process.env.META_PAGE_ID;
  const pageToken=process.env.META_PAGE_ACCESS_TOKEN;
  const supabaseUrl=process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!pageId||!pageToken||!supabaseUrl||!serviceKey) {
    return NextResponse.json({
      error:"Missing Facebook publishing configuration",
      missing:["META_PAGE_ID","META_PAGE_ACCESS_TOKEN","NEXT_PUBLIC_SUPABASE_URL","SUPABASE_SERVICE_ROLE_KEY"].filter((key)=>!process.env[key])
    },{status:503});
  }

  const date=jordanDate();
  const postKey=`facebook:${date}`;
  const supabase=createClient(supabaseUrl,serviceKey,{
    auth:{persistSession:false,autoRefreshToken:false}
  });

  const {data:existing}=await supabase
    .from("facebook_publication_log")
    .select("id")
    .eq("post_key",postKey)
    .limit(1);
  if(existing?.length) {
    return NextResponse.json({ok:true,postKey,published:false,reason:"Already published"});
  }

  const {data:articles,error:articlesError}=await supabase
    .from("daily_editorial_entries")
    .select("id,category,title,body,image_url")
    .eq("jordan_date",date)
    .eq("edition","morning")
    .order("position",{ascending:true});
  if(articlesError) {
    return NextResponse.json({error:"Could not read today's articles",details:articlesError.message},{status:503});
  }

  if(!articles?.length) {
    return NextResponse.json({error:"No morning article exists for today",date},{status:404});
  }

  const dateNumber=Number(date.slice(-2));
  const article=articles[dateNumber%articles.length];
  const siteUrl=(process.env.PUBLIC_SITE_URL||"https://resalet-khair-jo.vercel.app").replace(/\/$/,"");
  const caption=[
    `#${article.category.replace(/\s+/g,"")}`,
    article.title,
    "",
    article.body,
    "",
    `اقرأ المزيد على ${siteUrl}`
  ].join("\n").slice(0,63206);

  const metaResponse=await fetch(
    `https://graph.facebook.com/v23.0/${encodeURIComponent(pageId)}/photos`,
    {
      method:"POST",
      headers:{"Content-Type":"application/x-www-form-urlencoded"},
      body:new URLSearchParams({
        url:article.image_url,
        caption,
        access_token:pageToken
      }),
      signal:AbortSignal.timeout(45000)
    }
  );

  const metaText=await metaResponse.text();
  let metaResult:{id?:string;error?:{message?:string}};
  try {
    metaResult=JSON.parse(metaText);
  } catch {
    metaResult={error:{message:"Meta returned invalid JSON"}};
  }

  if(!metaResponse.ok||!metaResult.id) {
    return NextResponse.json({
      error:"Facebook publishing failed",
      details:metaResult.error?.message||metaText.slice(0,400)
    },{status:502});
  }

  const {error:logError}=await supabase
    .from("facebook_publication_log")
    .insert({post_key:postKey,article_id:article.id,meta_post_id:metaResult.id});
  if(logError) {
    if(logError.code==="23505") {
      return NextResponse.json({ok:true,postKey,published:false,reason:"Concurrent duplicate prevented"});
    }
    return NextResponse.json({error:"Published on Facebook but could not save publication log",details:logError.message,metaPostId:metaResult.id},{status:500});
  }

  return NextResponse.json({ok:true,postKey,published:true,metaPostId:metaResult.id,articleId:article.id});
}
