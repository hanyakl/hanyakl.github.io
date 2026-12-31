"use client";

import ReliableRadioPlayer from "../radio-player";

export default function QuranRadioPage() {
  return (
    <main className="content-shell radio-page" dir="rtl">
      <a className="back-link" href="/">← الرئيسية</a>
      <p className="eyebrow">RADIO · LIVE</p>
      <h1>إذاعة رسالة خير</h1>
      <p className="lead">اختر إذاعتك المفضلة واستمع مباشرةً من مشغل رسالة خير.</p>
      <ReliableRadioPlayer />
      <footer className="footer">
        <a href="/">رسالة خير</a>
        <span>نورٌ يُهدى وأثرٌ يبقى</span>
      </footer>
    </main>
  );
}
