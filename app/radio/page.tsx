"use client";

import { useEffect, useRef, useState } from "react";
import ReliableRadioPlayer from "../radio-player";
import { RADIO_STATIONS } from "../radio-stations";

type QuranReciter = { code: string; name: string };
type QuranRecitation = { code: string; style?: string; riwayahs?: { name?: string; code?: string }[]; coverage?: { surahs?: number[] } };
type QuranSurah = { number: number; name?: string; name_ar?: string; ayah_count?: number };

function QuranRecitationLibrary() {
  const [reciters, setReciters] = useState<QuranReciter[]>([]);
  const [surahs, setSurahs] = useState<QuranSurah[]>([]);
  const [selectedReciterCode, setSelectedReciterCode] = useState("");
  const [recitationOptions, setRecitationOptions] = useState<QuranRecitation[]>([]);
  const [recitationCode, setRecitationCode] = useState("");
  const [surahNumber, setSurahNumber] = useState(1);
  const [audioUrl, setAudioUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("جارٍ تحميل القرّاء والسور…");
  const audioRef = useRef<HTMLAudioElement>(null);
  const storageKey = `rk-quran-audio-progress-v1:${recitationCode}:${surahNumber}`;

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetch("https://api.mp3quran.net/v4/reciters?all=true&locale=ar").then((r) => { if (!r.ok) throw new Error("reciters"); return r.json(); }),
      fetch("https://api.mp3quran.net/v4/surahs?all=true&locale=ar").then((r) => { if (!r.ok) throw new Error("surahs"); return r.json(); })
    ]).then(([reciterPayload, surahPayload]) => {
      if (cancelled) return;
      const rows = Array.isArray(reciterPayload.data) ? reciterPayload.data : [];
      const chapters = Array.isArray(surahPayload.data) ? surahPayload.data : [];
      setReciters(rows.filter((row: QuranReciter) => row.code && row.name));
      setSelectedReciterCode(rows[0]?.code ?? "");
      setSurahs(chapters);
      setMessage(rows.length ? "اختر القارئ والرواية والسورة ثم اضغط تشغيل." : "لم تتوفر قائمة القرّاء حاليًا.");
      setLoading(false);
    }).catch(() => {
      if (!cancelled) { setMessage("تعذر تحميل مكتبة القرّاء الآن. حاول تحديث الصفحة لاحقًا."); setLoading(false); }
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!selectedReciterCode) return;
    let cancelled = false;
    setRecitationOptions([]);
    setRecitationCode("");
    setAudioUrl("");
    setMessage("جارٍ تحميل روايات القارئ…");
    fetch(`https://api.mp3quran.net/v4/recitations?reciter=${encodeURIComponent(selectedReciterCode)}&all=true&locale=ar`)
      .then(async (response) => {
        const payload = await response.json().catch(() => null);
        if (!response.ok) throw new Error("RECITER_DETAIL_FAILED");
        return payload;
      })
      .then((payload) => {
        if (cancelled) return;
        const options: QuranRecitation[] = Array.isArray(payload?.data) ? payload.data : [];
        setRecitationOptions(options);
        setRecitationCode(options[0]?.code ?? "");
        setMessage(options.length ? "اختر الرواية والسورة ثم اضغط تشغيل." : "لا توجد روايات متاحة لهذا القارئ.");
      })
      .catch(() => {
        if (!cancelled) setMessage("تعذر تحميل روايات هذا القارئ. اختر قارئًا آخر أو أعد المحاولة.");
      });
    return () => { cancelled = true; };
  }, [selectedReciterCode]);

  useEffect(() => {
    if (!recitationCode) return;
    let cancelled = false;
    setAudioUrl("");
    setMessage("جارٍ تجهيز ملف السورة…");
    // A recitation code contains a real path separator (for example: mahmoud-husary/r1).
    // Encode each segment separately so the slash remains part of the API route.
    const recitationPath = recitationCode.split("/").map((part) => encodeURIComponent(part)).join("/");
    fetch(`https://api.mp3quran.net/v4/recitations/${recitationPath}/surahs/${surahNumber}`)
      .then(async (response) => {
        const payload = await response.json().catch(() => null);
        if (!response.ok) {
          const apiCode = payload?.error?.code;
          if (response.status === 404 || apiCode === "not_found" || apiCode === "audio_missing") {
            throw new Error("SURAH_UNAVAILABLE");
          }
          throw new Error("AUDIO_REQUEST_FAILED");
        }
        return payload;
      })
      .then((payload) => {
        if (cancelled) return;
        const url = payload?.data?.files?.original?.url;
        if (typeof url === "string" && url.startsWith("https://")) {
          setAudioUrl(url);
          setMessage("الملف جاهز. اضغط تشغيل للاستماع، وسيُحفظ تقدمك على هذا الجهاز.");
        } else setMessage("لم يُرجع المصدر رابطًا صوتيًا لهذه السورة. جرّب قارئًا آخر.");
      })
      .catch((error: Error) => {
        if (cancelled) return;
        setMessage(error.message === "SURAH_UNAVAILABLE"
          ? "هذه السورة غير متاحة لهذا القارئ. اختر قارئًا آخر أو سورة أخرى."
          : "تعذر الاتصال بمصدر التلاوات الآن. أعد المحاولة بعد قليل.");
      });
    return () => { cancelled = true; };
  }, [recitationCode, surahNumber]);

  const selectedReciter = reciters.find((reciter) => reciter.code === selectedReciterCode);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !audioUrl) return;
    const saved = Number(localStorage.getItem(storageKey) ?? 0);
    const restore = () => {
      if (saved > 0 && Number.isFinite(audio.duration) && saved < audio.duration - 2) {
        audio.currentTime = saved;
        setMessage("تم استرجاع موضع الاستماع السابق.");
      }
    };
    audio.addEventListener("loadedmetadata", restore, { once: true });
    return () => audio.removeEventListener("loadedmetadata", restore);
  }, [audioUrl, storageKey]);

  return (
    <section className="content-section" aria-labelledby="quran-audio-title">
      <div className="radio-section-heading">
        <div><span className="eyebrow">RECITATIONS LIBRARY</span><h2 id="quran-audio-title">مكتبة التلاوات القرآنية</h2></div>
        <span className="radio-count">114 سورة</span>
      </div>
      <p className="lead">اختر القارئ والرواية والسورة، واستمع من مشغل داخلي. يُحفظ موضع التوقف للملفات المسجلة على جهازك.</p>
      <div className="library-controls">
        <label className="library-search-label" htmlFor="quran-reciter">القارئ</label>
        <select id="quran-reciter" className="library-search-input" disabled={loading || !reciters.length} value={selectedReciterCode} onChange={(event) => {
          setSelectedReciterCode(event.target.value);
        }}>
          {reciters.map((reciter) => <option key={reciter.code} value={reciter.code}>{reciter.name}</option>)}
        </select>
        <label className="library-search-label" htmlFor="quran-riwayah">الرواية / نوع التلاوة</label>
        <select id="quran-riwayah" className="library-search-input" disabled={!recitationOptions.length} value={recitationCode} onChange={(event) => setRecitationCode(event.target.value)}>
          {recitationOptions.map((item) => <option key={item.code} value={item.code}>{item.riwayahs?.[0]?.name ?? item.style ?? item.code}</option>)}
        </select>
        <label className="library-search-label" htmlFor="quran-surah">السورة</label>
        <select id="quran-surah" className="library-search-input" disabled={!surahs.length} value={surahNumber} onChange={(event) => setSurahNumber(Number(event.target.value))}>
          {surahs.map((surah) => <option key={surah.number} value={surah.number}>{surah.number}. {surah.name_ar ?? surah.name ?? `سورة ${surah.number}`}</option>)}
        </select>
      </div>
      <div className="radio-player" style={{ marginTop: 18 }}>
        <div className="radio-player-top"><span className="radio-player-live"><i /> تلاوة مسجلة</span><span className="radio-player-status">تشغيل داخلي</span></div>
        <audio className="quran-audio" ref={audioRef} key={audioUrl} src={audioUrl || undefined} controls preload="metadata" aria-label="مشغل تلاوة القرآن الكريم" style={{ width: "100%", marginTop: 12 }} onTimeUpdate={(event) => {
          const current = event.currentTarget.currentTime;
          if (current > 0) localStorage.setItem(storageKey, String(current));
        }} onEnded={() => localStorage.removeItem(storageKey)} onError={() => setMessage("تعذر تشغيل الملف من المصدر؛ اختر قارئًا أو سورة أخرى.")} />
        <p role="status" aria-live="polite">{loading ? "جارٍ تحميل المكتبة…" : message}</p>
      </div>
      <p className="radio-note">مصادر التلاوات عبر واجهة MP3Quran المفتوحة. الاستكمال محفوظ محليًا على الجهاز لهذا المتصفح، ولا يعمل مع البث المباشر.</p>
    </section>
  );
}

