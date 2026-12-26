"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type PrayerTimes = Record<string, string>;
type Prayer = { key: string; label: string };
const PRAYERS: Prayer[] = [
  { key: "Fajr", label: "الفجر" },
  { key: "Dhuhr", label: "الظهر" },
  { key: "Asr", label: "العصر" },
  { key: "Maghrib", label: "المغرب" },
  { key: "Isha", label: "العشاء" }
];
const DEFAULT_LOCATION = { lat: 32.5556, lon: 35.8500, name: "إربد، الأردن" };
const MUEZZINS = [
  { id: "sudais", name: "الشيخ عبدالرحمن السديس", src: "https://www.islamcan.com/audio/adhan/azan1.mp3" },
  { id: "madinah", name: "الشيخ علي ملا – أذان المدينة المنورة", src: "https://www.islamcan.com/audio/adhan/azan2.mp3" },
  { id: "alafasy", name: "الشيخ مشاري العفاسي", src: "https://www.islamcan.com/audio/adhan/azan8.mp3" },
  { id: "rifaat", name: "الشيخ محمد رفعت – أذان القاهرة المصري", src: "https://raw.githubusercontent.com/Kiwifu/adhan-mp3/main/Muhammad_Refaat_-_Cairo_%28%D9%85%D8%AD%D9%85%D8%AF_%D8%B1%D9%81%D8%B9%D8%AA_-_%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9%29.mp3" }
];
const STORAGE_KEY = "rk-prayer-calendar-settings-v1";

function parsePrayerDate(value: string, base: Date) {
  const match = value.match(/(\d{1,2}):(\d{2})/);
  if (!match) return null;
  const date = new Date(base);
  date.setHours(Number(match[1]), Number(match[2]), 0, 0);
  return date;
}
function formatCountdown(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return [hours, minutes, seconds].map((n) => String(n).padStart(2, "0")).join(":");
}
function formatTime(value?: string) {
  if (!value) return "—";
  const match = value.match(/(\d{1,2}):(\d{2})/);
  if (!match) return value;
  const h = Number(match[1]);
  return `${String(h % 12 || 12).padStart(2, "0")}:${match[2]} ${h >= 12 ? "م" : "ص"}`;
}
async function loadTimes(lat: number, lon: number, date: Date): Promise<PrayerTimes> {
  const timestamp = Math.floor(date.getTime() / 1000);
  const response = await fetch(`https://api.aladhan.com/v1/timings/${timestamp}?latitude=${lat}&longitude=${lon}&method=3`, { cache: "no-store" });
  if (!response.ok) throw new Error("تعذر جلب مواقيت الصلاة");
  const payload = await response.json();
  if (payload?.code !== 200 || !payload?.data?.timings) throw new Error("لم تصل بيانات المواقيت");
  return payload.data.timings as PrayerTimes;
}

