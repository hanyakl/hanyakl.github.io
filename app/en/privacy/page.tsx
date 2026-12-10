export const metadata = { title: "Privacy & Data Protection" };

export default function EnglishPrivacyPage() {
  return (
    <main className="content-shell english-page" lang="en" dir="ltr">
      <a className="back-link" href="/en">← Home</a>
      <a className="language" href="/privacy">العربية</a>
      <p className="eyebrow">PRIVACY & DATA</p>
      <h1>Privacy & Data Protection</h1>
      <p className="lead">We respect your privacy and aim to design services that collect as little data as possible and protect what is necessary.</p>
      <section className="content-section">
        <h2>Current platform status</h2>
        <p>This platform is under development. Account registration, saved favorites, message submissions, payments, and the AI assistant are not currently available. Do not use this page to submit personal or sensitive information.</p>
      </section>
      <section className="content-section">
        <h2>Technical data</h2>
        <p>The website hosting provider may process basic technical data needed to deliver and protect the pages, subject to its own policies and terms. We do not state retention periods or processing details that have not been contractually verified.</p>
      </section>
      <section className="content-section">
        <h2>Future services</h2>
        <p>Before enabling accounts, forms, analytics, or AI services, we will publish a complete policy identifying the responsible operator, data types, processing purposes, providers, retention periods, contact channels, and user rights under applicable legal requirements.</p>
      </section>
      <section className="content-section">
        <h2>Contact</h2>
        <p>For general inquiries, you may visit the platform's social channels. Do not send passwords, financial details, or identity documents through them.</p>
        <div className="footer-links">
          <a href="https://www.facebook.com/share/1AE34i5yzC/" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://www.instagram.com/hani_aqel/" target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </section>
      <p className="source-note">This is an initial explanatory page, not a substitute for legal review or an approved final privacy policy.</p>
      <footer className="footer"><a href="/en">Hany Akl</a><span>A Message of Goodness</span></footer>
    </main>
  );
}
