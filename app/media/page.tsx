"use client";
import Link from "next/link";

const items = [
  {title:"راديو رسالة خير",desc:"إذاعات القرآن الكريم والبرامج الصوتية.",href:"/radio",symbol:"♫"},
  {title:"راديو مشكاة",desc:"إذاعات مشكاة الإسلامية المباشرة في مساحة مستقلة.",href:"/radio/mishkat",symbol:"۞"},
  {title:"إذاعة مشكاة",desc:"استمع إلى إذاعة مشكاة مباشرة من مشغل رسالة خير.",href:"/radio?station=mishkat",symbol:"◉"},
  {title:"تلفزيون رسالة خير",desc:"القنوات الإسلامية والوثائقية العربية والعالمية.",href:"/tv",symbol:"▣"},
  {title:"أفلام ومسلسلات هادفة",desc:"أعمال تاريخية وإيمانية ووثائقية مختارة.",href:"/media/movies",symbol:"▶"},
  {title:"استوديو رسالة خير",desc:"إعداد المنشورات والمحتوى.",href:"/studio",symbol:"✦"},
  {title:"رحلتي مع الخير",desc:"مساحتك ومتابعتك الشخصية.",href:"/journey",symbol:"⌁"},
];
export default function MediaPage(){return <main dir="rtl" className="media"><Link href="/" className="back">← الرئيسية</Link><header><span>RESALAT KHAIR · MEDIA</span><h1>ميديا رسالة خير</h1><p>مساحة واحدة للصوت والصورة والمحتوى الهادف.</p></header><section>{items.map(x=><Link href={x.href} className="tile" key={x.href}><i>{x.symbol}</i><div><b>{x.title}</b><small>{x.desc}</small></div><strong>←</strong></Link>)}</section><footer>رسالة خير · كلمة طيبة، وأثر باقٍ</footer><style jsx>{`
.media{max-width:1050px;margin:auto;padding:24px;color:#f4ead4;min-height:100vh;background:#0b0b0a}.back{color:#d7b96d;text-decoration:none}.media header{padding:55px 8px 35px}.media header span{color:#c8a45e;letter-spacing:.18em;font-size:11px}.media h1{font-size:clamp(30px,6vw,48px);color:#e7c77b;margin:12px 0}.media header p,.media small{color:#b8ad9a}.media section{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px}.tile{display:flex;align-items:center;gap:15px;padding:20px;border:1px solid #5c4929;border-radius:18px;background:linear-gradient(140deg,#211b11,#111);color:inherit;text-decoration:none;min-height:110px}.tile i{font-style:normal;display:grid;place-items:center;width:54px;height:54px;border:1px solid #b99751;border-radius:16px;color:#e7c77b;font-size:26px}.tile[href*="station=mishkat"] i{border-radius:50%;background:radial-gradient(circle,#5a4523,#17120b 72%);box-shadow:0 0 20px #d7b96d22}.tile[href*="station=mishkat"] b{color:#f3d58e}.tile div{display:grid;gap:8px;flex:1}.tile b{color:#f0d99f}.tile small{line-height:1.7}.tile strong{color:#d7b96d}.media footer{margin-top:50px;color:#817967;font-size:12px;text-align:center}
`}</style></main>}
