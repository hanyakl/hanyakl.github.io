"use client";

import { useEffect, useState } from "react";

declare global {
  interface Window {
    AndroidRadio?: {
      postMessage: (message: string) => void;
      onmessage: ((event: MessageEvent) => void) | null;
    };
  }
}

const VISIT_KEY = "rk-salawat-welcome-seen";

export default function SalawatWelcome() {
  const [visible, setVisible] = useState(false);
  const [unsupported, setUnsupported] = useState(false);

  useEffect(() => {
    try {
      if (!window.sessionStorage.getItem(VISIT_KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  function dismiss() {
    try { window.sessionStorage.setItem(VISIT_KEY, "1"); } catch {}
    setVisible(false);
  }

  function playSalawat() {
    if (window.AndroidRadio) {
      window.AndroidRadio.postMessage(JSON.stringify({ action: "speakWelcome" }));
      dismiss();
      return;
    }

    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      setUnsupported(true);
      return;
    }

    window.speechSynthesis.cancel();
    const phrase = new SpeechSynthesisUtterance("صلّوا على رسول الله. اللهم صلِّ وسلم وبارك على نبينا محمد.");
    phrase.lang = "ar";
    phrase.rate = 0.82;
    phrase.pitch = 1;
    phrase.volume = 1;

    const voices = window.speechSynthesis.getVoices();
    const arabicVoice = voices.find((voice) => voice.lang.toLowerCase().startsWith("ar"));
    if (arabicVoice) phrase.voice = arabicVoice;


    dismiss();
    window.speechSynthesis.speak(phrase);
  }

  if (!visible) return null;

  return (
    <div className="rk-salawat-backdrop" role="presentation">
      <section className="rk-salawat-welcome" role="dialog" aria-modal="true" aria-labelledby="rk-salawat-title">
        <span className="rk-salawat-mark" aria-hidden="true">ﷺ</span>
        <span className="rk-salawat-eyebrow">أَهْلًا بِكَ فِي رِسَالَةِ خَيْر</span>
        <h2 id="rk-salawat-title">ابدأ زيارتك بالصلاة على النبي</h2>
        <p>صلّوا على رسول الله ﷺ</p>
        {unsupported ? <small className="rk-salawat-note">ميزة الصوت غير متاحة في هذا المتصفح. يمكنك الصلاة على النبي بقلبك ولسانك.</small> : null}
        <button type="button" className="rk-salawat-play" onClick={playSalawat}>
          <span aria-hidden="true">♫</span> استمع وابدأ الزيارة
        </button>
        <button type="button" className="rk-salawat-skip" onClick={dismiss}>الدخول بدون صوت</button>
        <small className="rk-salawat-foot">تظهر هذه التحية مرة واحدة في كل جلسة تصفح.</small>
      </section>
    </div>
  );
}
