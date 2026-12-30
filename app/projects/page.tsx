import Link from "next/link";
import { LibraryHeader, LibraryFooter } from "../library/library-brand";
import "./projects.css";

const projects = [
  { no:"01", title:"موسوعة القرآن الكريم", desc:"الوصول إلى القرآن الكريم والتفسير وعلومه ضمن مسارات واضحة.", links:[["القرآن الكريم","/library/quran"],["التفسير","/library/tafsir"]], state:"متاح" },
  { no:"02", title:"موسوعة الحديث الشريف", desc:"قراءة وبحث في كتب الحديث مع إظهار المرجع وبيانات الرواية المتاحة من المصدر.", links:[["افتح موسوعة الحديث","/library/hadith"]], state:"متاح" },
  { no:"03", title:"موسوعة السيرة والقصص", desc:"مسارات للتعرّف إلى السيرة النبوية وقصص الأنبياء.", links:[["السيرة النبوية","/library/seerah"],["قصص الأنبياء","/library/prophets"]], state:"متاح" },
  { no:"04", title:"موسوعة الذكر والعبادة", desc:"الأذكار والعبادات اليومية ومواقيت الصلاة.", links:[["الأذكار","/library/adhkar"],["مواقيت الصلاة","/prayer-times"]], state:"متاح" },
  { no:"05", title:"أكاديمية رسالة خير", desc:"مسارات تعليمية متدرجة واختبارات تقيس الفهم وتتابع التقدم.", links:[], state:"قيد البناء" },
  { no:"06", title:"موسوعة الفقه والعقيدة", desc:"أبواب علمية مرتبة، مع توثيق المصادر ونسبة الأقوال إلى أصحابها.", links:[], state:"قيد البناء" },
  { no:"07", title:"مركز البحث والفهرسة", desc:"بحث موحد وفهارس موضوعية تربط المواد بمصادرها وتقلل التكرار.", links:[], state:"قيد البناء" },
  { no:"08", title:"المقالات والمعرفة النافعة", desc:"مقالات ومواد معرفية منظمة قابلة للقراءة والمشاركة.", links:[["مقالات اليوم","/daily-articles"],["المكتبة الإسلامية","/library"]], state:"متاح" }
];

export const metadata = {
  title: "مشاريع وموسوعات رسالة خير",
  description: "بوابة المشاريع العلمية والتعليمية في منصة رسالة خير."
};

export default function ProjectsPage() {
  return <main className="rk-projects" dir="rtl"><div className="rk-projects-wrap">
    <LibraryHeader />
    <header className="rk-projects-hero">
      <span className="rk-projects-kicker">المعرفة الموثقة · التعليم · الأثر</span>
      <h1>مشاريع رسالة خير</h1>
      <p>بوابة واحدة لموسوعات ومشاريع مستقلة؛ لكل مشروع موضوعه ومساره ومصادره، وتتوسع المنصة تدريجيًا دون ادعاء اكتمال ما يزال قيد البناء.</p>
      <div className="rk-projects-rule">✦ ━━━━━━━━━ ✦</div>
    </header>
    <section className="rk-projects-grid" aria-label="قائمة المشاريع">
      {projects.map(p=><article className="rk-project-card" key={p.no}>
        <div className="rk-project-top"><span>{p.no}</span><small className={p.state==="متاح"?"is-live":"is-building"}>{p.state}</small></div>
        <h2>{p.title}</h2><p>{p.desc}</p>
        {p.links.length>0?<nav aria-label={"روابط "+p.title}>{p.links.map(([label,href])=><Link href={href} key={href}>{label}<span> ←</span></Link>)}</nav>:<div className="rk-project-note">يُستكمل بمراجع علمية موثوقة وتوثيق واضح.</div>}
      </article>)}
    </section>
    <aside className="rk-projects-principle"><b>ميثاق العمل العلمي</b><p>لا يُنشر حديث أو حكم أو معلومة علمية بلا مصدر يمكن الرجوع إليه. وعند غياب التوثيق نصرّح بذلك بدل التخمين، ولا نعلن اكتمال موسوعة قبل اكتمال محتواها ومراجعها.</p></aside>
    <div className="rk-projects-back"><Link href="/">العودة إلى الصفحة الرئيسية ←</Link></div>
    <LibraryFooter />
  </div></main>;
}
