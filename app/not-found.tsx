export default function NotFound() {
  return (
    <main className="content-shell not-found">
      <p className="eyebrow">404 · PAGE NOT FOUND</p>
      <h1>الصفحة غير موجودة</h1>
      <p className="lead">قد يكون الرابط غير صحيح أو أن الصفحة لم تُجهّز بعد.</p>
      <a className="button button-gold" href="/">العودة للرئيسية</a>
    </main>
  );
}
