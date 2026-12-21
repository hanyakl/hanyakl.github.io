"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ShareActions from "../library/share-actions";
import { getSupabaseBrowserClient } from "../../lib/supabase/browser";
import { articles as localArticles } from "../../content/articles";

type PublishedArticle = {
  slug: string;
  kind: string;
  title_ar: string;
  summary_ar: string | null;
  published_at: string | null;
  editorial?: boolean;
  href?: string;
  category?: string;
  jordan_date?: string;
  edition?: "morning" | "evening";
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
  const [articles, setArticles] = useState<PublishedArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [connectionMessage, setConnectionMessage] = useState("");
  const [refreshTick, setRefreshTick] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    async function loadPublishedArticles() {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        if (active) { setArticles(editorialArticles); setConnectionMessage("قاعدة البيانات غير متاحة حاليًا؛ تظهر المواد الافتتاحية فقط."); setLoading(false); }
        return;
      }
      const today = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Amman", year: "numeric", month: "2-digit", day: "2-digit"
      }).format(new Date());
      const cutoff = new Date(Date.parse(today + "T00:00:00.000Z") - 29 * 86400000).toISOString().slice(0, 10);
      const [publishedResult, dailyResult] = await Promise.all([
        supabase.from("content_entries")
          .select("slug,kind,title_ar,summary_ar,published_at")
          .eq("status", "published").eq("kind", "article")
          .order("published_at", { ascending: false }),
        supabase.from("daily_editorial_entries")
          .select("id,jordan_date,edition,position,category,title,body,created_at")
          .gte("jordan_date", cutoff)
          .order("jordan_date", { ascending: false })
          .order("edition", { ascending: false })
          .order("position", { ascending: true })
      ]);
      if (!active) return;
      if (publishedResult.error && dailyResult.error) {
        setArticles(editorialArticles);
        setConnectionMessage("تعذر تحديث أرشيف المقالات. أعد المحاولة بعد قليل.");
        setLoading(false);
        return;
      }
      const published = (publishedResult.data ?? []) as PublishedArticle[];
      const daily = (dailyResult.data ?? []).map((item: {
        id: string; jordan_date: string; edition: "morning" | "evening";
        category: string; title: string; body: string; created_at: string;
      }): PublishedArticle => ({
        slug: "daily-" + item.id,
        kind: "article",
        title_ar: item.title,
        summary_ar: item.body,
        published_at: item.created_at,
        editorial: true,
        category: item.category,
        jordan_date: item.jordan_date,
        edition: item.edition,
        href: "/daily-articles?date=" + item.jordan_date + "&edition=" + item.edition
      }));
      const combined = [...daily, ...published].sort((a, b) =>
        (b.published_at ?? "").localeCompare(a.published_at ?? "")
      );
      setArticles(combined.length ? combined : editorialArticles);
      setConnectionMessage(combined.length
        ? "يعرض الأرشيف المقالات المنشورة ومواد الإصدارات اليومية خلال آخر 30 يومًا."
        : "لا توجد مقالات منشورة أو إصدارات يومية خلال آخر 30 يومًا؛ تظهر المواد الافتتاحية للمراجعة.");
      setLoading(false);
    }
    void loadPublishedArticles().catch(() => { if (active) { setArticles(editorialArticles); setConnectionMessage("تعذر تحديث أرشيف المقالات. أعد المحاولة بعد قليل."); setLoading(false); } });
    return () => { active = false; };
  }, [refreshTick]);

  useEffect(() => {
    const refresh = () => setRefreshTick(value => value + 1);
    const timer = window.setInterval(refresh, 5 * 60 * 1000);
    window.addEventListener("focus", refresh);
    return () => { window.clearInterval(timer); window.removeEventListener("focus", refresh); };
  }, []);

  const categories = useMemo(
    () => ["الكل", ...Array.from(new Set(articles.map((a) => a.category ?? kindLabels[a.kind] ?? a.kind)))],
    [articles]
  );
  const visible = useMemo(() => articles.filter((article) => {
    const label = article.category ?? kindLabels[article.kind] ?? article.kind;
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
      {connectionMessage && <p className="note" role="status">{connectionMessage}</p>}
      {loading && <p className="note" role="status">جارٍ تحديث المقالات والإصدارات اليومية…</p>}
      {!loading && visible.length > 0 && (
        <div className="article-list">
          {visible.map((article) => (
            <article key={article.slug}>
              <div className="meta">{article.jordan_date ? (article.edition === "morning" ? "الإصدار الصباحي" : "الإصدار المسائي") + " · " + article.jordan_date : article.editorial ? "مادة افتتاحية للمراجعة" : kindLabels[article.kind] ?? article.kind} <i>•</i> {article.category ?? (article.published_at ? new Date(article.published_at).toLocaleDateString("ar") : "منشور")}</div>
              <h2>{article.title_ar}</h2>
              <p className="excerpt">{article.summary_ar ?? ""}</p>
              <footer><span>رسالة خير</span><Link href={article.href ?? ("/articles/" + encodeURIComponent(article.slug))}>اقرأ المقال ←</Link></footer><ShareActions title={article.title_ar} text={article.summary_ar ?? article.title_ar} url={article.href ?? ("/articles/" + encodeURIComponent(article.slug))} compact />
            </article>
          ))}
        </div>
      )}
      {!loading && visible.length === 0 && <p className="note">لا توجد نتائج مطابقة لبحثك.</p>}
    </>
  );
}
