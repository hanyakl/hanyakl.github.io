"use client";

import { useRouter } from "next/navigation";

export default function GlobalAudioControl() {
  const router = useRouter();
  return (
    <div className="rk-global-audio" dir="rtl">
      <button
        type="button"
        className="rk-global-audio-fab"
        onClick={() => router.push("/radio")}
        aria-label="فتح الإذاعة"
      >
        <span className="dot" />
        <span aria-hidden="true">♫</span>
        <b>الراديو</b>
        <span className="chevron">⌃</span>
      </button>
    </div>
  );
}
