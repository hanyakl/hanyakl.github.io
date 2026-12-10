"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "../../../lib/supabase/browser";

export default function UpdateAdminPasswordPage() {
  const supabase = getSupabaseBrowserClient();
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("جارٍ التحقق من رابط الاستعادة…");

  useEffect(() => {
    if (!supabase) {
      setMessage("إعدادات قاعدة البيانات غير مكتملة.");
      return;
    }
    let active = true;
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error || !data.session) {
        setMessage("رابط الاستعادة غير صالح أو انتهت صلاحيته. ارجع إلى صفحة الإدارة واطلب رابطًا جديدًا.");
      } else {
        setReady(true);
        setMessage("أدخل كلمة مرور جديدة لحساب الإدارة.");
      }
    });
    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      if (event === "PASSWORD_RECOVERY" && session) {
        setReady(true);
        setMessage("أدخل كلمة مرور جديدة لحساب الإدارة.");
      }
    });
    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, [supabase]);

  async function updatePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;
    if (password.length < 8) {
      setMessage("كلمة المرور يجب ألا تقل عن 8 أحرف.");
      return;
    }
    if (password !== confirm) {
      setMessage("كلمتا المرور غير متطابقتين.");
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      setMessage("تعذر تحديث كلمة المرور: " + error.message);
      setBusy(false);
      return;
    }
    setMessage("تم تحديث كلمة المرور. يمكنك الآن الدخول إلى لوحة الإدارة.");
    setBusy(false);
    window.setTimeout(() => router.replace("/admin"), 1200);
  }

  return (
    <main className="ha-admin" dir="rtl">
      <header className="ha-admin-head">
        <div><span>HANY AKL · هاني عقل</span><h1>استعادة كلمة المرور</h1><p>إدارة رسالة خير</p></div>
      </header>
      <section className="ha-admin-login">
        <h2>تعيين كلمة مرور جديدة</h2>
        <p className="ha-admin-message" role="status">{message}</p>
        {ready && (
          <form onSubmit={updatePassword}>
            <label>كلمة المرور الجديدة<input type="password" autoComplete="new-password" minLength={8} value={password} onChange={e => setPassword(e.target.value)} required /></label>
            <label>تأكيد كلمة المرور<input type="password" autoComplete="new-password" minLength={8} value={confirm} onChange={e => setConfirm(e.target.value)} required /></label>
            <button disabled={busy}>{busy ? "جارٍ الحفظ…" : "حفظ كلمة المرور الجديدة"}</button>
          </form>
        )}
        <p><a href="/admin">العودة إلى لوحة الإدارة</a></p>
      </section>
    </main>
  );
}
