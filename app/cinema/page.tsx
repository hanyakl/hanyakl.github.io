"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";

type Film = {
  id: string;
  title: string;
  type: "فيلم" | "مسلسل";
  summary: string;
  publisher: string;
  videoId: string;
  duration: string;
};

const films: Film[] = [
  {
    id: "yusuf",
    title: "يوسف الصديق – فيلم قصصي",
    type: "فيلم",
    summary: "قصة نبي الله يوسف عليه السلام، كما تعرضها قناة قبس للرسوم الإسلامية.",
    publisher: "Qabas Anime",
    videoId: "qBZ5mERPVlQ",
    duration: "33 دقيقة",
  },
  {
    id: "bilal",
    title: "بلال بن رباح رضي الله عنه",
    type: "فيلم",
    summary: "قصة الثبات والصبر والإيمان في سيرة الصحابي بلال بن رباح.",
    publisher: "Qabas Anime",
    videoId: "7p3d_-d16LE",
    duration: "نحو 18 دقيقة",
  },
  {
    id: "omar",
    title: "عمر بن الخطاب – الحلقة الأولى",
    type: "مسلسل",
    summary: "الحلقة الأولى من العمل التاريخي المنشور عبر تلفزيون قطر.",
    publisher: "تلفزيون قطر",
    videoId: "cu68afTJVlk",
    duration: "حلقة كاملة",
  },
];

