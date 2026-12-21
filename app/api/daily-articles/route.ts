import {createClient} from "@supabase/supabase-js";
import {NextRequest,NextResponse} from "next/server";

export const dynamic="force-dynamic";
export const revalidate=0;

const responseHeaders={"Cache-Control":"no-store, no-cache, must-revalidate, proxy-revalidate","CDN-Cache-Control":"no-store","Cloudflare-CDN-Cache-Control":"no-store"};

function jordanDate(){
  return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Amman",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
}

function validDate(value:string){
  if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(value))return false;
  const parsed=new Date(value+"T00:00:00.000Z");
  return Number.isFinite(parsed.getTime())&&parsed.toISOString().slice(0,10)===value;
}

export async function GET(request:NextRequest){
  const edition=request.nextUrl.searchParams.get("edition");
  const requestedDate=request.nextUrl.searchParams.get("date");
  const date=requestedDate??jordanDate();

  if(edition!=="morning"&&edition!=="evening"){
    return NextResponse.json({error:"Invalid edition"},{status:400,headers:responseHeaders});
  }
  if(!validDate(date)){
    return NextResponse.json({error:"Invalid date. Use YYYY-MM-DD."},{status:400,headers:responseHeaders});
  }

  const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if(!url||!key){
    return NextResponse.json({articles:[],date,edition,notReady:true,error:"Daily content database is not configured."},{status:503,headers:responseHeaders});
  }

  try{
    const supabase=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
    const {data,error}=await supabase
      .from("daily_editorial_entries")
      .select("id,jordan_date,edition,category,title,body,image_url,position,created_at")
      .eq("jordan_date",date)
      .eq("edition",edition)
      .order("position",{ascending:true});

    if(error){
      return NextResponse.json({articles:[],date,edition,notReady:true,error:"Could not load the daily edition."},{status:503,headers:responseHeaders});
    }

    const articles=data??[];
    return NextResponse.json({
      articles,
      date,
      edition,
      count:articles.length,
      lastUpdated:articles.reduce<string|null>((latest,item)=>!latest||item.created_at>latest?item.created_at:latest,null)
    },{headers:responseHeaders});
  }catch{
    return NextResponse.json({articles:[],date,edition,error:"Daily content service is temporarily unavailable."},{status:503,headers:responseHeaders});
  }
}
