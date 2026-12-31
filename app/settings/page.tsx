"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
const KEY="resalet-khair-settings-v1";
export default function SettingsPage(){
const [fontScale,setFontScale]=useState(100);const [reduceMotion,setReduceMotion]=useState(false);const [ready,setReady]=useState(false);const [notice,setNotice]=useState("تُطبّق الإعدادات على هذا الجهاز والمتصفح.");
useEffect(()=>{try{const value=JSON.parse(localStorage.getItem(KEY)||"{}");if([100,110,120].includes(value.fontScale))setFontScale(value.fontScale);if(typeof value.reduceMotion==="boolean")setReduceMotion(value.reduceMotion);}catch{}setReady(true);},[]);
useEffect(()=>{if(!ready)return;document.documentElement.style.fontSize=fontScale+"%";document.documentElement.dataset.rkReduceMotion=String(reduceMotion);try{localStorage.setItem(KEY,JSON.stringify({fontScale,reduceMotion}));}catch{setNotice("تعذر حفظ الإعدادات؛ ستظل مطبقة حتى إغلاق الصفحة.");}},[fontScale,reduceMotion,ready]);
function reset(){setFontScale(100);setReduceMotion(false);setNotice("تمت إعادة إعدادات العرض إلى الوضع الافتراضي.");}
return <main className="rk-nav-page" dir="rtl"><div className="rk-nav-page-inner">
<header className="rk-nav-page-top"><Link className="rk-nav-page-brand" href="/">✦ رسالة خير</Link><Link href="/">الرئيسية ←</Link></header>
<section className="rk-nav-page-hero"><span className="rk-nav-page-kicker">PERSONAL PREFERENCES</span><h1>إعدادات المنصة</h1><p>اضبط طريقة عرض رسالة خير بما يناسب القراءة على هاتفك. تُحفظ التغييرات محليًا دون إنشاء حساب.</p></section>
<section className="rk-nav-panel">
<div className="rk-nav-option"><div><strong>حجم النص</strong><small>تكبير النصوص المعتمدة على حجم الخط الأساسي.</small></div><div className="rk-nav-choice">{[100,110,120].map(value=><button key={value} type="button" aria-pressed={fontScale===value} onClick={()=>setFontScale(value)}>{value}%</button>)}</div></div>
<div className="rk-nav-option"><div><strong>تقليل الحركة</strong><small>إيقاف معظم الانتقالات والحركات لتجربة أكثر هدوءًا.</small></div><button type="button" className={"rk-nav-action"+(!reduceMotion?" secondary":"")} aria-pressed={reduceMotion} onClick={()=>setReduceMotion(value=>!value)}>{reduceMotion?"مفعّل ✓":"تفعيل"}</button></div>
<div className="rk-nav-option"><div><strong>الوضع البصري</strong><small>تعتمد المنصة حاليًا الهوية الداكنة بالأسود والذهبي.</small></div><span className="rk-nav-muted">أسود وذهبي</span></div>
<p className="rk-nav-status" role="status">{notice}</p><button type="button" className="rk-nav-action secondary" onClick={reset}>إعادة ضبط الإعدادات</button>
</section></div></main>;
}
