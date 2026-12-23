"use client";

import { useEffect, useRef, useState } from "react";

type Station = {
  id: string;
  number: string;
  name: string;
  detail: string;
  url: string;
  region: string;
};

const stations: Station[] = [
  {
    id: "huthaifi",
    number: "01",
    name: "علي الحذيفي",
    detail: "تلاوات خاشعة · رواية قالون",
    url: "https://qurango.net/radio/ali_alhuthaifi_qalon",
    region: "تلاوات"
  },
  {
    id: "tarteel",
    number: "02",
    name: "ترتيل القرآن",
    detail: "إذاعة قرآنية متواصلة",
    url: "https://usa3.fastcast4u.com/proxy/trtelalquran/stream",
    region: "إذاعة"
  },
  {
    id: "maher",
    number: "03",
    name: "ماهر المعيقلي",
    detail: "تلاوات مختارة على مدار الساعة",
    url: "https://backup.qurango.net/radio/maher",
    region: "تلاوات"
  },
  {
    id: "afasy",
    number: "04",
    name: "مشاري العفاسي",
    detail: "المصحف المرتل · صوت عذب",
    url: "https://qurango.net/radio/mishary_alafasi",
    region: "تلاوات"
  },
  {
    id: "mustafa",
    number: "05",
    name: "مصطفى إسماعيل",
    detail: "مدرسة التلاوة المصرية",
    url: "https://qurango.net/radio/mustafa_ismail",
    region: "تلاوات"
  },
  {
    id: "abdulbasit",
    number: "06",
    name: "عبد الباسط عبد الصمد",
    detail: "تلاوات مجوّدة خالدة",
    url: "https://backup.qurango.net/radio/abdulbasit_abdulsamad_mojawwad",
    region: "تلاوات"
  }
];

export default function ReliableRadioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [stationId, setStationId] = useState("huthaifi");
  const [status, setStatus] = useState("اختر إذاعة واضغط تشغيل للاستماع.");
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const station = stations.find((item) => item.id === stationId) ?? stations[0];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.src = station.url;
    audio.load();
    setIsPlaying(false);
    setHasError(false);
    setStatus(`تم اختيار إذاعة ${station.name}. اضغط تشغيل.`);
  }, [station]);

  const retryPlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setHasError(false);
    setStatus("جارٍ إعادة الاتصال بالبث…");
    audio.load();
    try {
      await audio.play();
    } catch {
      setHasError(true);
      setStatus("تعذر بدء البث. تحقق من اتصال الإنترنت ثم أعد المحاولة.");
    }
  };

  return (
    <section className={`rk-radio-live-player${isPlaying ? " is-playing" : ""}`} id="radio-live-player" aria-label="إذاعات القرآن الكريم">
      <div className="rk-player-topline">
        <span className="rk-radio-live-label"><i /> بث صوتي مباشر</span>
        <span className="rk-player-quality">صوت فقط · استهلاك أقل للبيانات</span>
      </div>

      <div className="rk-player-heading">
        <div>
          <span className="rk-player-kicker">اختر صوتًا يرافق لحظتك</span>
          <h3>إذاعات قرآنية مختارة</h3>
        </div>
        <div className="rk-player-emblem" aria-hidden="true">
          <span className="rk-wave-mark"><i /><i /><i /><i /><i /><i /><i /></span>
        </div>
      </div>

      <div className="rk-radio-station-choices" role="group" aria-label="اختيار الإذاعة">
        {stations.map((item) => (
          <button
            key={item.id}
            type="button"
            className={stationId === item.id ? "selected" : ""}
            aria-pressed={stationId === item.id}
            onClick={() => setStationId(item.id)}
          >
            <span className="rk-station-number">{item.number}</span>
            <span className="rk-station-copy"><b>{item.name}</b><small>{item.detail}</small></span>
            <span className="rk-station-select" aria-hidden="true">{stationId === item.id ? "✓" : "＋"}</span>
          </button>
        ))}
      </div>

      <div className="rk-radio-now-playing">
        <div className="rk-now-playing-art" aria-hidden="true">
          <span className="rk-wave-mark"><i /><i /><i /><i /><i /><i /><i /></span>
        </div>
        <div className="rk-now-playing-copy">
          <small>{isPlaying ? "يُبث الآن" : "المحطة المختارة"}</small>
          <b>{station.name}</b>
          <span>{station.detail}</span>
        </div>
        <span className="rk-now-playing-tag">{isPlaying ? "مباشر" : "جاهز"}</span>
      </div>

      <audio
        ref={audioRef}
        controls
        preload="none"
        playsInline
        onPlaying={() => { setIsPlaying(true); setHasError(false); setStatus("يعمل البث الآن. استمتع بالاستماع."); }}
        onPause={() => setIsPlaying(false)}
        onWaiting={() => setStatus("جارٍ الاتصال بالمحطة وتحميل الصوت…")}
        onCanPlay={() => { if (!isPlaying) setStatus("البث جاهز. اضغط زر التشغيل."); }}
        onError={() => {
          setIsPlaying(false);
          setHasError(true);
          setStatus("تعذر تشغيل هذه المحطة من الشبكة الحالية. جرّب محطة أخرى.");
        }}
        aria-label={`مشغل إذاعة ${station.name}`}
      />

      <div className="rk-player-feedback" aria-live="polite">
        <p className={hasError ? "has-error" : ""}>{status}</p>
        {hasError && <button type="button" onClick={retryPlayback}>إعادة المحاولة</button>}
      </div>

      <div className="rk-radio-player-links">
        <a href="https://radioplus.sba.sa/ar/live/4" target="_blank" rel="noreferrer">البث الرسمي السعودي ↗</a>
        <a href="https://quran.tv/radio/" target="_blank" rel="noreferrer">مزيد من الإذاعات ↗</a>
      </div>
      <p className="rk-player-source-note">قد يختلف توفر البث حسب البلد وشبكة الاتصال؛ المحطات تُشغّل من مصادرها الصوتية الأصلية.</p>
    </section>
  );
}
