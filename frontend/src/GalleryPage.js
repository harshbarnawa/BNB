import GalleryFeed from './GalleryFeed';
import './App.css';
import './GalleryPage.css';

const Arrow = () => (
  <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 15 15 5M6 5h9v9" /></svg>
);

function GalleryPage() {
  return (
    <div className="site-shell svc-page gallery-page">
      <div className="announcement">
        <span className="announcement-dot" />
        <span>BNB COMMUNITY / DESIGN DISCOVERY</span>
        <a href="/services#enquiry">START YOUR PROJECT <Arrow /></a>
      </div>
      <header className="site-header">
        <a className="brand" href="/" aria-label="BNB home">
          <img className="brand-logo" src="/brand/bnb-logo.svg" alt="" width="76" height="48" decoding="async" />
          <span className="brand-name">BOARD N BYTE</span>
        </a>
        <nav className="gallery-top-nav" aria-label="Main navigation">
          <a href="/">Home</a>
          <a href="/services">Services</a>
          <a href="/gallery" aria-current="page">Design gallery</a>
          <a href="/store">Tech store</a>
        </nav>
        <a className="header-cta" href="/services#enquiry">Start a project <Arrow /></a>
      </header>

      <main>
        <section className="section-wrap gallery-intro">
          <div className="gallery-intro-top">
            <div className="eyebrow"><span className="eyebrow-line" /> IMAGINE WHAT YOUR BUSINESS COULD BECOME</div>
            <span className="gallery-intro-index">12 CONCEPTS — 06 SERVICES</span>
          </div>
          <div className="gallery-intro-grid">
            <h1>Ideas for your business.<br /><span>Possibilities without limits.</span></h1>
            <div className="gallery-intro-aside">
              <p>Think of this as a creative feed—not a catalogue of templates. Explore future-facing website concepts, imagine them for your business, and find the visual direction that makes you want to build.</p>
              <a href="/services#enquiry">Found your direction? Let's build <Arrow /></a>
            </div>
          </div>
        </section>

        <section className="gallery-feed-section section-wrap" aria-label="Explore BNB design concepts">
          <GalleryFeed />
        </section>

        <section className="gallery-cta-band">
          <div className="section-wrap gallery-cta-inner">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> YOUR BRAND. YOUR STYLE.</div>
              <h2>Imagine it for your brand.<br /><span>Then bring it to life.</span></h2>
              <p>A concept can spark the idea. BNB can shape it into a website made for your business, your audience and your goals.</p>
            </div>
            <a className="button button-light" href="/services#enquiry">Request a custom quote <Arrow /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-main">
          <a className="brand footer-brand" href="/"><img className="brand-logo" src="/brand/bnb-logo.svg" alt="" width="76" height="48" decoding="async" /><span className="brand-name">BOARD N BYTE</span></a>
          <p>Digital ideas. Real-world tech.<br />Built for what's next.</p>
          <div className="footer-links"><a href="/">Home</a><a href="/services">Services</a><a href="/gallery">Design gallery</a><a href="/store">Tech Store</a><a href="/privacy">Privacy notice</a><a href="mailto:contact.boardnbyte@gmail.com">Email BNB</a></div>
          <a className="back-top" href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>BACK TO TOP ↑</a>
        </div>
        <div className="section-wrap footer-bottom"><span>© {new Date().getFullYear()} BNB — BOARD N BYTE</span><span>DESIGN WITH INTENTION. <b>✳</b></span><span>INDIA</span></div>
      </footer>
    </div>
  );
}

export default GalleryPage;
