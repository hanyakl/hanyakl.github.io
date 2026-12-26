"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ShareActions from "../library/share-actions";
import SacredText from "../sacred-text";
import { getSupabaseBrowserClient } from "../../lib/supabase/browser";
import { articles as localArticles } from "../../content/articles";

type PublishedArticle = {
  slug: string;
  kind: string;
  title_ar: string;
  summary_ar: string | null;
  published_at: string | null;
  editorial?: boolean;
};

type DailyArticle = {
  id: string;
  edition: "morning" | "evening";
  category: string;
  title: string;
  body: string;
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

const editorialArticles: PublishedArticle[] = localArticles.map((article) => ({
  slug: article.slug,
  kind: "article",
  title_ar: article.title,
  summary_ar: article.excerpt,
  published_at: null,
  editorial: true
}));

export default function ArticleList() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("الكل");
  const [articles, setArticles] = useState<PublishedArticle[]>(editorialArticles);
  const [dailyArticles, setDailyArticles] = useState<DailyArticle[]>([]);
  const [connectionMessage, setConnectionMessage] = useState("");

  useEffect(() => {
    let active = true;
    async function loadPublishedArticles() {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        if (active) setConnectionMessage("هذه مواد افتتاحية للقراءة والمراجعة. سيظهر المحتوى المنشور من لوحة الإدارة بعد تفعيل قاعدة البيانات.");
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
        setConnectionMessage("تعذر جلب المقالات المنشورة حاليًا؛ أبقينا المواد الافتتاحية ظاهرة بدل إخفاء الصفحة.");
      } else if (data?.length) {
        setArticles(data as PublishedArticle[]);
      } else {
        setConnectionMessage("لا توجد مقالات منشورة من لوحة الإدارة بعد؛ المعروض أدناه مواد افتتاحية قابلة للمراجعة.");
      }
    }
    void loadPublishedArticles();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;
    async function loadDailyArticles() {
      try {
        const editions = await Promise.all((["morning", "evening"] as const).map(async (edition) => {
          const response = await fetch(`/api/daily-articles?edition=${edition}`, { cache: "no-store" });
          if (!response.ok) return [];
          const data = await response.json();
          return (data.articles ?? []).map((article: Omit<DailyArticle, "edition">) => ({ ...article, edition }));
        }));
        if (active) setDailyArticles(editions.flat());
      } catch {
        if (active) setDailyArticles([]);
      }
    }
    void loadDailyArticles();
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

  return (
    <>
      <div className="article-tools">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث في مقالاتي…" aria-label="ابحث في المقالات" />
        <div>{categories.map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div>
      </div>
      {dailyArticles.length > 0 && (
        <>
          <div className="daily-archive-heading"><h2>منشورات اليوم</h2><Link href="/daily-articles">عرض إصدارَي الصباح والمساء ←</Link></div>
          <div className="article-list daily-archive-list">
            {dailyArticles.map((article) => (
              <article key={article.id}>
                <div className="meta">{article.edition === "morning" ? "الإصدار الصباحي" : "الإصدار المسائي"} <i>•</i> {article.category}</div>
                <h2>{article.title}</h2>
                <p className="excerpt"><SacredText text={article.body}/></p>
                <footer><span>رسالة خير · هاني عقل</span><Link href="/daily-articles">عرض مقالات اليوم ←</Link></footer>
                <ShareActions title={article.title} text={article.body} url="/daily-articles" compact />
              </article>
            ))}
          </div>
        </>
      )}
      {connectionMessage && <p className="note" role="status">{connectionMessage}</p>}
      {visible.length > 0 && (
        <div className="article-list">
          {visible.map((article) => (
            <article key={article.slug}>
              <div className="meta">{article.editorial ? "مادة افتتاحية للمراجعة" : kindLabels[article.kind] ?? article.kind} <i>•</i> {article.editorial ? "قراءة أولية" : article.published_at ? new Date(article.published_at).toLocaleDateString("ar") : "منشور"}</div>
              <h2>{article.title_ar}</h2>
              <p className="excerpt"><SacredText text={article.summary_ar ?? ""}/></p>
              <footer><span>رسالة خير</span><Link href={"/articles/" + encodeURIComponent(article.slug)}>اقرأ المقال ←</Link></footer><ShareActions title={article.title_ar} text={article.summary_ar ?? article.title_ar} url={"/articles/" + encodeURIComponent(article.slug)} compact />
            </article>
          ))}
        </div>
      )}
      {visible.length === 0 && <p className="note">لا توجد نتائج مطابقة لبحثك.</p>}
    </>
  );
}
