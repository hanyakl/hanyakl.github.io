"use client";

import { useEffect, useMemo, useState } from "react";
import { TV_CHANNELS, loadTVChannels, type TVChannel } from "../tv-channels";

export default function TVPage() {
  const [channels, setChannels] = useState<TVChannel[]>(TV_CHANNELS);
  const [selectedId, setSelectedId] = useState(TV_CHANNELS[0].id);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("يتم تجهيز قائمة القنوات…");
  const selected = channels.find((channel) => channel.id === selectedId) ?? channels[0];
  const filtered = useMemo(() => channels.filter((channel) =>
    [channel.name, channel.country, channel.language, channel.category].join(" ").toLowerCase().includes(query.toLowerCase())
  ), [channels, query]);

  useEffect(() => {
    let active = true;
    loadTVChannels().then((items) => {
      if (!active) return;
      setChannels(items);
      setSelectedId((current) => items.some((item) => item.id === current) ? current : items[0]?.id ?? "");
      setNotice("تم تحميل القنوات المتاحة من المصادر المضافة.");
    }).catch(() => {
      if (active) setNotice("تعذر تحديث القائمة الآن؛ تظهر القنوات الأساسية المحفوظة.");
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  return (
    <main className="content-shell radio-page" dir="rtl">
      <a className="back-link" href="/">← الرئيسية</a>
      <p className="eyebrow">RESALAT KHAIR · ISLAMIC TV</p>
      <h1>تلفزيون رسالة خير</h1>
      <p className="lead">قنوات إسلامية عربية وعالمية من صفحات البث الرسمية ومصادرها الأصلية.</p>
      <section style={{background:"#111",border:"1px solid #80652e",borderRadius:20,padding:16,margin:"24px 0"}}>
        <div style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap",alignItems:"center",marginBottom:14}}>
          <div><span className="eyebrow">يُعرض الآن</span><h2 style={{margin:"6px 0",color:"#e7c77b"}}>{selected?.name ?? "اختر قناة"}</h2><small style={{color:"#bbb"}}>{selected?.provider} · {selected?.language}</small></div>
          <span style={{color:"#d7b96d",fontSize:13}}>قنوات موثقة المصدر</span>
        </div>
        {selected?.embedUrl ? (
          <div style={{position:"relative",width:"100%",aspectRatio:"16/9",background:"#000",borderRadius:14,overflow:"hidden"}}>
            <iframe key={selected.id} src={selected.embedUrl} title={selected.name} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" style={{position:"absolute",inset:0,width:"100%",height:"100%",border:0}} />
          </div>
        ) : (
          <div style={{background:"#080808",borderRadius:14,minHeight:190,display:"grid",placeItems:"center",padding:24,textAlign:"center"}}>
            <div><div style={{fontSize:42,color:"#d7b96d",marginBottom:10}}>▶</div><b style={{color:"#f4e5bd"}}>البث الرسمي لهذه القناة</b><p style={{color:"#bbb",fontSize:13,lineHeight:1.8}}>{selected?.note ?? "افتح البث من الموقع الرسمي للقناة."}</p><a href={selected?.watchUrl} target="_blank" rel="noreferrer" style={{display:"inline-block",marginTop:8,padding:"11px 22px",borderRadius:30,background:"#c6a45a",color:"#17120a",fontWeight:700}}>مشاهدة القناة مباشرة ↗</a></div>
          </div>
        )}
        {selected?.embedUrl && <div style={{display:"flex",justifyContent:"flex-end",marginTop:10}}><a href={selected.watchUrl} target="_blank" rel="noreferrer" style={{color:"#d7b96d",fontSize:13}}>فتح البث الرسمي ↗</a></div>}
      </section>
      <section style={{marginTop:28}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap"}}>
          <h2 style={{color:"#e7c77b",margin:0}}>دليل القنوات</h2><span style={{color:"#bbb",fontSize:13}}>{channels.length} قناة في القائمة</span>
        </div>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث باسم القناة أو الدولة أو اللغة…" aria-label="البحث في القنوات" style={{width:"100%",margin:"14px 0",padding:13,borderRadius:12,border:"1px solid #65532e",background:"#151515",color:"#fff"}} />
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:12}}>
          {filtered.map((channel) => (
            <button key={channel.id} type="button" onClick={() => setSelectedId(channel.id)} aria-pressed={selectedId === channel.id} style={{textAlign:"right",padding:15,borderRadius:14,border:selectedId===channel.id?"1px solid #d7b96d":"1px solid #39332a",background:selectedId===channel.id?"#292216":"#141414",color:"#fff",cursor:"pointer"}}>
              <b style={{display:"block",color:"#ead39a",marginBottom:7}}>{channel.name}</b>
              <small style={{display:"block",color:"#bbb",lineHeight:1.8}}>{channel.country} · {channel.language}</small>
              <small style={{display:"block",color:"#a99a79",marginTop:5}}>{channel.category}</small>
            </button>
          ))}
        </div>
        {!filtered.length && <p style={{color:"#bbb"}}>لا توجد قناة تطابق البحث.</p>}
      </section>
      <p role="status" aria-live="polite" style={{color:"#aaa",fontSize:13,marginTop:20}}>{loading ? "جارٍ تحديث القنوات…" : notice}</p>
      <p style={{color:"#888",fontSize:12,lineHeight:1.9}}>تنبيه: إدراج القناة لا يعني ضمان استمرار بثها في كل بلد أو متصفح. بعض الجهات تسمح بالمشاهدة عبر موقعها الرسمي فقط، وقد تمنع تضمين الفيديو داخل المنصات الأخرى. لم ندرج روابط بث مجهولة أو مقرصنة.</p>
      <footer className="footer"><a href="/">رسالة خير</a><span>نورٌ يُهدى وأثرٌ يبقى</span></footer>
    </main>
  );
}