export default function PrayerTools() {
  const [place, setPlace] = useState(DEFAULT_LOCATION);
  const [today, setToday] = useState<PrayerTimes | null>(null);
  const [tomorrow, setTomorrow] = useState<PrayerTimes | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [now, setNow] = useState(() => new Date());
  const [locating, setLocating] = useState(false);
  const [enabled, setEnabled] = useState<Record<string, boolean>>({});
  const [muezzinId, setMuezzinId] = useState("sudais");
  const [notice, setNotice] = useState("فعّل المنبه واسمح بالإشعارات لتلقي تنبيه الأذان أثناء فتح المنصة.");
  const [testPlaying, setTestPlaying] = useState(false);
  const [nativeAlarmStatus, setNativeAlarmStatus] = useState("");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const firedRef = useRef<string>("");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      if (saved.enabled && typeof saved.enabled === "object") setEnabled(saved.enabled);
      if (MUEZZINS.some((item) => item.id === saved.muezzinId)) setMuezzinId(saved.muezzinId);
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ enabled, muezzinId })); } catch {}
  }, [enabled, muezzinId]);

  useEffect(() => {
    if (!today) return;
    const bridge = (window as Window & { AndroidPrayerAlarm?: { postMessage: (value: string) => void } }).AndroidPrayerAlarm;
    if (!bridge) return;
    try {
      bridge.postMessage(JSON.stringify({ times: today, enabled }));
      setNativeAlarmStatus("تم إرسال مواعيد الصلاة إلى منبّه الهاتف ليعمل عند إغلاق التطبيق.");
    } catch {
      setNativeAlarmStatus("تعذر إرسال المواعيد إلى منبّه الهاتف.");
    }
  }, [today, enabled]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    const tomorrowDate = new Date();
    tomorrowDate.setDate(tomorrowDate.getDate() + 1);
    Promise.all([loadTimes(place.lat, place.lon, new Date()), loadTimes(place.lat, place.lon, tomorrowDate)])
      .then(([current, next]) => { if (!cancelled) { setToday(current); setTomorrow(next); setLoading(false); } })
      .catch(() => { if (!cancelled) { setError("تعذر تحميل المواقيت الآن. تحقق من الاتصال بالإنترنت ثم أعد المحاولة."); setLoading(false); } });
    return () => { cancelled = true; };
  }, [place]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const nextPrayer = useMemo(() => {
    if (!today) return null;
    for (const prayer of PRAYERS) {
      const at = parsePrayerDate(today[prayer.key] ?? "", now);
      if (at && at.getTime() > now.getTime()) return { ...prayer, at };
    }
    if (!tomorrow) return null;
    const tomorrowBase = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const at = parsePrayerDate(tomorrow.Fajr ?? "", tomorrowBase);
    return at ? { key: "Fajr", label: "الفجر", at } : null;
  }, [today, tomorrow, now]);

  useEffect(() => {
    if (!today) return;
    const currentMinute = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}-${now.getHours()}-${now.getMinutes()}`;
    const due = PRAYERS.find((prayer) => {
      if (!enabled[prayer.key]) return false;
      const at = parsePrayerDate(today[prayer.key] ?? "", now);
      return at && at.getHours() === now.getHours() && at.getMinutes() === now.getMinutes();
    });
    const marker = due ? `${currentMinute}-${due.key}` : "";
    if (due && marker !== firedRef.current) {
      firedRef.current = marker;
      const selected = MUEZZINS.find((item) => item.id === muezzinId) || MUEZZINS[0];
      if (audioRef.current) {
        audioRef.current.src = selected.src;
        audioRef.current.play().catch(() => setNotice("تعذر تشغيل الأذان تلقائيًا. افتح المنصة واضغط تشغيل الأذان."));
      }
      setNotice(`حان الآن وقت صلاة ${due.label}`);
      if ("Notification" in window && Notification.permission === "granted" && document.visibilityState === "visible") {
        try { new Notification(`حان الآن وقت صلاة ${due.label}`, { body: "حان وقت الصلاة · رسالة خير", tag: `rk-prayer-${marker}` }); } catch { /* Browser may block notifications in embedded views. */ }
      }
    }
  }, [now, today, enabled, muezzinId]);

  const requestLocation = () => {
    if (!navigator.geolocation) { setError("المتصفح لا يدعم تحديد الموقع."); return; }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => { setPlace({ lat: position.coords.latitude, lon: position.coords.longitude, name: "موقعك الحالي" }); setLocating(false); },
      () => { setError("تعذر تحديد موقعك. تابع بمواقيت إربد أو اسمح باستخدام الموقع."); setLocating(false); },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 300000 }
    );
  };

  const enableNotifications = async () => {
    if (!("Notification" in window)) { setNotice("هذا المتصفح لا يدعم الإشعارات."); return; }
    try {
      const permission = await Notification.requestPermission();
      setNotice(permission === "granted" ? "تم السماح بإشعارات الموقع. إذا كنت تستخدم تطبيق أندرويد فسيعمل المنبه المحلي حتى بعد إغلاقه." : "لم يتم السماح بالإشعارات. افتح إعدادات الموقع واسمح بها.");
    } catch {
      setNotice("تعذر طلب صلاحية الإشعارات من هذا المتصفح.");
    }
  };

  const playTest = async () => {
    const selected = MUEZZINS.find((item) => item.id === muezzinId) || MUEZZINS[0];
    if (!audioRef.current) return;
    audioRef.current.src = selected.src;
    try { await audioRef.current.play(); setTestPlaying(true); setNotice(`يُشغّل الآن: ${selected.name}`); }
    catch { setNotice("لم يبدأ الصوت. تحقق من الاتصال ثم جرّب مرة أخرى."); }
  };

  const todayGregorian = new Intl.DateTimeFormat("ar-JO", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now);
  const todayHijri = new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", { day: "numeric", month: "long", year: "numeric" }).format(now);
  const selectedMuezzin = MUEZZINS.find((item) => item.id === muezzinId) || MUEZZINS[0];

  return (
    <section className="rk-prayer-tools rk-daily-calendar" aria-labelledby="rk-prayer-title">
      <div className="rk-section-heading">
        <span className="rk-eyebrow">تقويمك اليومي</span>
        <h2 id="rk-prayer-title">اليوم والساعة ومواقيت الصلاة</h2>
        <p>تقويم يومي كامل مع ساعة مباشرة ومنبه للأذان.</p>
      </div>

      <div className="rk-calendar-clock">
        <div className="rk-calendar-date">
          <span>التاريخ الميلادي</span><strong>{todayGregorian}</strong>
          <span>التاريخ الهجري</span><strong>{todayHijri}</strong>
          <small>{place.name}</small>
        </div>
        <div className="rk-live-clock" aria-live="off">
          <span>الوقت الآن</span>
          <strong>{now.toLocaleTimeString("ar-JO", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true })}</strong>
          <small>{now.toLocaleDateString("ar-JO", { weekday: "long" })}</small>
        </div>
      </div>

      <div className="rk-prayer-times rk-calendar-prayers">
        <div className="rk-prayer-topline">
          <div><span className="rk-prayer-caption">مواقيت الصلاة في</span><strong>{place.name}</strong></div>
          <button type="button" onClick={requestLocation} disabled={locating}>{locating ? "جارٍ التحديد…" : "استخدم موقعي"}</button>
        </div>
        <div className="rk-prayer-next">
          <span>الصلاة القادمة</span>
          <strong>{loading ? "…" : nextPrayer?.label ?? "—"}</strong>
          <b>{loading ? "--:--:--" : nextPrayer ? formatCountdown(nextPrayer.at.getTime() - now.getTime()) : "--:--:--"}</b>
          <small>{nextPrayer ? `متبقي على أذان ${nextPrayer.label}` : "تظهر المواقيت بعد التحميل"}</small>
        </div>
        <div className="rk-prayer-list">
          {PRAYERS.map((prayer) => (
            <div className={nextPrayer?.key === prayer.key ? "is-next" : ""} key={prayer.key}>
              <span>{prayer.label}</span><b>{loading ? "…" : formatTime(today?.[prayer.key])}</b>
              <label className="rk-adhan-toggle"><input type="checkbox" checked={!!enabled[prayer.key]} onChange={(event) => setEnabled((current) => ({ ...current, [prayer.key]: event.target.checked }))} /><span>منبه الأذان</span></label>
            </div>
          ))}
        </div>
        <p className="rk-prayer-note" role="status">{error || (loading ? "جارٍ تحميل المواقيت…" : "المواقيت وفق طريقة رابطة العالم الإسلامي وقد تختلف دقائق عن التقويم الرسمي المحلي.")}</p>
      </div>

      <div className="rk-adhan-settings">
        <div className="rk-adhan-heading"><span className="rk-prayer-caption">صوت الأذان</span><strong>اختر المؤذن المفضل</strong></div>
        <select aria-label="اختيار صوت الأذان" value={muezzinId} onChange={(event) => setMuezzinId(event.target.value)}>
          {MUEZZINS.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
        <div className="rk-adhan-actions">
          <button type="button" onClick={playTest}>▶ تجربة صوت الأذان</button>
          <button type="button" onClick={enableNotifications}>تفعيل الإشعارات</button>
          <button type="button" onClick={() => { audioRef.current?.pause(); setTestPlaying(false); }}>إيقاف الصوت</button>
        </div>
        <p role="status">{nativeAlarmStatus || notice}</p>
        <small>يعمل التنبيه الصوتي أثناء بقاء المنصة مفتوحة. إغلاق المتصفح أو تقييد عمله بالخلفية قد يمنع تشغيل الأذان؛ التنبيه المضمون عند إغلاق الموقع يحتاج تطبيق الهاتف.</small>
        <audio ref={audioRef} preload="none" onEnded={() => setTestPlaying(false)} onPause={() => setTestPlaying(false)} />
        <span className="rk-adhan-selected">الصوت المختار: {selectedMuezzin.name}</span>
      </div>
    </section>
  );
}
