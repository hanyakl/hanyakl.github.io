import React from "react";

/** Preserve original wording; only explicitly marked Quran/Hadith quotations receive source styling. */
export default function SacredText({text}:{text:string}) {
  const parts:React.ReactNode[]=[];
  const pattern=/(﴿[^﴾]+﴾|(?:قال رسول الله ﷺ|قال النبي ﷺ|عن النبي ﷺ|قال رسول الله صلى الله عليه وسلم)\s*[:：]?\s*[«“"][^»”"]+[»”"])/g;
  let last=0,match:RegExpExecArray|null,index=0;
  while((match=pattern.exec(text))!==null){
    if(match.index>last)parts.push(text.slice(last,match.index));
    const value=match[0];
    parts.push(<span key={index++} className={value.startsWith("﴿")?"sacred-quran-quote":"sacred-hadith-quote"} dir="rtl">{value}</span>);
    last=match.index+value.length;
  }
  if(last<text.length)parts.push(text.slice(last));
  return <>{parts}</>;
}
