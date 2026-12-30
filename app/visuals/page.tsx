import Link from "next/link";
import { LibraryHeader, LibraryFooter } from "../library/library-brand";
import "./visuals.css";

const collections = [
  { title: "القرآن الكريم والتلاوات", description: "انتقل إلى المصحف ومحتوى القرآن داخل المكتبة.", href: "/library/quran", icon: "۞" },
  { title: "السيرة النبوية", description: "مواد السيرة مرتبة ضمن مكتبة السيرة.", href: "/library/seerah", icon: "☪" },
  { title: "قصص الأنبياء", description: "قصص الأنبياء ومحتواها التعليمي.", href: "/library/prophets", icon: "◈" },
  { title: "المكتبة الإسلامية", description: "تصفح أبواب المكتبة ومصادرها.", href: "/library", icon: "▤" }
];

export const metadata = {
  title: "المرئيات | رسالة خير",
  description: "بوابة المرئيات والمحتوى التعليمي في منصة رسالة خير."
};

export default function VisualsPage() {
  return <main className="rk-visuals" dir="rtl"><div className="rk-visuals-wrap">
    <LibraryHeader />
    <header className="rk-visuals-hero"><span>رسالة خير · المرئيات</span><h1>مرئيات نافعة</h1><p>بوابة تجمع مسارات المحتوى التعليمي والديني داخل المنصة. نعرض الروابط المتاحة فعليًا، ولا نضع مشغلات أو مواد وهمية.</p></header>
    <section className="rk-visuals-grid" aria-label="مجموعات المرئيات">
      {collections.map(item=><Link className="rk-visual-card" href={item.href} key={item.href}><span aria-hidden="true">{item.icon}</span><div><h2>{item.title}</h2><p>{item.description}</p><b>استكشف القسم ←</b></div></Link>)}
    </section>
    <p className="rk-visuals-note">مكتبة الفيديو المستقلة قيد التجهيز؛ ستُضاف إليها مواد قابلة للتشغيل من مصادر تتيح العرض والتضمين قانونيًا، بعد التحقق من كل رابط.</p>
    <div className="rk-visuals-back"><Link href="/">العودة إلى الرئيسية ←</Link></div>
    <LibraryFooter />
  </div></main>;
}
