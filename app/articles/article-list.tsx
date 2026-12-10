"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { getSupabaseBrowserClient } from "../../lib/supabase/browser";

type PublishedArticle = {
  slug: string;
  kind: string;
  title_ar: string;
  summary_ar: string | null;
  published_at: string | null;
};

const kindLabels: Record<string, string> = {
  article: "مقال",
  page: "صفحة",
  quran_reference: "القرآن الكريم",
  hadith: "الحديث الشريف",
  dua: "دعاء",
  audio: "صوتيات",
  video: "مرئيات",
  initiative: "مبادرات خير"
};

export default function ArticleList() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("الكل");
  const [articles, setArticles] = useState<PublishedArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [connectionMessage, setConnectionMessage] = useState("");

  useEffect(() => {
    let active = true;

    async function loadPublishedArticles() {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        if (active) {
          setConnectionMessage("إعدادات قاعدة البيانات غير مكتملة في هذه النسخة.");
          setLoading(false);
        }
        return;
      }

      const { data, error } = await supabase
        .from("content_entries")
        .select("slug,kind,title_ar,summary_ar,published_at")
        .eq("status", "published")
        .eq("kind", "article")
        .order("published_at", { ascending: false });

      if (!active) return;
      if (error) {
        setConnectionMessage("تعذر تحميل المقالات حاليًا. يرجى المحاولة لاحقًا.");
      } else {
        setArticles((data ?? []) as PublishedArticle[]);
      }
      setLoading(false);
    }

    void loadPublishedArticles();
    return () => { active = false; };
  }, []);

  const categories = useMemo(
    () => ["الكل", ...Array.from(new Set(articles.map((a) => kindLabels[a.kind] ?? a.kind)))],
    [articles]
  );

  const visible = useMemo(() => articles.filter((article) => {
    const label = kindLabels[article.kind] ?? article.kind;
    const matchesCategory = category === "الكل" || label === category;
    const matchesQuery = !query || [article.title_ar, article.summary_ar ?? "", label].join(" ").includes(query);
    return matchesCategory && matchesQuery;
  }), [articles, category, query]);

  if (loading) return <p className="note" role="status">جارٍ تحميل المقالات المنشورة…</p>;

  return (
    <>
      <div className="article-tools">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث في مقالاتي…" aria-label="ابحث في المقالات" />
        <div>{categories.map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div>
      </div>
      {connectionMessage && <p className="note" role="status">{connectionMessage}</p>}
      {!connectionMessage && visible.length > 0 && (
        <div className="article-list">
          {visible.map((article) => (
            <article key={article.slug}>
              <div className="meta">{kindLabels[article.kind] ?? article.kind} <i>•</i> {article.published_at ? new Date(article.published_at).toLocaleDateString("ar") : "منشور"}</div>
              <h2>{article.title_ar}</h2>
              <p className="excerpt">{article.summary_ar ?? ""}</p>
              <footer><span>بقلمي · Hany Akl</span><Link href={"/articles/" + encodeURIComponent(article.slug)}>اقرأ المقال ←</Link></footer>
            </article>
          ))}
        </div>
      )}
      {!connectionMessage && visible.length === 0 && <p className="note">لا توجد مقالات منشورة بعد. ستظهر هنا بعد اعتمادها ونشرها من لوحة الإدارة.</p>}
    </>
  );
}
