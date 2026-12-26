"use client";
import Link from "next/link";

export default function MishkatRadioPage() {
  return (
    <main dir="rtl" className="mishkat-page">
      <div className="topbar">
        <Link href="/media">← العودة إلى الميديا</Link>
        <span>RESALAT KHAIR · MISHKAT RADIO</span>
      </div>
      <header>
        <div className="mark" aria-hidden="true">۞</div>
        <div><p>إذاعات إسلامية مباشرة</p><h1>راديو مشكاة</h1><small>استمع إلى الإذاعات والمحطات العلمية من داخل رسالة خير.</small></div>
      </header>
      <section className="radio-frame" aria-label="إذاعات مشكاة المباشرة">
        <div className="launch-card">
          <div className="launch-mark" aria-hidden="true">♫</div>
          <h2>إذاعات مشكاة المباشرة</h2>
          <p>١٧ إذاعة إسلامية مباشرة في المصدر الرسمي، تشمل القرآن الكريم والحديث والفتاوى والأذكار.</p>
          <a className="launch-button" href="https://app.mishkat.ly/radio" target="_blank" rel="noopener noreferrer">افتح قائمة الإذاعات واستمع الآن <span aria-hidden="true">↗</span></a>
          <small>يفتح مشغّل مشكاة الرسمي مباشرةً لأن المصدر لا يعرض المشغّل داخل الإطار المضمّن.</small>
        </div>
      </section>
      <p className="note">يُعرض مشغل إذاعات مشكاة داخل هذه الصفحة. استمرار التشغيل يعتمد على سماح المصدر بالتضمين وعلى توفر البث.</p>
      <style jsx>{`
        .mishkat-page{min-height:100vh;max-width:1100px;margin:auto;padding:22px;color:#f4ead4;background:#0b0b0a}
        .topbar{display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap}
        .topbar a{color:#d7b96d;text-decoration:none}.topbar span{font-size:10px;letter-spacing:.14em;color:#a9905d}
        header{display:flex;align-items:center;gap:18px;padding:38px 8px 24px}
        .mark{width:68px;height:68px;display:grid;place-items:center;border:1px solid #b99751;border-radius:20px;color:#e7c77b;font-size:38px;background:linear-gradient(145deg,#2c2110,#111)}
        header p{color:#c8a45e;font-size:12px;margin:0 0 5px}h1{font-size:clamp(30px,5vw,44px);color:#e7c77b;margin:0 0 7px}header small{color:#b8ad9a}
        .radio-frame{height:calc(100vh - 235px);min-height:680px;overflow:hidden;border:1px solid #80653a;border-radius:18px;background:#10100e}
        iframe{width:100%;height:100%;border:0;background:#fff}
        .note{font-size:11px;line-height:1.8;color:#918773;margin:14px 3px}
        @media(max-width:600px){.mishkat-page{padding:14px}.radio-frame{min-height:390px;padding:18px}header{padding:28px 4px 18px}}
      `}</style>
    </main>
  );
}
