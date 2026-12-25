"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import type { SyntheticEvent } from "react";

type AudioPlayerProps = {
  src: string;
  title: string;
  autoPlay?: boolean;
  onTimeUpdate?: (event: SyntheticEvent<HTMLAudioElement>) => void;
  onEnded?: () => void;
  onError?: () => void;
};

function formatTime(value: number) {
  if (!Number.isFinite(value) || value < 0) return "0:00";
  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60).toString().padStart(2, "0");
  return minutes + ":" + seconds;
}

const AudioPlayer = forwardRef<HTMLAudioElement, AudioPlayerProps>(function AudioPlayer(
  { src, title, autoPlay = false, onTimeUpdate, onEnded, onError }, forwardedRef
) {
  const internalRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playError, setPlayError] = useState(false);

  function setAudioRef(node: HTMLAudioElement | null) {
    internalRef.current = node;
    if (typeof forwardedRef === "function") forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  }

  useEffect(() => {
    setPlaying(false);
    setCurrent(0);
    setDuration(0);
    setPlayError(false);
  }, [src]);

  async function toggle() {
    const audio = internalRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        setPlayError(false);
        await audio.play();
      } catch {
        setPlayError(true);
      }
    } else {
      audio.pause();
    }
  }

  return (
    <div className="rk-unified-audio" dir="rtl">
      <audio
        ref={setAudioRef}
        src={src || undefined}
        preload="metadata"
        autoPlay={autoPlay}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || 0)}
        onDurationChange={(event) => setDuration(event.currentTarget.duration || 0)}
        onTimeUpdate={(event) => {
          setCurrent(event.currentTarget.currentTime);
          onTimeUpdate?.(event);
        }}
        onPlaying={() => { setPlaying(true); setPlayError(false); }}
        onPause={() => setPlaying(false)}
        onEnded={() => { setPlaying(false); onEnded?.(); }}
        onError={() => { setPlaying(false); setPlayError(true); onError?.(); }}
      />
      <button type="button" className="rk-fixed-radio-toggle rk-unified-audio-toggle" onClick={toggle} disabled={!src} aria-label={playing ? "إيقاف مؤقت" : "تشغيل"}>
        <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
      </button>
      <div className="rk-unified-audio-main">
        <b>{title}</b>
        <input
          aria-label="موضع التشغيل"
          type="range"
          min={0}
          max={duration || 0}
          step="0.1"
          value={Math.min(current, duration || 0)}
          disabled={!duration}
          onChange={(event) => {
            const audio = internalRef.current;
            if (audio) {
              audio.currentTime = Number(event.target.value);
              setCurrent(audio.currentTime);
            }
          }}
        />
        <div className="rk-unified-audio-time"><span>{formatTime(current)}</span><span>{formatTime(duration)}</span></div>
        {playError && <small className="rk-unified-audio-error">تعذر تشغيل الملف؛ تحقق من الاتصال ثم أعد المحاولة.</small>}
      </div>
    </div>
  );
});

export default AudioPlayer;
