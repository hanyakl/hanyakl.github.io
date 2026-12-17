"use client";

import { useEffect, useMemo, useRef, useState } from "react";

declare global { interface Window { Hls?: any } }

const SAUDI_RADIO_STREAM = "https://m.live.net.sa:1935/live/quransa/playlist.m3u8";

function OfficialRadioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playbackMessage, setPlaybackMessage] = useState("اضغط تشغيل لبدء البث المباشر");
  const [hlsReady, setHlsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
      setPlaybackMessage("تم إيقاف البث.");
      return;
    }
    try {
      await audio.play();
      setIsPlaying(true);
      setPlaybackMessage("يعمل البث المباشر الآن");
    } catch {
      setIsPlaying(false);
      setPlaybackMessage("لم يبدأ البث. جرّب زر التشغيل في المشغل الصوتي أو افتح المصدر الرسمي.");
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.canPlayType("application/vnd.apple.mpegurl")) {
      audio.src = SAUDI_RADIO_STREAM;
      setHlsReady(true);
      return;
    }
    let script = document.querySelector<HTMLScriptElement>('script[data-hls-player="true"]');
    const attach = () => {
      if (!audioRef.current || !window.Hls?.isSupported()) return;
      const hls = new window.Hls({ enableWorker: true });
      hls.loadSource(SAUDI_RADIO_STREAM);
      hls.attachMedia(audioRef.current);
      hls.on(window.Hls.Events.MANIFEST_PARSED, () => setHlsReady(true));
      hls.on(window.Hls.Events.ERROR, (_event: unknown, data: { fatal?: boolean }) => {
        if (data.fatal) setPlaybackMessage("تعذر تشغيل البث هنا؛ استخدم المشغل الرسمي أدناه.");
      });
      return () => hls.destroy();
    };
    if (window.Hls) return attach();
    if (!script) {
      script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/hls.js@1.5.17/dist/hls.min.js";
      script.async = true;
      script.dataset.hlsPlayer = "true";
      document.head.appendChild(script);
    }
    let cleanup: (() => void) | undefined;
    const onLoad = () => { cleanup = attach(); };
    script.addEventListener("load", onLoad, { once: true });
    script.addEventListener("error", () => setPlaybackMessage("تعذر تحميل مشغل البث؛ استخدم المصدر الرسمي."), { once: true });
    return () => { script?.removeEventListener("load", onLoad); cleanup?.(); };
  }, []);

  return (
    <div className="radio-player" aria-label="الاستماع إلى إذاعة القرآن الكريم السعودية">
      <div className="radio-player-top"><span className="radio-player-live"><i /> الإذاعة الرسمية</span><span className="radio-player-status">بث مباشر</span></div>
      <div className="radio-player-controls">
        <button className="radio-play-button" type="button" onClick={togglePlayback} aria-label={isPlaying ? "إيقاف إذاعة القرآن الكريم" : "تشغيل إذاعة القرآن الكريم"} aria-pressed={isPlaying}>{isPlaying ? "Ⅱ" : "▶"}</button>
        <div className="radio-player-info"><strong>إذاعة القرآن الكريم السعودية</strong><small>مشغل صوتي مباشر داخل رسالة خير</small></div>
        <span className="radio-sound-mark" aria-hidden="true">♫</span>
      </div>
      <audio ref={audioRef} controls preload="none" onPlaying={() => { setIsPlaying(true); setPlaybackMessage("يعمل البث المباشر الآن"); }} onPause={() => setIsPlaying(false)} onWaiting={() => setPlaybackMessage("جارٍ تحميل البث…")} onError={() => { setIsPlaying(false); setPlaybackMessage("لم يتوفر البث داخل المتصفح؛ افتح المصدر الرسمي."); }} aria-label="مشغل إذاعة القرآن الكريم السعودية" style={{ width: "100%", marginTop: 14 }} />
      <small role="status" aria-live="polite">{hlsReady ? playbackMessage : playbackMessage}</small>
      <a className="radio-primary" href="https://radioplus.sba.sa/ar/live/4" target="_blank" rel="noreferrer">المشغل الرسمي البديل <span>↗</span></a>
      <div className="radio-player-footer"><span>البث مباشر؛ لا يمكن حفظ موضع الاستماع فيه</span><a href="https://www.aloula.sa/live/quranradio" target="_blank" rel="noreferrer">قناة القرآن الكريم ↗</a></div>
    </div>
  );
}

