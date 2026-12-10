import Link from "next/link";
import {notFound} from "next/navigation";
import {articles} from "../../../content/articles";
import "../articles.css";
export function generateStaticParams(){return articles.map(a=>({slug:a.slug}));}
export default async function ArticleDetail({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const article=articles.find(a=>a.slug===slug); if(!article) notFound();
 return <main className="ha-articles-page" dir="rtl"><header><Link href="/" className="brand">✦ HANY AKL <small>هاني عقل</small></Link><Link href="/articles">كل المقالات ←</Link></header>
 <article className="article-detail"><div className="meta">{article.category} <i>•</i> {article.date}</div><h1>{article.title}</h1><p className="detail-excerpt">{article.excerpt}</p><div className="body">{article.body.map((p,i)=><p key={i}>{p}</p>)}</div><footer>بقلمي <strong>Hany Akl | هاني عقل</strong></footer><p className="note">حالة المحتوى: مسودة للمراجعة قبل النشر.</p><Link className="back-articles" href="/articles">← العودة إلى المقالات</Link></article>
 </main>;
}