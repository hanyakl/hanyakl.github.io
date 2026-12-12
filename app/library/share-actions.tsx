"use client";
import {useState} from "react";

type Props={title:string;text:string;url?:string;compact?:boolean};
export default function ShareActions({title,text,url,compact=false}:Props){
 const [status,setStatus]=useState("");
 const pageUrl=typeof window!=="undefined"?(url ? new URL(url,window.location.origin).toString() : window.location.href):(url||"");
 const signature="\n\nهاني عقل | رسالة خير";
 const message=(text||title)+signature+"\n"+pageUrl;
 async function copy(){try{await navigator.clipboard.writeText(message);setStatus("تم نسخ النص والرابط مع التوقيع");}catch{setStatus("تعذر النسخ؛ استخدم زر المشاركة");}}
 async function nativeShare(){if(navigator.share){try{await navigator.share({title,text:message,url:pageUrl});}catch{}}else await copy();}
 const wa="https://wa.me/?text="+encodeURIComponent(message);
 const fb="https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(pageUrl)+"&quote="+encodeURIComponent(message);
 return <div className={"share-actions"+(compact?" compact":"")} aria-label="مشاركة المحتوى">
  <button type="button" onClick={nativeShare}>مشاركة</button>
  <a href={wa} target="_blank" rel="noreferrer">واتساب</a>
  <a href={fb} target="_blank" rel="noreferrer">فيسبوك</a>
  <button type="button" onClick={copy}>إنستغرام · نسخ</button>
  {status&&<small role="status">{status}</small>}
 </div>;
}