export default function QuranRadioPage() {

  return (
    <main className="content-shell radio-page">
      <a className="back-link" href="/">← الرئيسية</a>
      <span className="language"><a href="/en/radio">English</a> · العربية</span>
      <p className="eyebrow">QURAN · RECITATION · TAFSIR</p>
      <h1>إذاعة رسالة خير</h1>
      <p className="lead">مساحة صوتية هادئة تجمع إذاعات القرآن وتلاوات القرّاء ومصادر التفسير الموثوقة في تجربة واحدة.</p>
      <div className="radio-quick-stats" aria-label="محتويات صفحة الإذاعة">
        <span><b>{RADIO_STATIONS.length}</b><small>محطات صوتية موحّدة</small></span>
        <span><b>١١٤</b><small>سورة للتلاوة</small></span>
        <span><b>١</b><small>قائمة موحّدة بلا تكرار</small></span>
      </div>

      <section className="radio-feature">
        <div className="radio-feature-copy">
          <span className="radio-live-dot">مجلس السكينة</span>
          <h2>خذ نفسًا… ودع القرآن يرافقك</h2>
          <p>اختر قارئك أو إذاعتك المفضّلة واستمع مباشرةً من مشغّل واضح وخفيف، مع روابط للمصادر الأصلية عند الحاجة.</p>
          <ReliableRadioPlayer />
        </div>
        <div className="radio-feature-art" aria-hidden="true">
          <span className="radio-orbit radio-orbit-one" />
          <span className="radio-orbit radio-orbit-two" />
          <span className="radio-art-arch"><span>﴿ ﴾</span></span>
          <span className="radio-mic">♫</span>
          <div className="radio-art-caption"><b>لحظات من الطمأنينة</b><small>رسالة خير · نورٌ يُهدى وأثرٌ يبقى</small></div>
        </div>
      </section>

      <QuranRecitationLibrary />

      <p className="radio-note">تنويه: البث يُقدَّم من مصادره الأصلية. قد يختلف التوفر حسب البلد أو المتصفح، ولا يبدأ أي صوت تلقائيًا.</p>
      <footer className="footer"><a href="/">رسالة خير</a><span>نورٌ يُهدى وأثرٌ يبقى</span></footer>
    </main>
  );
}
