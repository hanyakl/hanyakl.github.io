import PrayerTools from "../prayer-tools";

export default function PrayerTimesPage() {
  return (
    <main dir="rtl" style={{ minHeight: "100vh", background: "#080907", color: "#f7f0e4", padding: "28px 0 60px" }}>
      <header style={{ width: "92%", maxWidth: 1240, margin: "0 auto 28px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, borderBottom: "1px solid #806335", paddingBottom: 18 }}>
        <a href="/" style={{ color: "#f0d69a", fontFamily: "Amiri,serif", fontSize: 25, textDecoration: "none" }}>رسالة خير</a>
        <a href="/" style={{ color: "#e8c77f", textDecoration: "none", fontSize: 14 }}>العودة للرئيسية ←</a>
      </header>
      <PrayerTools />
    </main>
  );
}
