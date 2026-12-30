"use client";

import { useEffect, useRef, useState } from "react";
import { RADIO_STATIONS, getArabCountry, loadRadioStations } from "./radio-stations";

type Station = (typeof RADIO_STATIONS)[number] & { number: string };
type NativeRadioState = { type: string; title?: string; playing?: boolean; error?: string; buffering?: boolean };
const initialStations: Station[] = RADIO_STATIONS.map((station, index) => ({ ...station, number: String(index + 1).padStart(2, "0") }));

export default function ReliableRadioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const initializedNativeStation = useRef(false);
  const resumeAfterStationChange = useRef(false);
  const [stations, setStations] = useState<Station[]>(initialStations);
  const [stationId, setStationId] = useState("huthaifi");
  const [nativeAvailable, setNativeAvailable] = useState(false);
  const [nativeTitle, setNativeTitle] = useState("");
  const [status, setStatus] = useState("اختر إذاعة واضغط تشغيل للاستماع.");
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [stationSearch, setStationSearch] = useState("");
  const [stationGroup, setStationGroup] = useState("الكل");
  const [showStationList, setShowStationList] = useState(false);
  useEffect(() => {
    let cancelled = false;
    loadRadioStations().then((loaded) => {
      if (cancelled || !loaded.length) return;
      const numbered = loaded.map((item, index) => ({ ...item, number: String(index + 1).padStart(2, "0") }));
      setStations(numbered);
      setStationId((current) => numbered.some((item) => item.id === current) ? current : numbered[0].id);
    }).catch(() => {});
    return () => { cancelled = true; };
  }, []);
  const station = stations.find((item) => item.id === stationId) ?? stations[0];
  const displayedStation = nativeAvailable && nativeTitle
    ? stations.find((item) => item.name === nativeTitle) ?? station
    : station;
  const visibleStations = stations.filter((item) => {
    const terms = [item.name, item.detail, item.region, item.countryName].join(" ");
    const matchesSearch = terms.toLowerCase().includes(stationSearch.trim().toLowerCase());
    const isQuran = /قرآن|قرآنية|تلاوات|quran|recit/i.test(terms);
    const matchesGroup = stationGroup === "الكل" || (stationGroup === "إذاعات القرآن" ? isQuran : !isQuran);
    return matchesSearch && matchesGroup;
  });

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
        <div className="rk-vintage-display"><small>المحطة المختارة قبل التشغيل</small><strong>{displayedStation.name}</strong><span className="rk-vintage-country">{getArabCountry(displayedStation.countryCode)?.flag ?? "🌍"}　{displayedStation.countryName ?? displayedStation.region}</span><span>{displayedStation.number} / {stations.length}</span></div>
        <div className="rk-vintage-dial" aria-hidden="true"><i /><b>FM</b><span>88</span><span>96</span><span>104</span><span>108</span></div>
        <div className="rk-vintage-controls">
          <button type="button" onClick={() => moveStation(-1)} aria-label="المحطة السابقة">⏮</button>
          <button type="button" className="rk-vintage-main-play" onClick={togglePlayback} aria-label={isPlaying ? "إيقاف مؤقت" : "تشغيل الراديو"}>{isPlaying ? "Ⅱ" : "▶"}</button>
          <button type="button" onClick={() => moveStation(1)} aria-label="المحطة التالية">⏭</button>
        </div>
        <div className="rk-vintage-status"><i />{isPlaying ? "على الهواء الآن" : "اختر محطتك واستمع"}</div>
      </div>
      <div className="rk-radio-directory-head">
        <div><span>اختيار المحطة</span><b>{stations.length} محطة متاحة</b></div>
        <button
          type="button"
          className="rk-radio-directory-toggle"
          aria-expanded={showStationList}
          aria-controls="rk-radio-station-directory"
          onClick={() => setShowStationList((open) => !open)}
        >
          <span aria-hidden="true">☷</span>{showStationList ? "إخفاء المحطات" : "عرض المحطات"}
        </button>
      </div>
      {showStationList && (
        <div id="rk-radio-station-directory" className="rk-radio-station-directory">
          <div className="rk-radio-directory-tools">
            <input type="search" value={stationSearch} onChange={(event) => setStationSearch(event.target.value)} placeholder="ابحث باسم الإذاعة أو الدولة…" aria-label="البحث في الإذاعات والدول" />
            <div role="group" aria-label="تصنيف الإذاعات">
              {["الكل", "إذاعات القرآن", "إذاعات أخرى"].map((group) => <button key={group} type="button" className={stationGroup === group ? "active" : ""} aria-pressed={stationGroup === group} onClick={() => setStationGroup(group)}>{group}</button>)}
            </div>
          </div>
          <div className="rk-radio-station-choices" role="group" aria-label="تغيير محطة الراديو">
            {visibleStations.map((item) => (
              <button
                key={item.id}
                type="button"
                className={stationId === item.id ? "selected" : ""}
                aria-pressed={stationId === item.id}
                onClick={() => selectStation(item)}
              >
                <span className="rk-station-number">{item.number}</span>
                <span className="rk-station-copy"><b>{getArabCountry(item.countryCode)?.flag ?? "🌍"}　{item.name}</b><small>{item.countryName ?? item.region} · {item.detail}</small></span>
                <span className="rk-station-select" aria-hidden="true">{stationId === item.id ? "✓" : "＋"}</span>
              </button>
            ))}
          </div>
          {!visibleStations.length && <p className="rk-radio-empty">لا توجد محطة مطابقة لبحثك.</p>}
        </div>
      )}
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
        hidden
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
      <style jsx>{`
        .rk-radio-directory-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:22px 0 10px;color:#d9bd7d;font-size:12px}
        .rk-radio-directory-head div{display:grid;gap:4px}
        .rk-radio-directory-head b{font-size:15px;color:#f0d99f}
        .rk-radio-directory-toggle{display:inline-flex;align-items:center;gap:8px;border:1px solid #8b7040;border-radius:22px;padding:9px 16px;background:linear-gradient(145deg,#332819,#17140f);color:#f0d99f;font:inherit;font-size:12px;font-weight:700;cursor:pointer}
        .rk-radio-directory-toggle:hover{border-color:#e4c47b;background:#3a2c19}
        .rk-radio-station-directory{margin-top:12px;padding:14px;border:1px solid rgba(201,164,93,.22);border-radius:16px;background:rgba(12,11,9,.72)}
        .rk-vintage-country{display:block;color:#e4c47b;font-size:12px;margin-top:5px}
        .rk-radio-directory-tools{display:grid;gap:9px;margin-bottom:12px}
        .rk-radio-directory-tools input{width:100%;padding:12px 14px;border:1px solid #68532f;border-radius:11px;background:#11100e;color:#f5ead0}
        .rk-radio-directory-tools>div{display:flex;gap:7px;flex-wrap:wrap}
        .rk-radio-directory-tools button{padding:8px 13px;border:1px solid #5a482a;border-radius:20px;background:#17140f;color:#c9b88e;font-size:11px;cursor:pointer}
        .rk-radio-directory-tools button.active{border-color:#d7b96d;background:#342817;color:#f4dda2}
        .rk-radio-empty{padding:16px;color:#b7ad9b;text-align:center}
        @media(max-width:520px){.rk-radio-directory-head{align-items:flex-start;flex-direction:column}}
      `}</style>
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
