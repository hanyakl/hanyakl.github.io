"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
type InstallPromptEvent=Event&{prompt:()=>Promise<void>;userChoice:Promise<{outcome:"accepted"|"dismissed";platform?:string}>};
export default function DownloadsPage(){
const [installPrompt,setInstallPrompt]=useState<InstallPromptEvent|null>(null);const [installed,setInstalled]=useState(false);const [notice,setNotice]=useState("يمكنك تثبيت المنصة كتطبيق من المتصفح إذا كان جهازك يدعم ذلك.");
useEffect(()=>{const beforeInstall=(event:Event)=>{event.preventDefault();setInstallPrompt(event as InstallPromptEvent);};const onInstalled=()=>{setInstalled(true);setInstallPrompt(null);setNotice("تم تثبيت رسالة خير على جهازك.");};window.addEventListener("beforeinstallprompt",beforeInstall);window.addEventListener("appinstalled",onInstalled);return()=>{window.removeEventListener("beforeinstallprompt",beforeInstall);window.removeEventListener("appinstalled",onInstalled);};},[]);
async function install(){if(!installPrompt){setNotice("على أندرويد: افتح قائمة المتصفح ⋮ ثم اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية». قد يختلف الاسم حسب المتصفح.");return;}try{await installPrompt.prompt();const choice=await installPrompt.userChoice;setNotice(choice.outcome==="accepted"?"بدأ تثبيت رسالة خير.":"لم يتم التثبيت. يمكنك المحاولة لاحقًا من قائمة المتصفح.");}catch{setNotice("تعذر فتح نافذة التثبيت. استخدم قائمة المتصفح لإضافة المنصة إلى الشاشة الرئيسية.");}finally{setInstallPrompt(null);}}
function downloadGuide(){const guide=["رسالة خير | دليل الاستخدام","نورٌ يُهدى وأثرٌ يبقى","","الصفحة الرئيسية: https://hany-akl-platform.hany73akl.workers.dev/","المكتبة: /library","القرآن الكريم: /library/quran","الأذكار: /library/adhkar","الحديث: /library/hadith","السيرة: /library/seerah","مركز الميديا: /media","الإذاعة: /radio","استوديو رسالة خير: /studio","البحث: /search","","يمكن تثبيت المنصة من قائمة المتصفح على جهاز أندرويد."].join("\n");const blob=new Blob(["\uFEFF",guide],{type:"text/plain;charset=utf-8"});const url=URL.createObjectURL(blob);const anchor=document.createElement("a");anchor.href=url;anchor.download="dalil-resalet-khair.txt";document.body.appendChild(anchor);anchor.click();anchor.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000);setNotice("تم تجهيز دليل رسالة خير للتنزيل.");}
return <main className="rk-nav-page" dir="rtl"><div className="rk-nav-page-inner">
<header className="rk-nav-page-top"><Link className="rk-nav-page-brand" href="/">✦ رسالة خير</Link><Link href="/">الرئيسية ←</Link></header>
<section className="rk-nav-page-hero"><span className="rk-nav-page-kicker">INSTALL & DOWNLOADS</span><h1>التنزيلات والتثبيت</h1><p>ثبّت رسالة خير على هاتفك للوصول إليها من الشاشة الرئيسية، أو نزّل دليلًا مختصرًا لأقسام المنصة وروابطها.</p></section>
<section className="rk-nav-grid">
<article className="rk-nav-card"><strong>📲 تثبيت رسالة خير</strong><p>أضف المنصة إلى شاشة هاتفك كتطبيق ويب عندما يدعم المتصفح التثبيت. ستُحفظ الصفحات التي تزورها للتصفح اللاحق وفق إمكانات المتصفح.</p><button type="button" className="rk-nav-action" onClick={install}>{installed?"مثبّت على الجهاز ✓":"تثبيت التطبيق"}</button></article>
<article className="rk-nav-card"><strong>📄 دليل أقسام المنصة</strong><p>ملف نصي صغير يحتوي على روابط الأقسام الرئيسية لتحتفظ بها أو تشاركها.</p><button type="button" className="rk-nav-action" onClick={downloadGuide}>تنزيل الدليل TXT</button></article>
<article className="rk-nav-card"><strong>📚 متابعة القراءة</strong><p>ارجع إلى المكتبة والقرآن والأذكار من مكان واحد.</p><Link href="/library">فتح المكتبة ←</Link></article>
</section>
<section className="rk-nav-panel" style={{marginTop:16}}><h2>حالة التثبيت</h2><p className="rk-nav-status" role="status">{notice}</p><p className="rk-nav-muted">إذا لم يظهر خيار التثبيت، افتح قائمة المتصفح واختر «إضافة إلى الشاشة الرئيسية». التثبيت لا يعني أن كل محتوى المنصة متاح دون اتصال؛ بعض الأقسام تحتاج إلى الإنترنت.</p></section>
</div></main>;
}
