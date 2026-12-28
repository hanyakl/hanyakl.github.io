import type { Metadata } from "next";
import MediaLab from "./media-lab-client";
import "./media-lab.css";

export const metadata: Metadata = {
  title: "مختبر المكتبة المرئية | رسالة خير",
  description: "صفحة تجريبية مستقلة لاختبار مصادر الأفلام والمواد المرئية قبل إضافتها إلى رسالة خير.",
  robots: { index: false, follow: false }
};

export default function MediaLabPage() {
  return <MediaLab />;
}
