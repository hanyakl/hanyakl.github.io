import Link from "next/link";
import ArticleList from "./article-list";
import "./articles.css";
import "./daily-archive.css";
export const metadata={title:"مقالات بقلمي | رسالة خير",description:"مقالات وتأملات يومية بقلم هاني عقل."};
export default function ArticlesPage(){return <main className="ha-articles-page" dir="rtl">
<header><Link href="/" className="brand">✦ رسالة خير <small>هاني عقل</small></Link><div className="article-header-links"><Link href="/daily-articles">مقالات اليوم · إصدار صباحي ومسائي ←</Link><Link href="/">العودة للرئيسية ←</Link></div></header>
<section className="intro"><span>FROM MY PEN · من قلمي</span><h1>مساحة للكلمة الطيبة والفكرة</h1><p>مقالات وتأملات في الإيمان والحياة والإنسان والمجتمع والوعي.</p><b>بقلمي · هاني عقل</b></section>
<ArticleList/>
<p className="note">تظهر منشورات اليوم في أعلى الأرشيف عند توفرها؛ أما المواد الافتتاحية أدناه فهي للقراءة والمراجعة.</p>
</main>}
