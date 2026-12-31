"use client";

import { useEffect, useRef, useState } from "react";
import { RADIO_STATIONS, loadRadioStations } from "./radio-stations";

type Station = (typeof RADIO_STATIONS)[number];
type NativeRadioState = { type: string; title?: string; playing?: boolean; error?: string; buffering?: boolean };

export default function ReliableRadioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [stations, setStations] = useState<Station[]>(RADIO_STATIONS);
  const [stationIndex, setStationIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showChannel, setShowChannel] = useState(false);
  const [nativeAvailable, setNativeAvailable] = useState(false);
  const [nativeTitle, setNativeTitle] = useState("");
  const [status, setStatus] = useState("");
  const [hasError, setHasError] = useState(false);
  const station = stations[stationIndex] ?? RADIO_STATIONS[0];

  useEffect(() => {
    let cancelled = false;
    loadRadioStations().then((loaded) => {
      if (!cancelled && loaded.length) setStations(loaded);
    }).catch(() => {});
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const bridge = window.AndroidRadio;
    if (!bridge) return;
    setNativeAvailable(true);
    const receive = (event: MessageEvent) => {
      try {
        const state = JSON.parse(String(event.data)) as NativeRadioState;
        if (state.type !== "state") return;
        setIsPlaying(Boolean(state.playing));
        if (state.title) setNativeTitle(state.title);
        setHasError(Boolean(state.error));
        setStatus(state.error || (state.buffering ? "جارٍ الاتصال بالمحطة…" : state.playing ? "بث مباشر" : ""));
      } catch {}
    };
    bridge.onmessage = receive;
    bridge.postMessage(JSON.stringify({ action: "state" }));
    return () => { if (bridge.onmessage === receive) bridge.onmessage = null; };
  }, []);

  useEffect(() => {
    if (nativeAvailable) return;
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.src = station.url;
    audio.load();
    setIsPlaying(false);
  }, [station, nativeAvailable]);

  const sendNative = (payload: Record<string, string>) => {
    try { window.AndroidRadio?.postMessage(JSON.stringify(payload)); }
    catch { setHasError(true); setStatus("تعذر الاتصال بالبث."); }
  };

  const moveStation = (step: number) => {
    setStationIndex((index) => (index + step + stations.length) % stations.length);
    setShowChannel(false);
    setHasError(false);
    setStatus("");
  };

  const togglePlayback = async () => {
    setShowChannel(true);
    setHasError(false);
    if (nativeAvailable) {
      if (isPlaying) sendNative({ action: "pause" });
      else sendNative({ action: "play", url: station.url, title: station.name });
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) { audio.pause(); return; }
    try { await audio.play(); }
    catch {
      setHasError(true);
      setStatus("تعذر تشغيل هذه المحطة. جرّب الانتقال إلى محطة أخرى.");
    }
  };

  return (
    <section className="rk-radio-minimal" dir="rtl" aria-label="إذاعة رسالة خير">
      <div className="rk-radio-minimal-title">إذاعة رسالة خير</div>
      <div className="rk-radio-minimal-controls">
        <button type="button" onClick={() => moveStation(-1)} aria-label="المحطة السابقة">⏮</button>
        <button type="button" className="rk-radio-minimal-play" onClick={togglePlayback} aria-label={isPlaying ? "إيقاف الإذاعة" : "تشغيل الإذاعة"}>{isPlaying ? "Ⅱ" : "▶"}</button>
        <button type="button" onClick={() => moveStation(1)} aria-label="المحطة التالية">⏭</button>
      </div>
      {showChannel && (
        <div className="rk-radio-minimal-channel" aria-live="polite">
          <span>{isPlaying ? "يُبث الآن" : "المحطة المختارة"}</span>
          <strong>{nativeTitle || station.name}</strong>
          {status && <small className={hasError ? "error" : ""}>{status}</small>}
        </div>
      )}
      <audio
        ref={audioRef}
        hidden
        preload="none"
        playsInline
        onPlaying={() => { setIsPlaying(true); setShowChannel(true); setStatus("بث مباشر"); }}
        onPause={() => setIsPlaying(false)}
        onError={() => { setIsPlaying(false); setHasError(true); setShowChannel(true); setStatus("تعذر تشغيل هذه المحطة. جرّب محطة أخرى."); }}
      />
      <style jsx>{`
        .rk-radio-minimal{display:flex;flex-direction:column;align-items:center;gap:13px;padding:18px 12px 8px;text-align:center}
        .rk-radio-minimal-title{font-size:clamp(20px,4vw,27px);font-weight:800;color:#f0d394}
        .rk-radio-minimal-controls{display:flex;align-items:center;justify-content:center;gap:20px}
        .rk-radio-minimal-controls button{display:grid;place-items:center;width:48px;height:48px;border:1px solid #d7b66d;border-radius:50%;background:linear-gradient(145deg,#8d6a30,#2b1e0c);color:#ffe6a5;font-size:19px;box-shadow:0 3px 12px #0008;cursor:pointer}
        .rk-radio-minimal-controls .rk-radio-minimal-play{width:62px;height:62px;border:2px solid #f0d394;background:linear-gradient(145deg,#e7c477,#9c712e);color:#211707;font-size:25px;box-shadow:0 0 0 5px #d5ad5d18}
        .rk-radio-minimal-channel{display:flex;flex-direction:column;gap:5px;min-width:min(100%,280px);padding:11px 18px;border:1px solid #8d9a68;border-radius:10px;background:linear-gradient(180deg,#283329,#111c16);color:#dce9c6}
        .rk-radio-minimal-channel span,.rk-radio-minimal-channel small{font-size:11px;color:#b6c99f}
        .rk-radio-minimal-channel strong{font-size:18px;color:#e2efc9}
        .rk-radio-minimal-channel .error{color:#f1a995}
      `}</style>
    </section>
  );
}
