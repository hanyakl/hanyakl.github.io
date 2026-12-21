"use client";

import { useEffect, useMemo, useState } from "react";

type PrayerTimes = Record<string, string>;
type Prayer = { key: string; label: string };

const PRAYERS: Prayer[] = [
  { key: "Fajr", label: "الفجر" },
  { key: "Dhuhr", label: "الظهر" },
  { key: "Asr", label: "العصر" },
  { key: "Maghrib", label: "المغرب" },
  { key: "Isha", label: "العشاء" }
];
const KAABA = { lat: 21.4225, lon: 39.8262 };
const DEFAULT_LOCATION = { lat: 32.5556, lon: 35.8500, name: "إربد، الأردن" };

function bearingToQibla(lat: number, lon: number) {
  const toRad = (value: number) => value * Math.PI / 180;
  const toDeg = (value: number) => value * 180 / Math.PI;
  const phi1 = toRad(lat);
  const phi2 = toRad(KAABA.lat);
  const delta = toRad(KAABA.lon - lon);
  const y = Math.sin(delta);
  const x = Math.cos(phi1) * Math.tan(phi2) - Math.sin(phi1) * Math.cos(delta);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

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

async function loadTimes(lat: number, lon: number, date: Date): Promise<PrayerTimes> {
  const timestamp = Math.floor(date.getTime() / 1000);
  const url = `https://api.aladhan.com/v1/timings/${timestamp}?latitude=${lat}&longitude=${lon}&method=3`;
  const response = await fetch(url, { cache: "no-store" });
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
  const [heading, setHeading] = useState<number | null>(null);
  const [compassMessage, setCompassMessage] = useState("اضغط لتفعيل بوصلة الهاتف");
  const [locating, setLocating] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    const tomorrowDate = new Date();
    tomorrowDate.setDate(tomorrowDate.getDate() + 1);
    Promise.all([
      loadTimes(place.lat, place.lon, new Date()),
      loadTimes(place.lat, place.lon, tomorrowDate)
    ]).then(([current, next]) => {
      if (!cancelled) { setToday(current); setTomorrow(next); setLoading(false); }
    }).catch(() => {
      if (!cancelled) { setError("تعذر تحميل المواقيت الآن. تحقق من الاتصال بالإنترنت ثم أعد المحاولة."); setLoading(false); }
    });
    return () => { cancelled = true; };
  }, [place]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const qibla = useMemo(() => bearingToQibla(place.lat, place.lon), [place]);
  const nextPrayer = useMemo(() => {
    if (!today) return null;
    for (const prayer of PRAYERS) {
      const at = parsePrayerDate(today[prayer.key] ?? "", now);
      if (at && at.getTime() > now.getTime()) return { ...prayer, at };
    }
    if (!tomorrow) return null;
    const at = parsePrayerDate(tomorrow.Fajr ?? "", new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1));
    return at ? { key: "Fajr", label: "الفجر", at } : null;
  }, [today, tomorrow, now]);

  const requestLocation = () => {
    if (!navigator.geolocation) { setError("المتصفح لا يدعم تحديد الموقع."); return; }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setPlace({ lat: position.coords.latitude, lon: position.coords.longitude, name: "موقعك الحالي" });
        setLocating(false);
      },
      () => {
        setError("لم نتمكن من تحديد موقعك. اسمح للموقع باستخدام الموقع أو تابع بمواقيت إربد.");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 300000 }
    );
  };

  const enableCompass = async () => {
    try {
      const Orientation = DeviceOrientationEvent as typeof DeviceOrientationEvent & { requestPermission?: () => Promise<PermissionState> };
      if (typeof Orientation.requestPermission === "function") {
        const permission = await Orientation.requestPermission();
        if (permission !== "granted") { setCompassMessage("لم يتم السماح باستخدام مستشعر الاتجاه."); return; }
      }
      const onOrientation = (event: DeviceOrientationEvent) => {
        const iosHeading = (event as DeviceOrientationEvent & { webkitCompassHeading?: number }).webkitCompassHeading;
        const value = typeof iosHeading === "number" ? iosHeading : (typeof event.alpha === "number" ? (360 - event.alpha) % 360 : null);
        if (value !== null) { setHeading(value); setCompassMessage("حرّك الهاتف ببطء حتى تستقر البوصلة."); }
      };
      window.addEventListener("deviceorientation", onOrientation, true);
      setCompassMessage("تم تفعيل المستشعر. إذا لم تتحرك البوصلة، تحقق من أذونات المستشعر.");
    } catch {
      setCompassMessage("تعذر تفعيل البوصلة على هذا الجهاز أو المتصفح.");
    }
  };

  const compassRotation = heading === null ? qibla : qibla - heading;

  return (
    <section className="rk-prayer-tools" aria-labelledby="rk-prayer-title">
      <div className="rk-section-heading">
        <span className="rk-eyebrow">مواقيت وعبادة</span>
        <h2 id="rk-prayer-title">صلاتك وقبلتك</h2>
        <p>مواقيت الصلاة واتجاه القبلة حسب موقعك، دون الحاجة إلى إنشاء حساب.</p>
      </div>
      <div className="rk-prayer-grid">
        <div className="rk-prayer-times">
          <div className="rk-prayer-topline">
            <div><span className="rk-prayer-caption">الموقع الحالي</span><strong>{place.name}</strong></div>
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
              <div key={prayer.key}><span>{prayer.label}</span><b>{today?.[prayer.key] ?? (loading ? "…" : "—")}</b></div>
            ))}
          </div>
          <p className="rk-prayer-note" role="status">{error || (loading ? "جارٍ تحميل المواقيت…" : "المواقيت محسوبة وفق طريقة رابطة العالم الإسلامي؛ قد تختلف دقائق قليلة عن التقويم المحلي الرسمي.")}</p>
        </div>
        <div className="rk-qibla-card">
          <span className="rk-prayer-caption">اتجاه القبلة</span>
          <div className="rk-compass" aria-label={`اتجاه القبلة ${Math.round(qibla)} درجة من الشمال`}>
            <span className="rk-compass-north">ش</span>
            <span className="rk-compass-east">ق</span>
            <span className="rk-compass-south">ج</span>
            <span className="rk-compass-west">غ</span>
            <div className="rk-compass-needle" style={{ transform: `rotate(${compassRotation}deg)` }}><span>◆</span></div>
            <div className="rk-compass-center">الكعبة</div>
          </div>
          <strong className="rk-qibla-degree">{Math.round(qibla)}°</strong>
          <p>من اتجاه الشمال إلى مكة المكرمة</p>
          <button type="button" onClick={enableCompass}>تفعيل بوصلة الهاتف</button>
          <small role="status">{compassMessage}</small>
        </div>
      </div>
    </section>
  );
}