const stations = [
  {
    number: "01",
    title: "إذاعة القرآن الكريم السعودية",
    description: "البث الإذاعي الرسمي من المملكة العربية السعودية.",
    action: "استمع من المصدر الرسمي",
    href: "https://radioplus.sba.sa/live/4",
    state: "المصدر الرسمي",
    category: "إذاعات صوتية"
  },
  {
    number: "02",
    title: "قناة القرآن الكريم – الحرم المكي",
    description: "مشاهدة البث المباشر لقناة القرآن الكريم من المسجد الحرام.",
    action: "شاهد البث المباشر",
    href: "https://www.aloula.sa/live/quranradio",
    state: "بث مرئي مباشر",
    category: "قنوات مرئية"
  },
  {
    number: "03",
    title: "إذاعات القرآن والقرّاء",
    description: "مجموعة إذاعات قرآنية متنوعة، مع خيارات للقرّاء والتلاوات.",
    action: "تصفح الإذاعات",
    href: "https://quranradio.cc/ar/",
    state: "محطات متعددة",
    category: "إذاعات صوتية"
  },
  {
    number: "04",
    title: "إذاعات القرآن الكريم – القرآن حياة",
    description: "محطات من دول مختلفة وتلاوات لكبار القرّاء.",
    action: "اختر إذاعتك",
    href: "https://quranhayat.com/ar/application-listen-to-the-radio",
    state: "منصة استماع",
    category: "إذاعات صوتية"
  },
  {
    number: "05",
    title: "إذاعات محراب",
    description: "إذاعات قرآنية وقنوات من الحرمين الشريفين.",
    action: "افتح الإذاعات",
    href: "https://mihrabmedia.com/ar/radios",
    state: "محطات قرآنية",
    category: "إذاعات صوتية"
  },
  {
    number: "06",
    title: "إذاعة القرآن الكريم من القاهرة",
    description: "التلاوات والبرامج التراثية من الإذاعة المصرية العريقة.",
    action: "استمع للبث",
    href: "https://www.holyquranradio.com",
    state: "إذاعة القاهرة",
    category: "إذاعات صوتية"
  },
  {
    number: "07",
    title: "قناة القرآن الكريم السعودية",
    description: "البث الرسمي لقناة القرآن الكريم التابعة لهيئة الإذاعة والتلفزيون السعودية.",
    action: "شاهد القناة الرسمية",
    href: "https://www.youtube.com/@QuranTVSA/live",
    state: "قناة رسمية",
    category: "قنوات مرئية"
  },
  {
    number: "08",
    title: "تفسير الشيخ الشعراوي",
    description: "خواطر وتفسير الشيخ محمد متولي الشعراوي عبر قناته على يوتيوب.",
    action: "استمع إلى الحلقات",
    href: "https://www.youtube.com/results?search_query=تفسير+الشعراوي",
    state: "تفسير وخواطر",
    category: "تفسير ودروس"
  }
];



