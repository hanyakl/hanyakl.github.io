export const metadata = { title: "الخصوصية وحماية البيانات" };

export default function PrivacyPage() {
  return (
    <main className="content-shell">
      <a className="back-link" href="/">← الرئيسية</a>
      <span className="language"><a href="/en/privacy">English</a> · العربية</span>
      <p className="eyebrow">PRIVACY & DATA</p>
      <h1>الخصوصية وحماية البيانات</h1>
      <p className="lead">نحترم خصوصيتك، ونعمل على تصميم خدمات تجمع أقل قدر ممكن من البيانات وتحمي ما يلزم منها.</p>
      <section className="content-section">
        <h2>حالة المنصة الحالية</h2>
        <p>هذه المنصة في مرحلة التطوير. لا تتوفر حاليًا خدمات إنشاء الحسابات أو حفظ المفضلة أو إرسال الرسائل أو الدفع أو المساعد الذكي. لذلك لا تستخدم هذه الصفحة لإرسال بيانات شخصية أو معلومات حساسة.</p>
      </section>
      <section className="content-section">
        <h2>البيانات التقنية</h2>
        <p>قد يعالج مزود استضافة الموقع بيانات تقنية أساسية لازمة لتقديم الصفحات وحمايتها، وفق سياساته وشروطه. لا نعرض هنا مدد احتفاظ أو تفاصيل معالجة لم يتم التحقق منها تعاقديًا.</p>
      </section>
      <section className="content-section">
        <h2>الخدمات المستقبلية</h2>
        <p>قبل تفعيل الحسابات أو النماذج أو التحليلات أو خدمات الذكاء الاصطناعي، ستُنشر سياسة مكتملة توضح الجهة المسؤولة، وأنواع البيانات، وأغراض المعالجة، والمزودين، ومدد الاحتفاظ، ووسائل التواصل وحقوق المستخدم، وفق المتطلبات القانونية المنطبقة.</p>
      </section>
      <section className="content-section">
        <h2>التواصل</h2>
        <p>للاستفسارات العامة يمكن زيارة قنوات المنصة الاجتماعية. لا ترسل عبرها كلمات مرور أو بيانات مالية أو وثائق هوية.</p>
        <div className="footer-links">
          <a href="https://www.facebook.com/share/1AE34i5yzC/" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://www.instagram.com/hani_aqel/" target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </section>
      <p className="source-note">هذه صفحة توضيحية أولية وليست بديلًا عن مراجعة قانونية أو سياسة نهائية معتمدة.</p>
      <footer className="footer"><a href="/">Hany Akl | هاني عقل</a><span>رسالة خير… وأثر يبقى</span></footer>
    </main>
  );
}
