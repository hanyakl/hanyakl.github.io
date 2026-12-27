"use client";

import Link from "next/link";
import { ChangeEvent, useRef, useState } from "react";

export default function CinemaPlayerPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [source, setSource] = useState("");
  const [urlDraft, setUrlDraft] = useState("");
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [current, setCurrent] = useState(0);
  const [volume, setVolume] = useState(1);
  const [speed, setSpeed] = useState(1);
  const [message, setMessage] = useState("اختر ملف فيديو من جهازك أو أضف رابط MP4 مباشرًا من مصدر يملك حق نشره.");

  const format = (value: number) => {
    if (!Number.isFinite(value)) return "00:00";
    const mins = Math.floor(value / 60);
    const secs = Math.floor(value % 60);
    const hrs = Math.floor(mins / 60);
    return hrs ? `${hrs}:${String(mins % 60).padStart(2, "0")}:${String(secs).padStart(2, "0")}` : `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const playPause = async () => {
    const video = videoRef.current;
    if (!video || !source) return;
    if (video.paused) {
      try { await video.play(); setPlaying(true); }
      catch { setMessage("تعذّر تشغيل هذا المصدر. تأكد أنه رابط فيديو مباشر MP4 أو WebM ومتاح للتضمين."); }
    } else { video.pause(); setPlaying(false); }
  };

  const seek = (seconds: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = Math.max(0, Math.min(video.duration || duration || 0, video.currentTime + seconds));
    setCurrent(video.currentTime);
  };

  const loadUrl = () => {
    const value = urlDraft.trim();
    if (!/^https?:\/\//i.test(value) || !/\.(mp4|webm|ogg)(\?.*)?$/i.test(value)) {
      setMessage("أدخل رابط ملف فيديو مباشرًا ينتهي بـ MP4 أو WebM أو OGG. روابط صفحات المواقع لا تعمل كمصدر فيديو.");
      return;
    }
    setSource(value);
    setPlaying(false);
    setCurrent(0);
    setMessage("تم تجهيز المصدر. اضغط تشغيل لبدء المشاهدة.");
  };

  const loadFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("video/")) { setMessage("الملف المختار ليس ملف فيديو."); return; }
    const objectUrl = URL.createObjectURL(file);
    setSource(objectUrl);
    setUrlDraft("");
    setPlaying(false);
    setCurrent(0);
    setMessage(`تم تحميل ${file.name} محليًا داخل المشغّل.`);
  };

  const fullscreen = async () => {
    const frame = document.getElementById("cinema-screen");
    if (!frame) return;
    if (document.fullscreenElement) await document.exitFullscreen();
    else await frame.requestFullscreen();
  };

  return (
    <main className="player-page" dir="rtl">
      <div className="player-shell">
        <nav className="top"><Link href="/media/movies">← العودة إلى سينما رسالة خير</Link><span>RESALAT KHAIR · PRIVATE PLAYER</span></nav>
        <header className="brand">
          <div className="feather">✦</div>
          <p>RESALAT KHAIR CINEMA</p>
          <h1>مشغّل رسالة خير</h1>
          <span>شاشة مشاهدة مستقلة بهوية المنصة</span>
        </header>

        <section className="player-card">
          <div className="screen-head"><div><small>المشغّل الرسمي</small><b>شاشة السينما</b></div><span className="live-dot">● جاهز للمشاهدة</span></div>
          <div className="screen" id="cinema-screen">
            {source ? <video ref={videoRef} src={source} playsInline preload="metadata"
              onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
              onLoadedMetadata={(e) => { setDuration(e.currentTarget.duration); setMessage("الفيديو جاهز. استمتع بالمشاهدة."); }}
              onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
              onError={() => setMessage("تعذّر تحميل الفيديو. قد يكون الرابط غير مباشر أو يمنع الناشر تشغيله داخل مواقع أخرى.")}
            /> : <div className="empty-screen"><div className="play-mark">▶</div><b>رسالة خير</b><span>اختر فيلمًا أو حلقة لبدء المشاهدة</span></div>}
            <div className="screen-mark">رسالة خير <i>✦</i></div>
          </div>
          <div className="controls">
            <div className="timeline"><span>{format(current)}</span><input aria-label="موضع الفيديو" type="range" min="0" max={duration || 0} step="0.1" value={Math.min(current, duration || 0)} onChange={(e) => { if (videoRef.current) videoRef.current.currentTime = Number(e.target.value); setCurrent(Number(e.target.value)); }} /><span>{format(duration)}</span></div>
            <div className="control-row">
              <button className="round" title="تقديم 10 ثوانٍ" onClick={() => seek(10)}>＋10</button>
              <button className="main-play" onClick={playPause} disabled={!source}>{playing ? "Ⅱ" : "▶"}</button>
              <button className="round" title="تأخير 10 ثوانٍ" onClick={() => seek(-10)}>−10</button>
              <div className="control-spacer" />
              <label className="volume">الصوت <input aria-label="مستوى الصوت" type="range" min="0" max="1" step="0.05" value={volume} onChange={(e) => { const v = Number(e.target.value); setVolume(v); if (videoRef.current) videoRef.current.volume = v; }} /></label>
              <select aria-label="سرعة التشغيل" value={speed} onChange={(e) => { const v = Number(e.target.value); setSpeed(v); if (videoRef.current) videoRef.current.playbackRate = v; }}><option value="0.75">0.75×</option><option value="1">1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option><option value="2">2×</option></select>
              <button className="fullscreen" onClick={fullscreen} title="ملء الشاشة">⛶</button>
            </div>
          </div>
          <p className="message" role="status">{message}</p>
        </section>

        <section className="source-panel">
          <h2>إضافة فيلم أو حلقة</h2>
          <p>يقبل المشغّل ملفات الفيديو المباشرة التي يسمح ناشرها بإعادة تشغيلها، أو ملفًا محفوظًا على جهازك. لا يستخدم يوتيوب.</p>
          <div className="url-row"><input value={urlDraft} onChange={(e) => setUrlDraft(e.target.value)} placeholder="ضع رابط MP4 مباشرًا..." inputMode="url" /><button onClick={loadUrl}>تشغيل الرابط</button></div>
          <div className="or"><span>أو</span></div>
          <input ref={fileRef} type="file" accept="video/*" onChange={loadFile} hidden />
          <button className="file-button" onClick={() => fileRef.current?.click()}>＋ اختيار فيديو من الجهاز</button>
          <small className="note">ملاحظة: رابط صفحة فيلم على موقع ما ليس رابط ملف فيديو. لا نضع أعمالًا محمية أو روابط بث غير مصرح بها في مكتبة المنصة.</small>
        </section>
        <footer>رسالة خير · نورٌ يُهدى وأثرٌ يبقى</footer>
      </div>

      <style jsx>{`
        .player-page{min-height:100vh;background:radial-gradient(ellipse at 50% 0%,#392b1455,transparent 38%),#090908;color:#f4ead4;font-family:Arial,"Cairo",sans-serif;padding:20px 16px 45px}
        .player-shell{width:min(100%,1050px);margin:auto}.top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;border-bottom:1px solid #44351e;padding:8px 0 17px;font-size:12px;color:#c5a45f}.top a{color:#e2c47c;text-decoration:none}
        .brand{text-align:center;padding:36px 10px 28px}.feather{font-size:34px;color:#d7b96d;text-shadow:0 0 24px #d7b96d66}.brand p{font:10px Arial;letter-spacing:4px;color:#b99a5b;margin:8px 0}.brand h1{font-size:clamp(29px,5vw,44px);color:#ead39b;margin:6px 0}.brand span{color:#a99d88;font-size:13px}
        .player-card{border:1px solid #7d6235;border-radius:20px;padding:15px;background:linear-gradient(145deg,#211a0f,#100f0d);box-shadow:0 20px 65px #0009}
        .screen-head{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:2px 3px 13px}.screen-head div{display:grid;gap:3px}.screen-head small{font-size:10px;color:#c6a35d}.screen-head b{font-size:17px;color:#f0dba8}.live-dot{font-size:10px;color:#d9bd7b}
        .screen{position:relative;aspect-ratio:16/9;background:#020202;border-radius:13px;overflow:hidden;border:1px solid #4d3c22}.screen video{width:100%;height:100%;display:block;object-fit:contain;background:#000}.empty-screen{height:100%;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;background:radial-gradient(ellipse at center,#332714,#080807 70%);color:#d9bd7b}.play-mark{width:72px;height:72px;border:1px solid #c9a45d;border-radius:50%;display:grid;place-items:center;font-size:24px;padding-right:4px;box-shadow:0 0 35px #c9a45d22}.empty-screen b{font-size:25px;letter-spacing:2px}.empty-screen span{font-size:12px;color:#a99d88}
        .screen-mark{position:absolute;bottom:12px;right:15px;font-size:11px;color:#e1c37e;text-shadow:0 2px 7px #000;pointer-events:none}.screen-mark i{font-style:normal;color:#f5dfa6}
        .controls{padding:12px 3px 3px}.timeline{display:flex;align-items:center;gap:10px;color:#bca875;font:11px Arial}.timeline input,.volume input{accent-color:#d6b568;flex:1;min-width:0}.control-row{display:flex;align-items:center;gap:10px;margin-top:10px}.control-row button{cursor:pointer}.round,.fullscreen{background:#211a0f;border:1px solid #8b6c37;color:#edcf87;border-radius:50%;width:42px;height:42px;font-weight:700}.main-play{background:linear-gradient(145deg,#f0d89c,#b88b3d);border:0;color:#171108;border-radius:50%;width:49px;height:49px;font-size:19px;box-shadow:0 0 20px #d7b96d33}.main-play:disabled{opacity:.4;cursor:not-allowed}.control-spacer{flex:1}.volume{display:flex;align-items:center;gap:6px;color:#cbb77e;font-size:10px}.volume input{width:70px}.control-row select{background:#1b160e;border:1px solid #66502d;color:#e6d09b;border-radius:8px;padding:8px;font-size:11px}.fullscreen{font-size:23px}
        .message{margin:10px 3px 0;color:#a99d88;font-size:11px;line-height:1.7}.source-panel{margin-top:22px;padding:20px;border:1px solid #514126;border-radius:16px;background:#14120e}.source-panel h2{margin:0;color:#e6c77f;font-size:19px}.source-panel p{font-size:12px;color:#b7ad9b;line-height:1.9}.url-row{display:flex;gap:8px}.url-row input{flex:1;min-width:0;background:#090908;border:1px solid #594729;border-radius:9px;color:#f4ead4;padding:12px;font-size:13px}.url-row button,.file-button{background:linear-gradient(120deg,#d8b86d,#a77d35);color:#171109;border:0;border-radius:9px;padding:10px 17px;font-weight:800;cursor:pointer;font-size:12px}.or{text-align:center;color:#8f836c;font-size:11px;margin:13px}.file-button{width:100%;background:#241d11;color:#e5c87f;border:1px solid #826536}.note{display:block;color:#958b79;font-size:10px;line-height:1.8;margin-top:13px}footer{text-align:center;color:#82765f;font-size:11px;margin-top:27px}
        @media(max-width:560px){.player-page{padding:14px 10px 30px}.player-card{padding:9px}.control-row{gap:6px}.round,.fullscreen{width:36px;height:36px}.main-play{width:43px;height:43px}.volume{font-size:0}.volume input{width:55px}.url-row{flex-direction:column}.url-row button{min-height:42px}.screen-head b{font-size:14px}}
      `}</style>
    </main>
  );
}
