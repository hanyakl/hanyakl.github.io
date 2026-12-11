import {createClient} from "@supabase/supabase-js";
import {NextRequest,NextResponse} from "next/server";
export const dynamic="force-dynamic";
function jordanDate(){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Amman",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());}
export async function GET(request:NextRequest){
 const edition=request.nextUrl.searchParams.get("edition"),date=request.nextUrl.searchParams.get("date")??jordanDate();
 if(edition!=="morning"&&edition!=="evening")return NextResponse.json({error:"Invalid edition"},{status:400});
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
 if(!url||!key)return NextResponse.json({articles:[]});
 const supabase=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
 const {data,error}=await supabase.from("daily_editorial_entries").select("id,category,title,body,image_url,position").eq("jordan_date",date).eq("edition",edition).order("position",{ascending:true});
 if(error)return NextResponse.json({articles:[],notReady:true});
 return NextResponse.json({articles:data??[]});
}
