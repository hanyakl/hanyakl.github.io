import Link from "next/link";

const episodes = [
  { id: "31814323", title: "حلقة من برنامج العلم والإيمان – 1", source: "قناة د. مصطفى محمود على Vimeo" },
  { id: "31309444", title: "حلقة من برنامج العلم والإيمان – 2", source: "قناة د. مصطفى محمود على Vimeo" },
  { id: "31269354", title: "حلقة من برنامج العلم والإيمان – 3", source: "قناة د. مصطفى محمود على Vimeo" },
  { id: "31055801", title: "حلقة من برنامج العلم والإيمان – 4", source: "قناة د. مصطفى محمود على Vimeo" },
  { id: "30924351", title: "حلقة من برنامج العلم والإيمان – 5", source: "قناة د. مصطفى محمود على Vimeo" },
];

export default function MostafaMahmoudPage() {
  return (
    <main dir="rtl" className="mm-page">
      <nav><Link href="/media">← مركز الميديا</Link><Link href="/">الرئيسية</Link></nav>
      <header>
        <span className="eyebrow">RESALAT KHAIR · SCIENCE & FAITH</span>
        <div className="symbol">🌌</div>
        <h1>د. مصطفى محمود</h1>
        <h2>العلم والإيمان</h2>
        <p>مساحة خاصة لمشاهدة حلقات البرنامج الذي جمع التأمل في الكون وروائع العلم والتفكر في آيات الله.</p>
      </header>
      <section className="player">
        <div className="player-label">مشغل رسالة خير · اختر حلقة من القائمة</div>
        <div className="frame"><iframe src="https://player.vimeo.com/video/31814323?title=0&byline=0&portrait=0" title="حلقة من برنامج العلم والإيمان للدكتور مصطفى محمود" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen /></div>
        <p className="hint">يُعرض المحتوى من مصدره الأصلي داخل الصفحة متى سمح المصدر بالتضمين.</p>
      </section>
      <section className="episodes">
        <div className="section-head"><div><span>THE EPISODE COLLECTION</span><h2>حلقات العلم والإيمان</h2></div><b>{episodes.length} حلقات</b></div>
        <div className="episode-grid">
          {episodes.map((episode, index) => (
            <a className="episode" href={`https://vimeo.com/${episode.id}`} target="_blank" rel="noreferrer" key={episode.id}>
              <span className="number">0{index + 1}</span><span className="play">▶</span>
              <b>{episode.title}</b><small>{episode.source}</small><em>فتح الحلقة الأصلية ↗</em>
            </a>
          ))}
        </div>
      </section>
      <section className="sources">
        <h2>المصادر والقنوات</h2>
        <a href="https://www.youtube.com/@Science21Faith" target="_blank" rel="noreferrer">القناة الرسمية على YouTube ↗</a>
        <a href="https://vimeo.com/channels/198014" target="_blank" rel="noreferrer">قناة الدكتور مصطفى محمود على Vimeo – تضم أرشيفًا من الحلقات ↗</a>
        <a href="https://www.dailymotion.com/user/MostafaMahmoudOfficial/videos" target="_blank" rel="noreferrer">القناة الرسمية على Dailymotion ↗</a>
      </section>
      <footer><Link href="/media">العودة إلى مركز الميديا</Link><span>رسالة خير · محتوى هادف وأثر باقٍ</span></footer>
      <style>{`
        .mm-page{min-height:100vh;max-width:1200px;margin:auto;padding:22px clamp(14px,4vw,42px);background:radial-gradient(ellipse at 50% 0%,#302414,#090908 70%);color:#f4ead4}
        nav,footer{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap}nav a,footer a{color:#d8b96d;text-decoration:none;font-size:13px}
        header{text-align:center;padding:54px 10px 30px}header .eyebrow,.section-head span{font-size:10px;letter-spacing:.18em;color:#c8a45e}.symbol{font-size:38px;margin:20px 0 8px}header h1{font-size:clamp(32px,6vw,52px);color:#e8ca80;margin:8px}header h2{font-size:22px;color:#f2e4c5;margin:8px}header p{max-width:660px;margin:12px auto;color:#b8ad9a;line-height:2;font-size:14px}
        .player{padding:15px;border:1px solid #6b532c;border-radius:18px;background:linear-gradient(145deg,#211a10,#100f0c)}.player-label{color:#e8ca80;font-size:12px;margin:0 0 12px}.frame{aspect-ratio:16/9;background:#000;border:4px solid #342918;border-radius:12px;overflow:hidden}.frame iframe{width:100%;height:100%;border:0}.hint{text-align:center;color:#a99c83;font-size:11px;margin:12px 0 2px}
        .episodes{margin-top:34px}.section-head{display:flex;align-items:end;justify-content:space-between;gap:12px;margin-bottom:14px}.section-head h2,.sources h2{font-size:22px;color:#e8ca80;margin:7px 0}.section-head>b{font-size:11px;color:#a99c83}.episode-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px}.episode{position:relative;min-height:170px;padding:18px;border:1px solid #493b25;border-radius:14px;background:linear-gradient(145deg,#211a10,#100f0c);color:inherit;text-decoration:none;display:flex;flex-direction:column;align-items:flex-start;gap:10px}.episode:hover{border-color:#d7b96d;background:#241c11}.number{font-size:11px;color:#c8a45e}.play{width:38px;height:38px;display:grid;place-items:center;border:1px solid #d7b96d;border-radius:50%;background:#d7b96d;color:#17130b}.episode b{font-size:13px;color:#f0d99f}.episode small{font-size:10px;color:#a99c83}.episode em{font-size:11px;font-style:normal;color:#d8b96d;margin-top:auto}
        .sources{margin:34px 0;padding:20px;border:1px solid #493b25;border-radius:14px;background:#14110d;display:grid;gap:12px}.sources a{font-size:13px;color:#d8b96d;text-decoration:none}.sources a:hover{text-decoration:underline}footer{border-top:1px solid #3e3322;padding:18px 0;color:#8f826a;font-size:11px}
      `}</style>
    </main>
  );
}
