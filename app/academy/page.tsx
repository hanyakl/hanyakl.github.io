import type { Metadata } from "next";
import Academy from "./academy-client";
import "./academy.css";

export const metadata: Metadata = {
  title: "أكاديمية رسالة خير | تعلم وتدبر",
  description: "مسارات تعليمية في القرآن الكريم وعلومه والحديث والسيرة والعقيدة والأخلاق، مع اختبارات ومتابعة التقدم.",
  robots: { index: true, follow: true }
};

export default function AcademyPage() {
  return <Academy />;
}
