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

type NativeRadioState = {
  type?: string;
  playing?: boolean;
  buffering?: boolean;
  title?: string;
  error?: string | null;
};

declare global {
  interface Window {
    AndroidRadio?: {
      postMessage: (message: string) => void;
      onmessage: ((event: MessageEvent) => void) | null;
    };
  }
}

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
  const initializedNativeStation = useRef(false);
  const [stationId, setStationId] = useState("huthaifi");
  const [nativeAvailable, setNativeAvailable] = useState(false);
  const [nativeTitle, setNativeTitle] = useState("");
  const [status, setStatus] = useState("اختر إذاعة واضغط تشغيل للاستماع.");
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const station = stations.find((item) => item.id === stationId) ?? stations[0];
  const displayedStation = nativeAvailable && nativeTitle
    ? stations.find((item) => item.name === nativeTitle) ?? station
    : station;

  // تحسين الاستماع في الخلفية على متصفحات Android التي تدعم Media Session.
  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    const mediaSession = navigator.mediaSession;
    if (typeof MediaMetadata !== "undefined") {
      mediaSession.metadata = new MediaMetadata({
        title: station.name,
        artist: "إذاعة رسالة خير",
        album: station.detail
      });
    }
    const audio = audioRef.current;
    try {
      mediaSession.setActionHandler("play", () => {
        if (audio?.paused) void audio.play().catch(() => {});
      });
      mediaSession.setActionHandler("pause", () => audio?.pause());
      mediaSession.setActionHandler("stop", () => audio?.pause());
    } catch {}
    return () => {
      try {
        mediaSession.setActionHandler("play", null);
        mediaSession.setActionHandler("pause", null);
        mediaSession.setActionHandler("stop", null);
      } catch {}
    };
  }, [station.name, station.detail]);

  const sendNative = (payload: Record<string, string>) => {
    try {
      window.AndroidRadio?.postMessage(JSON.stringify(payload));
    } catch {
      setHasError(true);
      setStatus("تعذر الاتصال بمشغل التطبيق. أغلق التطبيق وافتحه ثم حاول مجددًا.");
    }
  };

  useEffect(() => {
    const bridge = window.AndroidRadio;
    if (!bridge) return;
    setNativeAvailable(true);

    const receiveNativeState = (event: MessageEvent) => {
      try {
        const result = JSON.parse(String(event.data)) as NativeRadioState;
        if (result.type !== "state") return;
        const title = result.title ?? "";
        setNativeTitle(title);
        setIsPlaying(Boolean(result.playing));
        setHasError(Boolean(result.error));
        if (!initializedNativeStation.current) {
          const matchedStation = stations.find((item) => item.name === title);
          if (matchedStation) setStationId(matchedStation.id);
          initializedNativeStation.current = true;
        }
        if (result.error) setStatus(result.error);
        else if (result.buffering) setStatus("جارٍ الاتصال بالمحطة… يمكنك متابعة التصفح.");
        else if (result.playing) setStatus("يعمل البث الآن وسيستمر في الخلفية داخل التطبيق.");
        else if (title) setStatus("المحطة جاهزة. اضغط تشغيل للاستماع.");
        else setStatus("اختر إذاعة واضغط تشغيل للاستماع.");
      } catch {
        setHasError(true);
        setStatus("تعذر قراءة حالة مشغل التطبيق.");
      }
    };

    bridge.onmessage = receiveNativeState;
    const requestState = () => bridge.postMessage(JSON.stringify({ action: "state" }));
    requestState();
    const timer = window.setInterval(requestState, 1200);
    return () => {
      window.clearInterval(timer);
      if (bridge.onmessage === receiveNativeState) bridge.onmessage = null;
    };
  }, []);

  useEffect(() => {
    if (nativeAvailable) return;
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.src = station.url;
    audio.load();
    setIsPlaying(false);
    setHasError(false);
    setStatus(`تم اختيار إذاعة ${station.name}. اضغط تشغيل.`);
  }, [station, nativeAvailable]);

  const retryPlayback = async () => {
    setHasError(false);
    if (nativeAvailable) {
      setStatus("جارٍ الاتصال بالبث…");
      sendNative({ action: "play", url: station.url, title: station.name });
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;
    setStatus("جارٍ إعادة الاتصال بالبث…");
    audio.load();
    try {
      await audio.play();
    } catch {
      setHasError(true);
      setStatus("تعذر بدء البث. تحقق من اتصال الإنترنت ثم أعد المحاولة.");
    }
  };

  const togglePlayback = async () => {
    if (nativeAvailable) {
      if (isPlaying && nativeTitle === station.name) sendNative({ action: "pause" });
      else sendNative({ action: "play", url: station.url, title: station.name });
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) await retryPlayback();
    else audio.pause();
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
          <b>{displayedStation.name}</b>
          <span>{displayedStation.detail}</span>
        </div>
        <span className="rk-now-playing-tag">{isPlaying ? "مباشر" : "جاهز"}</span>
      </div>

      <audio
        ref={audioRef}
        controls={false}
        hidden={nativeAvailable}
        preload="none"
        playsInline
        onPlaying={() => {
          setIsPlaying(true);
          setHasError(false);
          setStatus("يعمل البث الآن. يمكنك متابعة التصفح إذا كان المتصفح يسمح بالتشغيل في الخلفية.");
          try { if ("mediaSession" in navigator) navigator.mediaSession.playbackState = "playing"; } catch {}
        }}
        onPause={() => {
          setIsPlaying(false);
          try { if ("mediaSession" in navigator) navigator.mediaSession.playbackState = "paused"; } catch {}
        }}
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

      <div className="rk-fixed-radio-player" role="region" aria-label="مشغل إذاعة ثابت">
        <button
          className="rk-fixed-radio-toggle rk-unified-audio-toggle"
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying && (!nativeAvailable || nativeTitle === station.name) ? "إيقاف مؤقت" : "تشغيل الإذاعة"}
          aria-pressed={isPlaying}
        >
          <span aria-hidden="true">{isPlaying && (!nativeAvailable || nativeTitle === station.name) ? "Ⅱ" : "▶"}</span>
        </button>
        <div className="rk-fixed-radio-copy">
          <small>{isPlaying ? "يُبث الآن" : "استمع مباشرة"}</small>
          <b>{nativeAvailable && nativeTitle ? displayedStation.name : station.name}</b>
          <span>{nativeAvailable ? "يستمر التشغيل بالخلفية في التطبيق" : "مشغل ثابت أثناء التصفح"}</span>
        </div>
        <a className="rk-fixed-radio-link" href="#radio-live-player">المحطة <span aria-hidden="true">↑</span></a>
      </div>
    </section>
  );
}