export default function CinemaPlayerPage() {
  const [currentId, setCurrentId] = useState(films[0].id);
  const [filter, setFilter] = useState<"الكل" | "أفلام" | "مسلسلات">("الكل");
  const [showLibrary, setShowLibrary] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const current = films.find((film) => film.id === currentId) ?? films[0];
  const visibleFilms = useMemo(
    () => films.filter((film) => filter === "الكل" || (filter === "أفلام" ? film.type === "فيلم" : film.type === "مسلسل")),
    [filter],
  );

  const startPlayback = () => {
    setStarted(true);
    setIsPlaying(true);
  };

  const sendPlayerCommand = (command: "playVideo" | "pauseVideo") => {
    iframeRef.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func: command, args: [] }), "https://www.youtube-nocookie.com");
    setIsPlaying(command === "playVideo");
  };

  const enterFullscreen = async () => {
    const target = playerRef.current;
    if (!target) return;
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await target.requestFullscreen();
    } catch {
      // Fullscreen may be unavailable in some embedded browsers; the video remains playable.
    }
  };

  return (
    <main className="cinema-app" dir="rtl">
      <div className="cinema-shell">
        <nav className="top-nav">
          <Link href="/" className="brand" aria-label="رسالة خير – الرئيسية">
            <span className="brand-feather">✦</span>
            <span><b>رسالة خير</b><small>RESALAT KHAIR</small></span>
          </Link>
          <div className="nav-links">
            <Link href="/">الرئيسية</Link>
            <Link href="/media">مركز الميديا</Link>
            <Link href="/tv">التلفزيون</Link>
          </div>
          <span className="live-label"><i /> شاشة السينما</span>
        </nav>

        <header className="cinema-heading">
          <span className="overline">RESALAT KHAIR · PRIVATE CINEMA</span>
          <h1>سينما <em>رسالة خير</em></h1>
          <p>مساحة مشاهدة مستقلة للأفلام والمسلسلات الهادفة، بهوية رسالة خير السوداء والذهبية.</p>
        </header>

        <section className="theater">
          <div className="theater-bar">
            <div className="now-playing"><span className="gold-dot" /><span>يعرض الآن</span><b>{current.title}</b></div>
            <div className="cinema-player-actions"><button type="button" className="cinema-play-button" onClick={() => !started ? startPlayback() : sendPlayerCommand(isPlaying ? "pauseVideo" : "playVideo")}>{!started ? "▶ تشغيل" : isPlaying ? "Ⅱ إيقاف" : "▶ متابعة"}</button><button type="button" className="screen-button" onClick={enterFullscreen}>⛶ ملء الشاشة</button></div>
          </div>
          <div className="player-frame" ref={playerRef}>
            {!started ? (
              <button type="button" className="cinema-poster-start" onClick={startPlayback} aria-label={`تشغيل ${current.title}`}>
                <img src={`https://img.youtube.com/vi/${current.videoId}/hqdefault.jpg`} alt="" />
                <span className="cinema-poster-shade" />
                <span className="cinema-poster-logo">✦ رسالة خير</span>
                <span className="cinema-poster-play">▶</span>
                <small>اضغط للمشاهدة داخل سينما رسالة خير</small>
              </button>
            ) : (
              <iframe
                key={current.videoId}
                ref={iframeRef}
                src={`https://www.youtube-nocookie.com/embed/${current.videoId}?autoplay=1&enablejsapi=1&controls=0&fs=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3`}
                title={current.title}
                allow="accelerometer; autoplay; encrypted-media"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen={false}
              />
            )}
            <div className="corner-brand">رسالة خير <span>✦</span></div>
          </div>
          <div className="playing-details">
            <div><span className="content-type">{current.type}</span><h2>{current.title}</h2><p>{current.summary}</p></div>
            <div className="source-info"><small>الناشر</small><b>{current.publisher}</b><small>{current.duration}</small></div>
          </div>
          <div className="player-note">يعمل الفيديو داخل إطار سينما رسالة خير مع أزرار تحكم مخصصة. يبقى مصدر الفيديو مستضافًا لدى الناشر، وقد تظهر علامة YouTube أو قيود تشغيل يفرضها الناشر؛ لا يمكن تحويل رابط YouTube إلى بث MP4 مستقل دون مصدر مباشر يتيحه الناشر.</div>
        </section>

        <section className="library">
          <div className="library-heading">
            <div><span className="overline">YOUR CINEMA</span><h2>مكتبة المشاهدة</h2><p>اختر العمل لعرضه على شاشة السينما.</p></div>
            <button type="button" className="library-toggle" onClick={() => setShowLibrary((value) => !value)}>{showLibrary ? "إخفاء المكتبة −" : "عرض المكتبة +"}</button>
          </div>
          {showLibrary && <>
            <div className="filters">
              {(["الكل", "أفلام", "مسلسلات"] as const).map((name) => <button type="button" key={name} onClick={() => setFilter(name)} className={filter === name ? "selected" : ""}>{name}</button>)}
            </div>
            <div className="film-grid">
              {visibleFilms.map((film, index) => (
                <button type="button" key={film.id} className={currentId === film.id ? "film-card active" : "film-card"} onClick={() => { setCurrentId(film.id); setStarted(false); setIsPlaying(false); }}>
                  <span className="poster" style={{ backgroundImage: `linear-gradient(0deg,rgba(5,5,4,.82),rgba(5,5,4,.08)),url(https://img.youtube.com/vi/${film.videoId}/hqdefault.jpg)` }}>
                    <span className="play-symbol">▶</span><small>{film.type}</small>
                  </span>
                  <span className="film-copy"><b>{film.title}</b><small>{film.publisher} · {film.duration}</small></span>
                  <span className="film-index">0{index + 1}</span>
                </button>
              ))}
            </div>
          </>}
        </section>

        <section className="more-sources">
          <span className="overline">MORE OFFICIAL LIBRARIES</span>
          <h2>مكتبات إضافية من أصحاب المحتوى</h2>
          <div className="source-grid">
            <a href="https://myqabas.com/episodes" target="_blank" rel="noopener noreferrer"><b>قبس</b><span>أفلام وحلقات قصص الأنبياء</span><strong>زيارة المكتبة ↗</strong></a>
            <a href="https://yaqeeninstitute.org/watch" target="_blank" rel="noopener noreferrer"><b>يقين</b><span>سلاسل مرئية ووثائقيات إيمانية</span><strong>زيارة المكتبة ↗</strong></a>
            <a href="https://watch.islamchannel.tv/series/playlist/76" target="_blank" rel="noopener noreferrer"><b>Islam Channel</b><span>دراما وسلاسل تاريخية</span><strong>زيارة المكتبة ↗</strong></a>
          </div>
        </section>

        <footer className="cinema-footer"><span>✦ رسالة خير</span><span>مشاهدة نافعة وأثر طيب</span><Link href="/media/movies">صفحة تفاصيل الأعمال</Link></footer>
      </div>

      <style jsx>{`
        .cinema-app{min-height:100vh;background:radial-gradient(ellipse at 50% -12%,rgba(196,157,83,.16),transparent 42%),#090908;color:#f2ead8;font-family:inherit}
        .cinema-shell{width:min(1160px,93%);margin:auto;padding-bottom:40px}
        .top-nav{height:82px;display:flex;align-items:center;justify-content:space-between;gap:20px;border-bottom:1px solid rgba(207,171,100,.2)}
        .brand{display:flex;align-items:center;gap:10px;color:#e6ca8b;text-decoration:none}.brand-feather{display:grid;place-items:center;width:39px;height:39px;border:1px solid #92713c;border-radius:50%;font-size:22px}.brand b,.brand small{display:block}.brand b{font-size:16px}.brand small{font:9px Arial;letter-spacing:2px;color:#a9956c}
        .nav-links{display:flex;gap:25px}.nav-links a{font-size:12px;color:#c3b9a5;text-decoration:none}.nav-links a:hover{color:#edcf8a}
        .live-label{display:flex;align-items:center;gap:8px;color:#d7bd80;font-size:11px;border:1px solid #5c4828;border-radius:30px;padding:7px 12px}.live-label i,.gold-dot{width:7px;height:7px;border-radius:50%;background:#c9a45d;display:inline-block;box-shadow:0 0 10px #c9a45d}
        .cinema-heading{text-align:center;padding:48px 10px 30px}.overline{font:10px Arial;letter-spacing:2.8px;color:#c8a45e}.cinema-heading h1{font-size:clamp(34px,6vw,55px);margin:10px 0;color:#f0e5cc}.cinema-heading h1 em{font-style:normal;color:#d8b66d}.cinema-heading p{font-size:13px;color:#aaa08e;margin:0}
        .theater{border:1px solid rgba(202,165,94,.45);border-radius:18px;padding:14px;background:linear-gradient(145deg,#1d1911,#11100e);box-shadow:0 24px 75px #0009}
        .theater-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 3px 13px;flex-wrap:wrap}.now-playing{display:flex;align-items:center;gap:9px;flex-wrap:wrap;font-size:11px;color:#b6aa93}.now-playing b{color:#ead29a;font-size:12px}
        .screen-button,.library-toggle{border:1px solid #8d6d39;border-radius:30px;background:#211a10;color:#e6c985;padding:8px 14px;font:inherit;font-size:11px;cursor:pointer}.screen-button:hover,.library-toggle:hover{background:#352817}
        .player-frame{position:relative;width:100%;height:0!important;padding:0 0 56.25%!important;aspect-ratio:auto!important;min-height:0!important;background:#000;border-radius:11px;overflow:hidden;isolation:isolate}.player-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0;z-index:2}.cinema-poster-start{position:absolute;inset:0;width:100%;height:100%;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;padding:0;border:0;background:#080807;color:#f0d99f;cursor:pointer;overflow:hidden}.cinema-poster-start img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.72}.cinema-poster-shade{position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.82),rgba(0,0,0,.15) 65%,rgba(0,0,0,.45))}.cinema-poster-logo,.cinema-poster-play,.cinema-poster-start small{position:relative;z-index:1}.cinema-poster-logo{font-size:clamp(18px,3vw,27px);font-weight:800;text-shadow:0 2px 10px #000}.cinema-poster-play{display:grid;place-items:center;width:64px;height:64px;border:1px solid #f0d99f;border-radius:50%;background:linear-gradient(145deg,#e6c77f,#ad7e36);color:#17130b;font-size:25px;box-shadow:0 6px 28px #0009}.cinema-poster-start small{font-size:11px;color:#fff0c5}.cinema-player-actions{display:flex;align-items:center;gap:8px}.cinema-play-button{border:1px solid #d8b66d;border-radius:30px;background:linear-gradient(135deg,#e6c77f,#b88b3d);color:#17130b;padding:8px 14px;font:inherit;font-size:11px;font-weight:800;cursor:pointer}
        .screen-brand{position:absolute;z-index:1;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle,#292116,#080807 70%);color:#d9b76f}.screen-mark{font-size:40px}.screen-brand b{font-size:25px}.screen-brand small{font-size:10px;color:#a99a7b}
        .corner-brand{position:absolute;z-index:3;bottom:12px;right:15px;color:#f0d28b;text-shadow:0 2px 8px #000;font-size:11px;pointer-events:none}.corner-brand span{color:#fff0c5}
        .playing-details{display:flex;justify-content:space-between;gap:18px;padding:17px 4px 5px}.content-type{font-size:10px;color:#d5b66f;border:1px solid #69522e;padding:4px 9px;border-radius:20px}.playing-details h2{font-size:19px;color:#eed69c;margin:8px 0 3px}.playing-details p{font-size:12px;color:#aaa08e;margin:0;line-height:1.8}.source-info{min-width:120px;display:flex;flex-direction:column;align-items:flex-start;gap:4px;color:#c6b28b;font-size:11px}.source-info small{color:#92856e;font-size:10px}
        .player-note{border-top:1px solid #403522;margin-top:13px;padding:10px 4px 0;color:#877d6b;font-size:10px;line-height:1.8}
        .library{padding:37px 3px 10px}.library-heading{display:flex;align-items:end;justify-content:space-between;gap:15px}.library-heading h2,.more-sources h2{font-size:23px;color:#e6c77f;margin:5px 0}.library-heading p{font-size:12px;color:#9f9583;margin:0}
        .filters{display:flex;gap:8px;margin:18px 0 13px}.filters button{border:1px solid #514126;border-radius:25px;background:#15130f;color:#cdbd99;padding:7px 17px;font:inherit;font-size:11px;cursor:pointer}.filters button.selected{background:#c8a45e;color:#17130c;border-color:#c8a45e;font-weight:700}
        .film-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}.film-card{position:relative;display:flex;align-items:center;gap:12px;text-align:right;padding:10px;border:1px solid #403522;border-radius:12px;background:#14120e;color:inherit;cursor:pointer;min-width:0}.film-card:hover,.film-card.active{border-color:#c8a45e;background:#211a10}
        .poster{position:relative;display:block;flex:0 0 104px;height:75px;border-radius:8px;background-size:cover;background-position:center;overflow:hidden}.play-symbol{position:absolute;inset:0;display:grid;place-items:center;color:#f5d992;font-size:20px;text-shadow:0 2px 8px #000}.poster small{position:absolute;right:7px;bottom:5px;color:#fff0c5;font-size:9px}
        .film-copy{display:grid;gap:6px;min-width:0;flex:1}.film-copy b{font-size:12px;color:#e8d4a7;line-height:1.6}.film-copy small{font-size:9px;color:#9e927b}.film-index{align-self:flex-start;color:#806b45;font:10px Arial}
        .more-sources{padding:34px 3px 10px}.more-sources h2{margin-bottom:15px}.source-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.source-grid a{display:flex;flex-direction:column;gap:8px;padding:16px;border:1px solid #413522;border-radius:12px;background:#14120e;text-decoration:none}.source-grid b{color:#e5c77f;font-size:14px}.source-grid span{font-size:11px;color:#a89d8b;flex:1}.source-grid strong{font-size:10px;color:#c7a45e}
        .cinema-footer{display:flex;justify-content:space-between;gap:15px;flex-wrap:wrap;margin-top:38px;padding-top:18px;border-top:1px solid #332b1e;color:#948873;font-size:10px}.cinema-footer span:first-child{color:#d7b66d}.cinema-footer a{color:#c9a45d;text-decoration:none}
        :global(.cinema-app) button:focus-visible,:global(.cinema-app) a:focus-visible{outline:2px solid #e6c77f;outline-offset:3px}
        @media(max-width:760px){.nav-links{gap:12px}.nav-links a{font-size:10px}.film-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.poster{flex-basis:85px}.playing-details{flex-direction:column}.source-info{flex-direction:row;align-items:center;gap:9px}.cinema-heading{padding:36px 8px 24px}}
        @media(max-width:520px){.cinema-shell{width:94%}.player-frame{width:100%;padding-bottom:56.25%!important;min-height:0!important}.cinema-player-actions{gap:6px}.cinema-play-button,.screen-button{padding:7px 10px;font-size:10px}.top-nav{height:auto;min-height:72px;flex-wrap:wrap;padding:12px 0}.nav-links{order:3;width:100%;justify-content:center;padding-bottom:5px}.live-label{font-size:10px}.theater{padding:8px}.player-frame{min-height:195px}.theater-bar{align-items:flex-start}.now-playing{max-width:68%}.screen-button{white-space:nowrap;padding:7px 10px}.film-grid{grid-template-columns:1fr}.film-card{min-height:88px}.poster{flex-basis:112px;height:68px}.library-heading{align-items:flex-start}.library-heading h2,.more-sources h2{font-size:20px}.source-grid{grid-template-columns:1fr}.cinema-footer{justify-content:center;text-align:center}}
        @media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important;transition:none!important}}
      `}</style>
    </main>
  );
}
