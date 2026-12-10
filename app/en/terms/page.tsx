export const metadata = { title: "Terms of Use" };

export default function EnglishTermsPage() {
  return (
    <main className="content-shell english-page" lang="en" dir="ltr">
      <a className="back-link" href="/en">← Home</a>
      <a className="language" href="/terms">العربية</a>
      <p className="eyebrow">TERMS OF USE</p>
      <h1>Terms of Use</h1>
      <p className="lead">By using the available pages, you agree to respect the platform's educational and faith-centered purpose and the following guidelines.</p>
      <section className="content-section">
        <h2>Nature of the content</h2>
        <p>Published content is provided for general knowledge and reflection. It is not a substitute for advice from qualified specialists. Religious texts are attributed to their sources where reference details are available; consult the original source when verification is needed.</p>
      </section>
      <section className="content-section">
        <h2>Intellectual property</h2>
        <p>Rights to texts, images, recordings, and embedded materials remain with their owners or authorized licensors. You may not copy or redistribute material from or through the platform in violation of its owner's rights or license terms.</p>
      </section>
      <section className="content-section">
        <h2>Acceptable use</h2>
        <ul className="promise-list">
          <li>Do not attempt to disrupt the website or gain unauthorized access to its systems.</li>
          <li>Do not use the content to mislead, harass, or violate the rights of others.</li>
          <li>Do not treat general materials as binding religious rulings or professional advice.</li>
          <li>Pages and features may change during development, and some services may be unavailable without prior notice.</li>
        </ul>
      </section>
      <section className="content-section">
        <h2>Limits of this version</h2>
        <p>The platform is still under development. User accounts, financial transactions, donations, and public AI services are not currently available. These features will not be enabled until their technical, security, and legal requirements are met.</p>
      </section>
      <p className="source-note">These are preliminary explanatory terms. They require legal review and approval before commercial launch or activation of interactive services.</p>
      <footer className="footer"><a href="/en">Hany Akl</a><span>A Message of Goodness</span></footer>
    </main>
  );
}
