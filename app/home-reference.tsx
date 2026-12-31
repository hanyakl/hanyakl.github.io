"use client";

import "./home-reference.css";
import { useEffect, useState } from "react";

export default function HomeReference() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem("resalet-khair-tasbeeh-count") || "0");
      if (Number.isSafeInteger(saved) && saved >= 0) setCount(saved);
    } catch {}
  }, []);
  useEffect(() => {
    try { localStorage.setItem("resalet-khair-tasbeeh-count", String(count)); } catch {}
  }, [count]);

  const links = [
    ["quran","/library/quran","القرآن الكريم"],
    ["hadith","/library/hadith","الحديث والسنة"],
    ["seerah","/library/seerah","السيرة النبوية"],
    ["prophets","/library/prophets","قصص الأنبياء"],
    ["adhkar","/library/adhkar","الأذكار والدعاء"],
    ["fatwa","/library","الفتاوى والاستشارات"],
    ["library","/library","المكتبة الإسلامية"],
    ["academy","/academy","أكاديمية رسالة خير"],
    ["radio","/radio","راديو رسالة خير"],
    ["article","/daily-articles","مقال اليوم"],
    ["settings","/about","عن المنصة"],
    ["more","/projects","المزيد"],
    ["favorites","/library","استكشف المكتبة"],
    ["home","/","الرئيسية"],
    ["downloads","/library/quran","القرآن الكريم"],
    ["journey","/journey","المتابعة"],
    ["search","/library","البحث في المكتبة"]
  ] as const;

  return <main className="rh-exact" dir="rtl" aria-label="الصفحة الرئيسية لرسالة خير">
    <div className="rh-exact-stage">
      <img className="rh-exact-art" src="/home-reference.webp" alt="واجهة رسالة خير الرئيسية" />
      {links.map(([id,href,label]) => <a key={id} className={`rh-hit rh-hit-${id}`} href={href} aria-label={label} title={label} />)}
      <button className="rh-hit rh-hit-tasbeeh-plus" onClick={() => setCount(v => v + 1)} aria-label="زيادة عداد التسبيح" />
      <button className="rh-hit rh-hit-tasbeeh-reset" onClick={() => setCount(0)} aria-label="تصفير عداد التسبيح" />
      <output className="rh-tasbeeh-count" aria-live="polite">{count}</output>
    </div>
  </main>;
}
