"use client";
import {useMemo,useState} from "react";
import Link from "next/link";
import {articles} from "../../content/articles";
export default function ArticleList(){
 const [query,setQuery]=useState(""); const [category,setCategory]=useState("الكل");
 const categories=["الكل",...Array.from(new Set(articles.map(a=>a.category)))];
 const visible=useMemo(()=>articles.filter(a=>(category==="الكل"||a.category===category)&&(!query||[a.title,a.excerpt,a.category].join(" ").includes(query))),[query,category]);
 return <><div className="article-tools"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث في مقالاتي…" aria-label="ابحث في المقالات"/><div>{categories.map(c=><button key={c} className={category===c?"active":""} onClick={()=>setCategory(c)}>{c}</button>)}</div></div><div className="article-list">{visible.map(a=><article key={a.slug}><div className="meta">{a.category} <i>•</i> {a.date}</div><h2>{a.title}</h2><p className="excerpt">{a.excerpt}</p><footer><span>بقلمي · Hany Akl</span><Link href={"/articles/"+a.slug}>اقرأ المقال ←</Link></footer></article>)}</div>{visible.length===0&&<p className="note">لا توجد مقالات مطابقة لبحثك.</p>}</>;
}
