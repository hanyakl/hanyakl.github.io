import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { articles as localArticles } from "../../../content/articles";
import "../articles.css";

export const dynamic = "force-dynamic";

const kindLabels: Record<string, string> = {
  article: "مقال",
  quran_reference: "القرآن الكريم",
  hadith: "الحديث الشريف",
  dua: "دعاء",
  audio: "صوتيات",
  video: "مرئيات",
  initiative: "مبادرات خير"
};

export default async function ArticleDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const editorial = localArticles.find((item) => item.slug === slug);
  if (editorial) {
    return (
      <main className="ha-articles-page" dir="rtl">
        <header><Link href="/" className="brand">✦ رسالة خير <small>هاني عقل</small></Link><Link href="/articles">كل المقالات ←</Link></header>
        <article className="article-detail">
          <div className="meta">مادة افتتاحية <i>•</i> {editorial.category}</div>
          <h1>{editorial.title}</h1>
          <img className="article-detail-image" src={editorial.image} alt={editorial.title} /><p className="detail-excerpt">{editorial.excerpt}</p>
          <div className="body">{editorial.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
          <footer>مادة تحريرية افتتاحية <strong>Hany Akl | هاني عقل</strong></footer>
          <Link className="back-articles" href="/articles">← العودة إلى المقالات</Link>
        </article>
      </main>
    );
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) notFound();
  const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: article, error } = await supabase
    .from("content_entries")
    .select("slug,kind,title_ar,body_ar,summary_ar,published_at")
    .eq("slug", slug)
    .eq("kind", "article")
    .eq("status", "published")
    .maybeSingle();
  if (error || !article) notFound();
  const paragraphs = (article.body_ar ?? "").split(/\n{2,}/).map((part: string) => part.trim()).filter(Boolean);
  return (
    <main className="ha-articles-page" dir="rtl">
      <header><Link href="/" className="brand">✦ رسالة خير <small>هاني عقل</small></Link><Link href="/articles">كل المقالات ←</Link></header>
      <article className="article-detail">
        <div className="meta">{kindLabels[article.kind] ?? "مقال"} <i>•</i> {article.published_at ? new Date(article.published_at).toLocaleDateString("ar") : "منشور"}</div>
        <h1>{article.title_ar}</h1>\n        <img className="article-detail-image" src="https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=1400&q=85" alt={article.title_ar} />
        {article.summary_ar && <p className="detail-excerpt">{article.summary_ar}</p>}
        <div className="body">{paragraphs.map((paragraph: string, index: number) => <p key={index}>{paragraph}</p>)}</div>
        <footer>بقلمي <strong>Hany Akl | هاني عقل</strong></footer>
        <Link className="back-articles" href="/articles">← العودة إلى المقالات</Link>
      </article>
    </main>
  );
}
