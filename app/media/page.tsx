"use client";
import Link from "next/link";

const items = [
  {title:"راديو رسالة خير",desc:"إذاعات القرآن الكريم والتلاوات والبرامج الصوتية.",href:"/radio",symbol:"♫",tag:"صوت"},
  {title:"تلفزيون رسالة خير",desc:"قنوات إسلامية سنية ومحتوى مرئي داخل المنصة.",href:"/tv",symbol:"▣",tag:"بث مباشر"},
  {title:"أفلام ومسلسلات هادفة",desc:"مكتبة الأعمال الدينية والتاريخية.",href:"/media/movies",symbol:"▶",tag:"مشاهدة"},\n  {title:"مشغّل سينما رسالة خير",desc:"مشغّل مستقل بأزرار تقديم وتأخير ذهبية وملء الشاشة.",href:"/media/player",symbol:"⏵",tag:"مشغّل مستقل"},
  {title:"استوديو رسالة خير",desc:"إعداد المنشورات والمقالات والمحتوى للنشر.",href:"/studio",symbol:"✦",tag:"إنشاء محتوى"},
];

export default function MediaPage(){
 return <main dir="rtl" className="media">
  <Link href="/" className="back">← الرئيسية</Link>
  <header>
   <span className="eyebrow">RESALAT KHAIR · MEDIA CENTER</span>
   <h1>مركز الميديا</h1>
   <p>الصوت والبث والمشاهدة وصناعة المحتوى، في مكان واحد.</p>
  </header>
  <section className="media-grid" aria-label="أقسام الميديا">
   {items.map((x,i)=><Link href={x.href} className="tile" key={x.href}>
    <span className="tile-number">0{i+1}</span>
    <span className="tile-icon" aria-hidden="true">{x.symbol}</span>
    <span className="tile-copy"><small className="tile-tag">{x.tag}</small><b>{x.title}</b><span>{x.desc}</span></span>
    <strong className="tile-arrow" aria-hidden="true">←</strong>
   </Link>)}
  </section>
  <footer>رسالة خير · كلمة طيبة، وأثر باقٍ</footer>
  <style jsx>{`
   .media{max-width:1050px;margin:auto;padding:24px;color:#f4ead4;min-height:100vh;background:#0b0b0a}
   .back{display:inline-block;color:#d7b96d;text-decoration:none;padding:8px 0}
   header{padding:48px 8px 30px}
   .eyebrow{color:#c8a45e;letter-spacing:.16em;font-size:11px}
   h1{font-size:clamp(32px,6vw,48px);color:#e7c77b;margin:13px 0}
   header p{color:#b8ad9a;line-height:1.9;margin:0}
   .media-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
   .tile{position:relative;display:flex;align-items:center;gap:16px;min-height:138px;padding:22px 20px;border:1px solid #5c4929;border-radius:18px;background:linear-gradient(140deg,#211b11,#111);color:inherit;text-decoration:none;transition:border-color .18s ease,transform .18s ease}
   .tile:hover,.tile:focus-visible{border-color:#d7b96d;transform:translateY(-2px);outline:none}
   .tile-number{position:absolute;top:12px;left:14px;color:#806b45;font-size:10px;letter-spacing:.12em}
   .tile-icon{display:grid;place-items:center;width:58px;height:58px;flex:0 0 58px;border:1px solid #b99751;border-radius:17px;color:#e7c77b;font-size:29px;line-height:1;background:linear-gradient(145deg,#3a2b12,#14110c)}
   .tile-copy{display:grid;gap:7px;flex:1}
   .tile-tag{color:#c8a45e;font-size:10px}
   .tile-copy b{color:#f0d99f;font-size:17px}
   .tile-copy>span{color:#b8ad9a;font-size:12px;line-height:1.7}
   .tile-arrow{color:#d7b96d;font-size:20px}
   footer{margin-top:44px;color:#817967;font-size:12px;text-align:center}
   @media(max-width:640px){.media{padding:18px}.media-grid{grid-template-columns:1fr;gap:11px}header{padding:36px 4px 24px}.tile{min-height:112px;padding:18px 15px}.tile-icon{width:52px;height:52px;flex-basis:52px}}
   @media(prefers-reduced-motion:reduce){.tile{transition:none}.tile:hover{transform:none}}
  `}</style>
 </main>
}
