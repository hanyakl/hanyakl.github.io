"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "../../lib/supabase/browser";

type Entry = {
  id: string;
  slug: string;
  kind: string;
  status: string;
  title_ar: string;
  summary_ar: string | null;
  body_ar: string | null;
  updated_at: string;
  published_at: string | null;
  scheduled_at: string | null;
};

const statusLabels: Record<string, string> = {
  draft: "مسودة",
  in_review: "قيد المراجعة",
  approved: "معتمد",
  scheduled: "مجدول",
  published: "منشور",
  archived: "مؤرشف"
};

export default function AdminDashboard() {
  const supabase = getSupabaseBrowserClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [recoveryBusy, setRecoveryBusy] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [summary, setSummary] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState("draft");
  const [editingPublishedAt, setEditingPublishedAt] = useState<string | null>(null);
  const [scheduledAt, setScheduledAt] = useState("");

  const loadEntries = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase.from("content_entries")
      .select("id,slug,kind,status,title_ar,summary_ar,body_ar,updated_at,published_at,scheduled_at")
      .order("updated_at", { ascending: false });
    if (error) setMessage("تعذر تحميل المحتوى: " + error.message);
    else setEntries((data ?? []) as Entry[]);
  }, [supabase]);

  const verifySession = useCallback(async () => {
    if (!supabase) { setMessage("إعدادات قاعدة البيانات غير موجودة."); setLoading(false); return; }
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) { setLoading(false); return; }
    const { data: roleRow, error } = await supabase.from("user_roles")
      .select("role").eq("user_id", session.user.id).maybeSingle();
    if (error || !roleRow || !["admin", "editor"].includes(roleRow.role)) {
      await supabase.auth.signOut();
      setMessage("هذا الحساب لا يملك صلاحية إدارة المحتوى.");
      setLoading(false);
      return;
    }
    setUserId(session.user.id);
    setRole(roleRow.role);
    await loadEntries();
    setLoading(false);
  }, [supabase, loadEntries]);

  useEffect(() => { void verifySession(); }, [verifySession]);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true); setMessage("");
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.user) {
      setMessage(error?.message ?? "تعذر تسجيل الدخول.");
      setBusy(false);
      return;
    }
    const { data: roleRow, error: roleError } = await supabase.from("user_roles")
      .select("role").eq("user_id", data.user.id).maybeSingle();
    if (roleError || !roleRow || !["admin", "editor"].includes(roleRow.role)) {
      await supabase.auth.signOut();
      setMessage("تم التحقق من الحساب، لكنه غير مخوّل لإدارة المنصة.");
      setBusy(false);
      return;
    }
    setUserId(data.user.id); setRole(roleRow.role);
    await loadEntries();
    setBusy(false);
  }

  async function sendPasswordReset() {
    if (!supabase) { setMessage("إعدادات قاعدة البيانات غير موجودة."); return; }
    if (!email.trim()) { setMessage("اكتب بريد الحساب أولًا ثم اضغط نسيت كلمة المرور."); return; }
    setRecoveryBusy(true); setMessage("");
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/admin/update-password`
    });
    setMessage(error
      ? "تعذر إرسال رابط الاستعادة: " + error.message
      : "إذا كان البريد مسجلًا، فسيصلك رابط استعادة كلمة المرور. افحص الوارد والرسائل غير المرغوب فيها.");
    setRecoveryBusy(false);
  }

  function startNew() {
    setEditingId(null); setTitle(""); setSlug(""); setSummary(""); setBody(""); setStatus("draft"); setEditingPublishedAt(null); setScheduledAt("");
    setMessage("");
  }

  function startEdit(entry: Entry) {
    setEditingId(entry.id); setTitle(entry.title_ar); setSlug(entry.slug);
    setSummary(entry.summary_ar ?? ""); setBody(entry.body_ar ?? ""); setStatus(entry.status); setEditingPublishedAt(entry.published_at); setScheduledAt(entry.status === "scheduled" && entry.scheduled_at ? new Date(entry.scheduled_at).toISOString().slice(0,16) : "");
    setMessage("");
  }

  async function saveEntry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase || !userId) return;
    setBusy(true); setMessage("");
    const payload = {
      slug: slug.trim(),
      kind: "article",
      title_ar: title.trim(),
      summary_ar: summary.trim() || null,
      body_ar: body.trim(),
      status,
      author_id: userId,
      scheduled_at: status === "scheduled" && scheduledAt ? new Date(scheduledAt).toISOString() : null,
      published_at: status === "published" ? (editingPublishedAt ?? new Date().toISOString()) : null,
      updated_at: new Date().toISOString()
    };
    const result = editingId
      ? await supabase.from("content_entries").update(payload).eq("id", editingId)
      : await supabase.from("content_entries").insert(payload);
    if (result.error) setMessage("لم يتم الحفظ: " + result.error.message);
    else { setMessage("تم حفظ المقال."); await loadEntries(); startNew(); }
    setBusy(false);
  }

  async function signOut() {
    if (supabase) await supabase.auth.signOut();
    setUserId(null); setRole(null); setEntries([]); setMessage("تم تسجيل الخروج.");
  }

  if (loading) return <main className="ha-admin" dir="rtl"><p>جارٍ التحقق من جلسة الإدارة…</p></main>;

  return (
    <main className="ha-admin" dir="rtl">
      <header className="ha-admin-head">
        <div><span>HANY AKL · هاني عقل</span><h1>إدارة رسالة خير</h1><p>لوحة تحرير المحتوى والنشر</p></div>
        {userId && <button className="ha-admin-ghost" onClick={signOut}>تسجيل الخروج</button>}
      </header>
      {message && <p className="ha-admin-message" role="status">{message}</p>}
      {!userId ? (
        <form className="ha-admin-login" onSubmit={signIn}>
          <h2>دخول المحررين والإدارة</h2>
          <p>الدخول متاح للحسابات التي مُنحت دور admin أو editor داخل قاعدة البيانات.</p>
          <label>البريد الإلكتروني<input type="email" autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} required /></label>
          <label>كلمة المرور<input type="password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} required /></label>
          <button disabled={busy}>{busy ? "جارٍ التحقق…" : "تسجيل الدخول"}</button>
          <button type="button" className="ha-admin-ghost" onClick={sendPasswordReset} disabled={recoveryBusy}>{recoveryBusy ? "جارٍ إرسال الرابط…" : "نسيت كلمة المرور؟ أرسل رابط استعادة"}</button>
        </form>
      ) : (
        <section className="ha-admin-workspace">
          <div className="ha-admin-toolbar"><div><h2>المحتوى</h2><p>صلاحيتك: {role === "admin" ? "مدير" : "محرر"}</p></div><button onClick={startNew}>＋ مقال جديد</button></div>
          <form className="ha-admin-editor" onSubmit={saveEntry}>
            <h3>{editingId ? "تعديل المقال" : "إنشاء مقال"}</h3>
            <label>عنوان المقال<input value={title} onChange={e => setTitle(e.target.value)} required maxLength={220} /></label>
            <label>الرابط المختصر (slug)<input value={slug} onChange={e => setSlug(e.target.value)} required pattern="[a-z0-9-]+" title="استخدم أحرفًا إنجليزية صغيرة وأرقامًا وشرطة فقط" /></label>
            <label>ملخص المقال<textarea value={summary} onChange={e => setSummary(e.target.value)} rows={2} /></label>
            <label>نص المقال<textarea value={body} onChange={e => setBody(e.target.value)} rows={9} required /></label>
            <label>حالة المقال<select value={status} onChange={e => setStatus(e.target.value)}><option value="draft">مسودة</option><option value="in_review">قيد المراجعة</option><option value="approved">معتمد</option><option value="scheduled">مجدول</option><option value="published">نشر الآن</option><option value="archived">أرشفة</option></select></label>{status === "scheduled" && <label>موعد النشر<input type="datetime-local" value={scheduledAt} onChange={e => setScheduledAt(e.target.value)} required /></label>}
            <div className="ha-admin-actions"><button disabled={busy}>{busy ? "جارٍ الحفظ…" : "حفظ المقال"}</button><button type="button" className="ha-admin-ghost" onClick={startNew}>إلغاء</button></div>
          </form>
          <div className="ha-admin-list"><h3>المقالات الحالية ({entries.length})</h3>{entries.map(entry => <article key={entry.id}><div><strong>{entry.title_ar}</strong><p>/{entry.slug} · {statusLabels[entry.status] ?? entry.status}</p></div><button onClick={() => startEdit(entry)}>تعديل</button></article>)}{entries.length === 0 && <p>لا توجد مقالات في قاعدة البيانات بعد.</p>}</div>
        </section>
      )}
    </main>
  );
}
