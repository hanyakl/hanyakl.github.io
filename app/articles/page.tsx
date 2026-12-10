import Link from "next/link";
import ArticleList from "./article-list";
import "./articles.css";
export const metadata={title:"مقالات بقلمي | رسالة خير",description:"مقالات وتأملات يومية بقلم هاني عقل."};
export default function ArticlesPage(){return <main className="ha-articles-page" dir="rtl">
<header><Link href="/" className="brand">✦ HANY AKL <small>هاني عقل</small></Link><Link href="/">العودة للرئيسية ←</Link></header>
<section className="intro"><span>FROM MY PEN · من قلمي</span><h1>مساحة للكلمة الطيبة والفكرة</h1><p>مقالات وتأملات في الإيمان والحياة والإنسان والمجتمع والوعي.</p><b>بقلمي · هاني عقل</b></section>
<ArticleList/>
<p className="note">المقالات المعروضة هنا مسودات افتتاحية للمراجعة، وليست منشورات نهائية معتمدة بعد.</p>
</main>}