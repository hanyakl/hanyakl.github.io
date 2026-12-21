"use client";

import { useEffect, useRef, useState } from "react";

declare global {
  interface Window { Hls?: any }
}

const stations = [
  {
    id: "saudi",
    name: "إذاعة القرآن الكريم السعودية",
    detail: "البث الرسمي — هيئة الإذاعة والتلفزيون السعودية",
    url: "https://live.kwikmotion.com/sbrksaquranradiolive/srpksaquranradio/playlist.m3u8",
    type: "hls" as const
  },
  {
    id: "huthaifi",
    name: "إذاعة تلاوات علي الحذيفي",
    detail: "بث قرآني مباشر — رواية قالون",
    url: "https://qurango.net/radio/ali_alhuthaifi_qalon",
    type: "audio" as const
  },
  {
    id: "tarteel",
    name: "إذاعة ترتيل القرآن الكريم",
    detail: "إذاعة قرآنية مستمرة",
    url: "https://usa3.fastcast4u.com/proxy/trtelalquran/stream",
    type: "audio" as const
  },
  {
    id: "cairo",
    name: "إذاعة القرآن الكريم من القاهرة",
    detail: "البث القرآني المصري — 98.2 FM",
    url: "https://stream.radiojar.com/8s5u5tpdtwzuv",
    type: "audio" as const
  },
  {
    id: "afasy",
    name: "إذاعة مشاري العفاسي",
    detail: "تلاوات قرآنية متواصلة",
    url: "https://qurango.net/radio/mishary_alafasi",
    type: "audio" as const
  },
  {
    id: "mustafa",
    name: "إذاعة الشيخ مصطفى إسماعيل",
    detail: "تلاوات خاشعة لكبار القراء",
    url: "https://qurango.net/radio/mustafa_ismail",
    type: "audio" as const
  }
];

function loadHls(): Promise<any> {
  if (typeof window === "undefined") return Promise.reject(new Error("المتصفح غير متاح"));
  if (window.Hls) return Promise.resolve(window.Hls);
  return new Promise((resolve, reject) => {
    let script = document.querySelector<HTMLScriptElement>('script[data-rk-hls="true"]');
    const fail = () => reject(new Error("تعذر تحميل مشغل البث المباشر"));
    const ready = () => window.Hls ? resolve(window.Hls) : fail();
    if (script) {
      script.addEventListener("load", ready, { once: true });
      script.addEventListener("error", fail, { once: true });
      if (window.Hls) ready();
      return;
    }
    script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/hls.js@1.5.17/dist/hls.min.js";
    script.async = true;
    script.dataset.rkHls = "true";
    script.onload = ready;
    script.onerror = fail;
    document.head.appendChild(script);
  });
}

export default function ReliableRadioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const hlsRef = useRef<any>(null);
  const [stationId, setStationId] = useState("saudi");
  const [status, setStatus] = useState("اختر محطة ثم اضغط تشغيل من المشغل.");
  const [error, setError] = useState("");
  const station = stations.find((item) => item.id === stationId) ?? stations[0];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    let cancelled = false;
    setError("");
    setStatus("جارٍ تجهيز البث…");
    hlsRef.current?.destroy();
    hlsRef.current = null;
    audio.pause();
    audio.removeAttribute("src");
    audio.load();

    const attachHls = async () => {
      try {
        const Hls = await loadHls();
        if (cancelled || !audioRef.current) return;
        if (!Hls.isSupported()) throw new Error("هذا المتصفح لا يدعم صيغة البث المباشر");
        const hls = new Hls({ enableWorker: true, lowLatencyMode: true, backBufferLength: 30 });
        hlsRef.current = hls;
        hls.on(Hls.Events.MEDIA_ATTACHED, () => {
          if (!cancelled) setStatus("البث جاهز — اضغط تشغيل.");
        });
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          if (!cancelled) setStatus("تم الاتصال بالمحطة. اضغط تشغيل للاستماع.");
        });
        hls.on(Hls.Events.ERROR, (_event: unknown, data: { fatal?: boolean }) => {
          if (data.fatal && !cancelled) {
            setError("تعذر استقبال هذه المحطة حاليًا. اختر محطة أخرى أو افتح المصدر الرسمي.");
            setStatus("توقف الاتصال بالبث.");
          }
        });
        hls.loadSource(station.url);
        hls.attachMedia(audioRef.current);
      } catch (cause) {
        if (!cancelled) {
          setError(cause instanceof Error ? cause.message : "تعذر تجهيز البث.");
          setStatus("لم يتم الاتصال بالمحطة.");
        }
      }
    };

    if (station.type === "audio") {
      audio.src = station.url;
      audio.load();
      setStatus("المحطة جاهزة — اضغط تشغيل.");
    } else if (audio.canPlayType("application/vnd.apple.mpegurl")) {
      audio.src = station.url;
      audio.load();
      setStatus("تم تجهيز البث المباشر.");
    } else {
      void attachHls();
    }

    return () => {
      cancelled = true;
      hlsRef.current?.destroy();
      hlsRef.current = null;
    };
  }, [station]);

  return (
    <section className="rk-radio-live-player" aria-label="مشغل إذاعات رسالة خير">
      <div className="rk-radio-player-heading">
        <span className="rk-radio-live-label"><i /> بث قرآني مباشر</span>
        <strong>اختر المحطة واستمع من هنا</strong>
      </div>
      <div className="rk-radio-station-choices">
        {stations.map((item) => (
          <button
            key={item.id}
            type="button"
            className={stationId === item.id ? "selected" : ""}
            aria-pressed={stationId === item.id}
            onClick={() => setStationId(item.id)}
          >
            <span>{item.name}</span>
            <small>{item.detail}</small>
          </button>
        ))}
      </div>
      <div className="rk-radio-now-playing">
        <div><small>المحطة الحالية</small><b>{station.name}</b><span>{station.detail}</span></div>
        <span className="rk-radio-note-icon" aria-hidden="true">♫</span>
      </div>
      <audio
        ref={audioRef}
        controls
        preload="none"
        playsInline
        onPlaying={() => { setError(""); setStatus("يعمل البث الآن."); }}
        onWaiting={() => setStatus("جارٍ تحميل الصوت…")}
        onCanPlay={() => setStatus("الصوت جاهز للتشغيل.")}
        onError={() => {
          setError("تعذر تشغيل هذه المحطة من الشبكة الحالية. جرّب محطة أخرى.");
          setStatus("لم يبدأ التشغيل.");
        }}
        aria-label="مشغل إذاعة القرآن الكريم"
      />
      <p className="rk-radio-status" role="status" aria-live="polite">{status}</p>
      {error ? <p className="rk-radio-error" role="alert">{error}</p> : null}
      <div className="rk-radio-player-links">
        <a href="https://radioplus.sba.sa/ar/live/4" target="_blank" rel="noreferrer">المشغل الرسمي السعودي ↗</a>
        <a href="https://quran.tv/radio/" target="_blank" rel="noreferrer">إذاعة القرآن وقناة السنة ↗</a>
      </div>
    </section>
  );
}
