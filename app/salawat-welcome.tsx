"use client";

import { useEffect, useState } from "react";

const VISIT_KEY = "rk-salawat-welcome-seen";
const MESSAGE = "صلّوا على رسول الله. اللهم صلِّ وسلم وبارك على نبينا محمد.";

const pickArabicMaleVoice = (voices: SpeechSynthesisVoice[]) => {
  const arabic = voices.filter((voice) => voice.lang.toLowerCase().startsWith("ar"));
  if (!arabic.length) return undefined;

  // Prefer Arabic voices whose installed voice name explicitly identifies a male voice.
  const maleName = arabic.find((voice) =>
    /\b(male|man|masculine|hamed|hamid|naayf|nayef|naif|tarik|tariq|majid|maged)\b/i.test(voice.name)
  );
  if (maleName) return maleName;

  // Prefer a Saudi Arabic voice as a locale fallback, with a lower pitch below.
  return arabic.find((voice) => voice.lang.toLowerCase() === "ar-sa")
    ?? arabic.find((voice) => voice.lang.toLowerCase().startsWith("ar-eg"))
    ?? arabic[0];
};

export default function SalawatWelcome() {
  const [fallbackVisible, setFallbackVisible] = useState(false);
  const [unsupported, setUnsupported] = useState(false);

  useEffect(() => {
    let finished = false;
    let fallbackTimer: ReturnType<typeof setTimeout> | undefined;

    try {
      if (window.sessionStorage.getItem(VISIT_KEY)) return;
    } catch {}

    const finish = () => {
      if (finished) return;
      finished = true;
      if (fallbackTimer) clearTimeout(fallbackTimer);
      try { window.sessionStorage.setItem(VISIT_KEY, "1"); } catch {}
      setFallbackVisible(false);
    };

    const showFallback = () => {
      if (finished) return;
      if (fallbackTimer) clearTimeout(fallbackTimer);
      setFallbackVisible(true);
    };

    const speak = (automatic: boolean) => {
      if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
        setUnsupported(true);
        showFallback();
        return;
      }

      try {
        window.speechSynthesis.cancel();
        const phrase = new SpeechSynthesisUtterance(MESSAGE);
        phrase.lang = "ar";
        phrase.rate = 0.84;
        phrase.pitch = 0.78;
        phrase.volume = 1;

        const chooseVoice = () => {
          const voices = window.speechSynthesis.getVoices();
          const arabicVoice = pickArabicMaleVoice(voices);
          if (arabicVoice) phrase.voice = arabicVoice;
        };
        chooseVoice();
        if (!phrase.voice) {
          window.speechSynthesis.addEventListener("voiceschanged", chooseVoice, { once: true });
        }

        phrase.onstart = finish;
        phrase.onend = finish;
        phrase.onerror = () => {
          if (automatic) showFallback();
          else finish();
        };

        if (automatic) {
          // If the browser blocks autoplay, reveal a one-tap fallback.
          fallbackTimer = setTimeout(showFallback, 1800);
        }
        window.speechSynthesis.speak(phrase);
      } catch {
        if (automatic) showFallback();
        else finish();
      }
    };

    // Attempt the welcome recitation automatically on the first visit in this tab session.
    speak(true);

    return () => {
      if (fallbackTimer) clearTimeout(fallbackTimer);
    };
  }, []);

  function playAfterTap() {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      setUnsupported(true);
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const phrase = new SpeechSynthesisUtterance(MESSAGE);
      phrase.lang = "ar";
      phrase.rate = 0.84;
      phrase.pitch = 0.78;
      phrase.volume = 1;
      const voice = pickArabicMaleVoice(window.speechSynthesis.getVoices());
      if (voice) phrase.voice = voice;
      phrase.onstart = () => {
        try { window.sessionStorage.setItem(VISIT_KEY, "1"); } catch {}
        setFallbackVisible(false);
      };
      phrase.onerror = () => setFallbackVisible(false);
      window.speechSynthesis.speak(phrase);
    } catch {
      setFallbackVisible(false);
    }
  }

  if (!fallbackVisible) return null;

  return (
    <div className="rk-salawat-backdrop" role="presentation">
      <section className="rk-salawat-welcome" role="dialog" aria-modal="true" aria-labelledby="rk-salawat-title">
        <span className="rk-salawat-mark" aria-hidden="true">ﷺ</span>
        <span className="rk-salawat-eyebrow">أَهْلًا بِكَ فِي رِسَالَةِ خَيْر</span>
        <h2 id="rk-salawat-title">صلّوا على رسول الله ﷺ</h2>
        {unsupported
          ? <small className="rk-salawat-note">الصوت غير مدعوم في هذا المتصفح. نورت رسالة خير.</small>
          : <>
              <p>تعذّر التشغيل التلقائي في متصفحك.</p>
              <button type="button" className="rk-salawat-play" onClick={playAfterTap}>
                <span aria-hidden="true">♫</span> تشغيل الصوت
              </button>
            </>
        }
        <button type="button" className="rk-salawat-skip" onClick={() => {
          try { window.sessionStorage.setItem(VISIT_KEY, "1"); } catch {}
          setFallbackVisible(false);
        }}>متابعة الدخول</button>
        <small className="rk-salawat-foot">لن تتكرر التحية أثناء تنقلك بين أقسام المنصة في هذه الجلسة.</small>
      </section>
    </div>
  );
}
