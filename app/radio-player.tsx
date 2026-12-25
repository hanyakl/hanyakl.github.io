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
  const resumeAfterStationChange = useRef(false);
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
    const shouldResume = resumeAfterStationChange.current;
    resumeAfterStationChange.current = false;
    audio.pause();
    audio.src = station.url;
    audio.load();
    if (shouldResume) { void audio.play().catch(() => { setHasError(true); setStatus("تعذر الانتقال إلى المحطة الجديدة. اضغط تشغيل للمحاولة."); }); }
    else { setIsPlaying(false); }
    setHasError(false);
    setStatus(`تم اختيار إذاعة ${station.name}. اضغط تشغيل.`);
  }, [station, nativeAvailable]);

  const selectStation = (next: Station) => {
    if (next.id === stationId) return;
    const wasPlaying = isPlaying;
    setStationId(next.id);
    setHasError(false);
    if (nativeAvailable) {
      if (wasPlaying) { setStatus(`جارٍ الانتقال إلى ${next.name}…`); sendNative({ action: "play", url: next.url, title: next.name }); }
      else setStatus(`تم اختيار ${next.name}. اضغط تشغيل للاستماع.`);
      return;
    }
    resumeAfterStationChange.current = wasPlaying;
    setStatus(wasPlaying ? `جارٍ الانتقال إلى ${next.name}…` : `تم اختيار ${next.name}. اضغط تشغيل للاستماع.`);
  };
  const moveStation = (direction: number) => {
    const index = stations.findIndex((item) => item.id === stationId);
    selectStation(stations[(index + direction + stations.length) % stations.length]);
  };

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
    <section className={`rk-radio-live-player rk-radio-vintage${isPlaying ? " is-playing" : ""}`} id="radio-live-player" aria-label="راديو رسالة خير">
      <div className="rk-player-topline">
        <span className="rk-radio-live-label"><i /> بث صوتي مباشر</span>
        <span className="rk-player-quality">صوت فقط · استهلاك أقل للبيانات</span>
      </div>

      <div className="rk-player-heading">
        <div>
          <span className="rk-player-kicker">اختر صوتًا يرافق لحظتك</span>
          <h3>راديو رسالة خير</h3>
        </div>
        <div className="rk-player-emblem" aria-hidden="true">
          <span className="rk-wave-mark"><i /><i /><i /><i /><i /><i /><i /></span>
        </div>
      </div>

      <div className="rk-vintage-radio-face">
        <div className="rk-vintage-brand"><span>رسالة خير</span><small>RADIO · LIVE</small></div>
        <div className="rk-vintage-display"><small>المحطة الحالية</small><strong>{displayedStation.name}</strong><span>{displayedStation.number} / 06　·　{displayedStation.region}</span></div>
        <div className="rk-vintage-dial" aria-hidden="true"><i /><b>FM</b><span>88</span><span>96</span><span>104</span><span>108</span></div>
        <div className="rk-vintage-controls">
          <button type="button" onClick={() => moveStation(-1)} aria-label="المحطة السابقة">⏮</button>
          <button type="button" className="rk-vintage-main-play" onClick={togglePlayback} aria-label={isPlaying ? "إيقاف مؤقت" : "تشغيل الراديو"}>{isPlaying ? "Ⅱ" : "▶"}</button>
          <button type="button" onClick={() => moveStation(1)} aria-label="المحطة التالية">⏭</button>
        </div>
        <div className="rk-vintage-status"><i />{isPlaying ? "على الهواء الآن" : "اختر محطتك واستمع"}</div>
      </div>
      <div className="rk-radio-station-choices" role="group" aria-label="تغيير محطة الراديو">
        {stations.map((item) => (
          <button
            key={item.id}
            type="button"
            className={stationId === item.id ? "selected" : ""}
            aria-pressed={stationId === item.id}
            onClick={() => selectStation(item)}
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
        controls={!nativeAvailable}
        hidden={nativeAvailable}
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

      <div className="rk-fixed-radio-player" role="region" aria-label="مشغل إذاعة ثابت">
        <button
          className="rk-fixed-radio-toggle"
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
