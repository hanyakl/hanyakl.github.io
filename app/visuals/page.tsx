import type { Metadata } from "next";
import VisualsClient from "./visuals-client";
import "./visuals.css";

export const metadata: Metadata = {
  title: "المرئيات | رسالة خير",
  description: "مكتبة مرئية للسيرة النبوية والوثائقيات والمحاضرات والدروس النافعة، مع مصادر واضحة ومشغل داخلي للمحتوى القابل للتضمين.",
  robots: { index: true, follow: true }
};

export default function VisualsPage() {
  return <VisualsClient />;
}
