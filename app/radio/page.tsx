"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import ReliableRadioPlayer from "../radio-player";
import AudioPlayer from "../audio-player";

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
    href: "https://www.youtube.com/@SaudiQuranTv/live",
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
  },
  {
    number: "09",
    title: "قناة السنة النبوية – المسجد النبوي",
    description: "البث الرسمي من المسجد النبوي الشريف في المدينة المنورة.",
    action: "شاهد البث الرسمي",
    href: "https://www.youtube.com/@SaudiSunnahTv/live",
    state: "قناة رسمية مباشرة",
    category: "قنوات مرئية"
  },
  {
    number: "10",
    title: "قناة القرآن الكريم – البث الرسمي من مكة",
    description: "البث الرسمي لقناة القرآن الكريم من المسجد الحرام.",
    action: "شاهد البث الرسمي",
    href: "https://www.youtube.com/@SaudiQuranTv/live",
    state: "قناة رسمية مباشرة",
    category: "قنوات مرئية"
  },
  {
    number: "11",
    title: "إذاعة مشاري العفاسي",
    description: "إذاعة صوتية متواصلة لتلاوات الشيخ مشاري العفاسي.",
    action: "استمع من المشغل الداخلي",
    href: "https://qurango.net/radio/mishary_alafasi",
    state: "بث صوتي",
    category: "إذاعات صوتية"
  },
  {
    number: "12",
    title: "إذاعة الشيخ مصطفى إسماعيل",
    description: "تلاوات مختارة بصوت الشيخ مصطفى إسماعيل.",
    action: "استمع من المشغل الداخلي",
    href: "https://qurango.net/radio/mustafa_ismail",
    state: "بث صوتي",
    category: "إذاعات صوتية"
  },
  {
    number: "13", title: "راديو إسلام العالمي – جنوب أفريقيا",
    description: "إذاعة إسلامية دولية باللغة الإنجليزية ولغات أخرى، تضم برامج دينية واجتماعية وحوارية.",
    action: "استمع للبث الرسمي", href: "https://radioislam.org.za/audio_stream",
    state: "بث عالمي مباشر", category: "إذاعات صوتية"
  },
  {
    number: "14", title: "شبكة القرآن راديو – أكثر من 260 محطة",
    description: "بوابة تضم مئات الإذاعات القرآنية حسب أسماء القراء والتلاوات والتفسير.",
    action: "افتح قائمة الإذاعات", href: "https://quranradio.cc/eng/",
    state: "260 إذاعة قرآنية", category: "بوابات قرآنية"
  },
  {
    number: "15", title: "إذاعات القرآن – الرِسالة",
    description: "مجموعة كبيرة من المحطات المباشرة للتلاوات ومعاني القرآن والتفسير.",
    action: "استكشف المحطات", href: "https://arrisalah.org/en/radio",
    state: "171 محطة مباشرة", category: "بوابات قرآنية"
  },
  {
    number: "16", title: "راديو القرآن – Quran.com",
    description: "محطات مختارة للقراء وسور القرآن الكريم، مع خيارات متنوعة للاستماع.",
    action: "استمع واختر القارئ", href: "https://quran.com/radio",
    state: "محطات قرآنية", category: "بوابات قرآنية"
  },
  {
    number: "17", title: "صدى – إذاعات القرآن حول العالم",
    description: "إذاعات قرآنية من دول متعددة وقنوات مستقلة لعدد كبير من القراء.",
    action: "استمع للمحطات", href: "https://sadaa.app/en/",
    state: "إذاعات متعددة اللغات", category: "بوابات قرآنية"
  },
  {
    number: "18", title: "راديو إسلام إندونيسيا",
    description: "محطات قرآنية ودروس ومحاضرات إسلامية من مصادر إندونيسية.",
    action: "افتح مشغل الإذاعات", href: "https://player.radioislam.or.id/",
    state: "قنوات صوتية متعددة", category: "بوابات قرآنية"
  },
  {
    number: "19", title: "قناة إسلام – Islam Channel",
    description: "قناة دولية تقدم برامج إيمانية وثقافية وأسرية ووثائقيات ومحتوى للأطفال.",
    action: "شاهد البث والبرامج", href: "https://watch.islamchannel.tv/",
    state: "بث وبرامج عند الطلب", category: "قنوات مرئية"
  },
  {
    number: "20", title: "قناة اقرأ – IQRA TV",
    description: "برامج قرآنية وأسئلة وأجوبة ودروس وتربية للأطفال ومحتوى تعليمي بلغات متعددة.",
    action: "شاهد القناة والبرامج", href: "https://iqra.tv/iqra-tv-new/",
    state: "قناة دولية متعددة البرامج", category: "قنوات مرئية"
  },
  {
    number: "21", title: "قناة مدني – Madani Channel English",
    description: "بث تعليمي وإرشادي على مدار الساعة، مع محتوى ديني واجتماعي وتربوي.",
    action: "شاهد البث المباشر", href: "https://www.youtube.com/watch?v=CGZWEVaMsOI",
    state: "بث مباشر باللغة الإنجليزية", category: "قنوات مرئية"
  },
  {
    number: "22", title: "منهاج تي في – Minhaj TV",
    description: "مكتبة علمية ومحاضرات ودروس في القرآن والحديث والسيرة والروحانيات وقضايا المجتمع.",
    action: "شاهد البث والمكتبة", href: "https://www.minhaj.tv/",
    state: "بث مباشر وأرشيف علمي", category: "قنوات مرئية"
  },
  {
    number: "23", title: "قناة الإحسان – Al Ehsaan TV",
    description: "برامج القرآن والحديث والسيرة والأسرة والمرأة والطفل والشباب والعمل الإنساني.",
    action: "شاهد القناة", href: "https://www.alehsaan.tv/",
    state: "قناة إسلامية دولية", category: "قنوات مرئية"
  },
  {
    number: "24", title: "قناة رسالة – Risalah TV",
    description: "قناة دعوية عالمية مع محتوى قرآني وتعليم العربية وبرامج مرئية عند الطلب.",
    action: "شاهد البث", href: "https://www.risalah.tv/",
    state: "بث مستمر ومحتوى تعليمي", category: "قنوات مرئية"
  },
  {
    number: "25", title: "مكتبة برامج قناة اقرأ",
    description: "برامج تفسير وأسئلة شرعية ودروس ومواد تربوية وتعليمية للأسرة.",
    action: "تصفح البرامج", href: "https://iqra.tv/iqra-tv-new/",
    state: "برامج تعليمية", category: "تفسير ودروس"
  },
  {
    number: "26", title: "مكتبة محاضرات منهاج",
    description: "أرشيف واسع من المحاضرات والدروس في القرآن والحديث والسيرة والسلام وقضايا الحياة.",
    action: "تصفح المكتبة", href: "https://www.minhaj.tv/",
    state: "دروس ومحاضرات", category: "تفسير ودروس"
  },
  {
    number: "27", title: "برامج إسلام تشانل",
    description: "سلاسل ووثائقيات وقصص إسلامية وبرامج أسرية وثقافية يمكن مشاهدتها عند الطلب.",
    action: "تصفح الحلقات", href: "https://watch.islamchannel.tv/",
    state: "مكتبة برامج", category: "تفسير ودروس"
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
        <AudioPlayer ref={audioRef} key={audioUrl} src={audioUrl} title={`سورة ${surahs.find((item) => item.number === surahNumber)?.name_ar ?? surahs.find((item) => item.number === surahNumber)?.name ?? surahNumber} · ${selectedReciter?.name ?? "القارئ"}`} onTimeUpdate={(event) => {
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
  const categories = ["الكل", "إذاعات صوتية", "قنوات مرئية", "بوابات قرآنية", "تفسير ودروس"];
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
      <p className="lead">مساحة صوتية هادئة تجمع إذاعات القرآن وتلاوات القرّاء ومصادر التفسير الموثوقة في تجربة واحدة.</p>
      <div className="radio-quick-stats" aria-label="محتويات صفحة الإذاعة">
        <span><b>٦</b><small>محطات صوتية</small></span>
        <span><b>١١٤</b><small>سورة للتلاوة</small></span>
        <span><b>٢٧</b><small>مصدرًا متنوعًا</small></span>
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

      <section className="content-section" id="radio-catalog">
        <div className="radio-section-heading">
          <div><span className="eyebrow">YOUR AUDIO SANCTUARY</span><h2>منصّتك إلى عالم القرآن</h2></div>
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
