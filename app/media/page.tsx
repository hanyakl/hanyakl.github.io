import Link from "next/link";

const destinations = [
  { href: "/media/movies", icon: "🎞️", eyebrow: "FILMS & SERIES", title: "الأفلام والمسلسلات", description: "مكتبة للأعمال الدينية والتاريخية والوثائقية، مع روابط الناشرين ومصادر المشاهدة.", action: "استكشف المكتبة" },
  { href: "/media/mustafa-mahmoud", icon: "🌌", eyebrow: "SCIENCE & FAITH", title: "حلقات د. مصطفى محمود", description: "مكتبة خاصة لبرنامج العلم والإيمان، وحلقات الدكتور مصطفى محمود من القنوات والمصادر الرسمية.", action: "شاهد الحلقات" },
  { href: "/tv", icon: "📺", eyebrow: "ISLAMIC TV", title: "التلفزيون الإسلامي", description: "دليل القنوات الإسلامية ومصادر البث المتاحة، مع اختيار القناة من داخل الصفحة.", action: "شاهد القنوات" },
  { href: "/radio", icon: "📻", eyebrow: "RADIO", title: "إذاعة رسالة خير", description: "الانتقال إلى صفحة الإذاعة والقرآن الصوتي.", action: "افتح الإذاعة" },
];

export default function MediaPage() {
  return (
    <main className="media-hub" dir="rtl">
      <nav className="media-nav">
        <Link href="/" className="media-brand"><span>✦</span><b>رسالة خير</b></Link>
        <Link href="/">الرئيسية ←</Link>
      </nav>
      <header className="media-hero">
        <span className="media-kicker">RESALAT KHAIR · MEDIA CENTER</span>
        <div className="media-emblem">✦</div>
        <h1>مركز <em>الميديا</em></h1>
        <p>مساحة مرئية ومسموعة تجمع الأفلام والمسلسلات الهادفة والقنوات والإذاعة في مكان واحد.</p>
        <span className="media-rule" />
      </header>
      <section className="media-grid" aria-label="أقسام الميديا">
        {destinations.map((item, index) => (
          <Link href={item.href} className="media-card" key={item.href}>
            <span className="media-index">0{index + 1}</span>
            <span className="media-icon">{item.icon}</span>
            <span className="media-card-kicker">{item.eyebrow}</span>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <span className="media-action">{item.action} <b>←</b></span>
          </Link>
        ))}
      </section>
      <footer className="media-footer"><span>رسالة خير</span><span>محتوى هادف · أثر باقٍ</span></footer>
      <style>{`
        .media-hub{min-height:100vh;background:radial-gradient(ellipse at 50% 0%,#302414 0%,#12100c 38%,#090908 78%);color:#f3ead7;padding:22px clamp(16px,5vw,64px) 28px;max-width:1440px;margin:auto}
        .media-nav{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #5a4728;padding:8px 0 18px}.media-nav a{color:#cdb477;text-decoration:none;font-size:13px}.media-brand{display:flex;gap:10px;align-items:center;font-size:18px!important;color:#f1d48c!important}.media-brand span{font-size:25px;color:#d4ad5c}
        .media-hero{text-align:center;padding:clamp(42px,8vw,86px) 12px 40px}.media-kicker,.media-card-kicker{font-size:10px;letter-spacing:.19em;color:#c6a45f}.media-emblem{font-size:28px;color:#d8b96d;margin:20px auto 6px;text-shadow:0 0 25px #bd934b66}.media-hero h1{font-size:clamp(36px,7vw,62px);margin:8px 0 12px;color:#f5e7c5}.media-hero h1 em{font-style:normal;color:#d8b96d}.media-hero p{max-width:620px;margin:0 auto;color:#b9ad98;line-height:2;font-size:14px}.media-rule{display:block;width:86px;height:1px;background:#b99753;margin:24px auto 0}
        .media-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;max-width:1160px;margin:0 auto}.media-card{position:relative;min-height:270px;padding:24px 20px 20px;border:1px solid #5b482a;border-radius:15px;background:linear-gradient(155deg,#211b12,#11100d 72%);color:inherit;text-decoration:none;display:flex;flex-direction:column;align-items:flex-start;overflow:hidden;transition:border-color .2s,transform .2s,background .2s}.media-card:after{content:"";position:absolute;inset:auto -35px -65px auto;width:150px;height:150px;border:1px solid #b9975322;border-radius:50%;box-shadow:0 0 0 18px #b9975308,0 0 0 38px #b9975305}.media-card:hover,.media-card:focus-visible{border-color:#d6b66d;transform:translateY(-3px);background:linear-gradient(155deg,#302515,#15120d 72%);outline:none}.media-index{position:absolute;top:17px;left:18px;color:#8d7546;font-size:11px;letter-spacing:.12em}.media-icon{font-size:34px;margin:10px 0 18px;filter:saturate(.75)}.media-card h2{font-size:20px;color:#f0d89d;margin:9px 0}.media-card p{font-size:12px;line-height:1.9;color:#b8ad9a;margin:0 0 18px}.media-action{margin-top:auto;color:#d9bc78;font-size:12px}.media-action b{font-size:17px;margin-right:5px}.media-footer{max-width:1160px;margin:36px auto 0;padding-top:18px;border-top:1px solid #3e3322;display:flex;justify-content:space-between;color:#8f826a;font-size:11px}
        @media(max-width:900px){.media-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.media-card{min-height:240px}}
        @media(max-width:520px){.media-hub{padding-left:14px;padding-right:14px}.media-grid{gap:9px}.media-card{padding:19px 14px;min-height:250px}.media-card h2{font-size:17px}.media-card p{font-size:11px}.media-icon{font-size:29px}.media-footer{font-size:10px}}
      `}</style>
    </main>
  );
}
