"use client";

import { useEffect, useState } from "react";
import "./home-reference.css";

/**
 * Pixel-faithful mobile home composition based on the approved 432x768 reference.
 * The artwork preserves the exact visual; transparent, accessible hit areas connect
 * the visible controls to the existing platform destinations.
 */
export default function HomeReference() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    try {
      const n = Number(localStorage.getItem("resalet-khair-tasbeeh-count") || "0");
      if (Number.isSafeInteger(n) && n >= 0) setCount(n);
    } catch {}
  }, []);
  useEffect(() => {
    try { localStorage.setItem("resalet-khair-tasbeeh-count", String(count)); } catch {}
  }, [count]);

  return (
    <main className="rh-exact-home" dir="rtl" aria-label="رسالة خير - الصفحة الرئيسية">
      <div className="rh-exact-canvas">
        <img className="rh-exact-art" src="/home-reference.webp" alt="واجهة رسالة خير السوداء والذهبية: آية اليوم، التسبيح، مواقيت الصلاة، أقسام المنصة، الراديو، مقال اليوم وشريط التنقل" />
        <a className="rh-hit rh-hit-search" href="/search" aria-label="بحث" />
        <a className="rh-hit rh-hit-profile" href="/about" aria-label="الملف الشخصي" />
        <a className="rh-hit rh-hit-menu" href="/projects" aria-label="القائمة" />
        <a className="rh-hit rh-hit-prayer" href="/prayer" aria-label="مواقيت الصلاة والتنبيهات" />
        <button className="rh-hit rh-hit-tasbeeh-add" onClick={() => setCount(v => v + 1)} aria-label="زيادة التسبيح" />
        <button className="rh-hit rh-hit-tasbeeh-reset" onClick={() => setCount(0)} aria-label="تصفير التسبيح" />
        <output className="rh-exact-count" aria-live="polite">{count}</output>

        <a className="rh-hit rh-tile-quran" href="/library/quran" aria-label="القرآن الكريم" />
        <a className="rh-hit rh-tile-hadith" href="/library/hadith" aria-label="الحديث والسنة" />
        <a className="rh-hit rh-tile-seerah" href="/library/seerah" aria-label="السيرة النبوية" />
        <a className="rh-hit rh-tile-prophets" href="/library/prophets" aria-label="قصص الأنبياء" />
        <a className="rh-hit rh-tile-adhkar" href="/library/adhkar" aria-label="الأذكار والدعاء" />
        <a className="rh-hit rh-tile-fatwa" href="/fatwas" aria-label="الفتاوى والاستشارات" />
        <a className="rh-hit rh-tile-library" href="/library" aria-label="المكتبة الإسلامية" />
        <a className="rh-hit rh-tile-academy" href="/academy" aria-label="أكاديمية رسالة خير" />

        <a className="rh-hit rh-radio-link" href="/radio" aria-label="راديو رسالة خير" />
        <a className="rh-hit rh-article-link" href="/daily-articles" aria-label="مقال اليوم" />

        <a className="rh-hit rh-nav-settings" href="/settings" aria-label="الإعدادات" />
        <a className="rh-hit rh-nav-more" href="/projects" aria-label="المزيد" />
        <a className="rh-hit rh-nav-favorites" href="/favorites" aria-label="المفضلة" />
        <a className="rh-hit rh-nav-home" href="/" aria-label="الرئيسية" />
        <a className="rh-hit rh-nav-downloads" href="/downloads" aria-label="التنزيلات" />
        <a className="rh-hit rh-nav-following" href="/journey" aria-label="المتابعة" />
        <a className="rh-hit rh-nav-search" href="/search" aria-label="بحث" />
      </div>
    </main>
  );
}