function StationIcon({category}:{category:string}) {
 const base={width:26,height:26,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round" as const,strokeLinejoin:"round" as const,"aria-hidden":true as const};
 if(category==="قنوات مرئية") return <svg {...base}><rect x="3" y="5" width="18" height="13" rx="2"/><path d="m10 9 5 2.5-5 2.5V9ZM8 21h8"/></svg>;
 if(category==="تفسير ودروس") return <svg {...base}><path d="M4 4h16v16H4zM8 8h8M8 12h8M8 16h5"/></svg>;
 return <svg {...base}><path d="M3 10v4h4l5 4V6l-5 4H3Z"/><path d="M16 9a5 5 0 0 1 0 6M18.5 6.5a9 9 0 0 1 0 11"/></svg>;
}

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
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("الكل");
  const categories = ["الكل", "إذاعات صوتية", "قنوات مرئية", "تفسير ودروس"];
  const filteredStations = useMemo(() => stations.filter((station) => {
    const matchesCategory = activeCategory === "الكل" || station.category === activeCategory;
    const text = `${station.title} ${station.description} ${station.state}`;
    return matchesCategory && text.includes(query.trim());
  }), [activeCategory, query]);

  return (
    <main className="content-shell radio-page">
      <a className="back-link" href="/">← الرئيسية</a>
      <span className="language"><a href="/en/radio">English</a> · العربية</span>
      <p className="eyebrow">QURAN · RECITATION · TAFSIR</p>
      <h1>إذاعة رسالة خير</h1>
      <p className="lead">مساحة هادئة للاستماع إلى القرآن الكريم، وإذاعاته من مصادرها، والتعرّف إلى التفسير والبرامج الإيمانية.</p>

      <section className="radio-feature">
        <div className="radio-feature-copy">
          <span className="radio-live-dot">استمع الآن</span>
          <h2>اجعل للروح نصيبًا من السكينة</h2>
          <p>اختر الإذاعة واستمع من مشغل رسالة خير. نستخدم بثًا منشورًا عبر القناة الرسمية للإذاعة، مع رابط بديل للمصدر الأصلي.</p>
          <OfficialRadioPlayer />
        </div>
        <div className="radio-feature-art" aria-hidden="true">
          <span className="radio-orbit radio-orbit-one" />
          <span className="radio-orbit radio-orbit-two" />
          <span className="radio-mic">♫</span>
          <small>رسالة خير · صوت يطمئن القلب</small>
        </div>
      </section>

      <QuranRecitationLibrary />

      <section className="content-section">
        <div className="radio-section-heading">
          <div><span className="eyebrow">YOUR AUDIO SANCTUARY</span><h2>اختر ما تستمع إليه</h2></div>
          <span className="radio-count">{filteredStations.length} من {stations.length} مصادر</span>
        </div>
        <div className="library-controls" style={{ marginBottom: 22 }}>
          <label className="library-search-label" htmlFor="radio-search">ابحث عن إذاعة أو قارئ</label>
          <input id="radio-search" className="library-search-input" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="مثال: إذاعة القاهرة، الحرم، الشعراوي" />
          <div className="library-filters" aria-label="تصفية مصادر الاستماع">
            {categories.map((category) => <button key={category} type="button" className={`library-filter${activeCategory === category ? " active" : ""}`} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>{category}</button>)}
          </div>
        </div>
        <div className="section-grid radio-grid">
          {filteredStations.map((station) => (
            <article className="section-card radio-card" key={station.number}>
              <span className="radio-card-icon"><StationIcon category={station.category}/></span><span className="card-number">{station.number}</span>
              <h3>{station.title}</h3>
              <p>{station.description}</p>
              <span className="status">{station.state}</span>
              <a className="card-link" href={station.href} target="_blank" rel="noreferrer">{station.action} ↗</a>
            </article>
          ))}
        </div>
        {filteredStations.length === 0 && <p className="library-empty">لا توجد نتائج مطابقة. جرّب كلمة أخرى أو اختر «الكل».</p>}
      </section>

      <p className="radio-note">تنويه: البث يُقدَّم من مصادره الأصلية. قد يختلف التوفر حسب البلد أو المتصفح، ولا يبدأ أي صوت تلقائيًا.</p>
      <footer className="footer"><a href="/">رسالة خير</a><span>نورٌ يُهدى وأثرٌ يبقى</span></footer>
    </main>
  );
}
