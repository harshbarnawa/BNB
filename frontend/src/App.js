import { useState } from 'react';
import GalleryFeed from './GalleryFeed';
import './App.css';

const Arrow = () => <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 15 15 5M6 5h9v9" /></svg>;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell bnb-discovery-home">
      <div className="announcement"><span className="announcement-dot" /><span>YOUR BUSINESS, WITH A NEW POINT OF VIEW.</span><a href="/services#enquiry">LET'S CREATE <Arrow /></a></div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="BNB home" onClick={closeMenu}><img className="brand-logo" src="/brand/bnb-logo.svg" alt="" width="76" height="48" decoding="async" /><span className="brand-name">BOARD N BYTE</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}><span /><span /></button>
        <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation"><a href="#discover" onClick={closeMenu}>Discover</a><a href="#how" onClick={closeMenu}>How it works</a><a href="#about" onClick={closeMenu}>About BNB</a></nav>
        <a className="header-cta" href="/services#enquiry">Build my website <Arrow /></a>
      </header>
      <main>
        <section className="bnb-discovery-hero section-wrap" id="home">
          <div className="bnb-hero-top"><span className="bnb-hero-chip"><i /> A CREATIVE FEED BY BOARD N BYTE</span><span className="bnb-hero-index">IDEAS MADE VISIBLE — 2026</span></div>
          <div className="bnb-hero-grid"><div><h1>Your business.<br/><em>Imagine the next.</em></h1><p>Explore visual directions, brand worlds and website ideas made to spark what your business could become. Find the feeling. We’ll build the experience.</p><div className="bnb-hero-actions"><a className="button button-dark" href="#discover">Explore ideas <Arrow /></a><a className="bnb-quiet-link" href="/services#enquiry">Have a brief already? <span>Let’s talk <Arrow /></span></a></div></div><div className="bnb-hero-art" aria-label="Abstract brand inspiration artwork"><div className="bnb-art-window"><div className="bnb-art-window-head"><span>YOUR NEXT CHAPTER</span><span>BNB / STUDIO</span></div><div className="bnb-art-title">MAKE<br/><b>YOUR</b><br/><i>MARK.</i></div><div className="bnb-art-foot"><span>DESIGN THAT MOVES BUSINESS FORWARD</span><span>✳</span></div></div><div className="bnb-art-sticker">IDEAS<br/>INTO<br/><b>IMPACT</b></div><div className="bnb-art-orbit" /></div></div>
          <div className="bnb-hero-meta"><span><i/> DESIGN INSPIRATION FOR AMBITIOUS BUSINESSES</span><a href="#discover">SCROLL TO EXPLORE ↓</a></div>
        </section>
        <section className="bnb-client-marquee" aria-label="What BNB creates">
          <div className="bnb-marquee-track"><span>BRAND WORLDS ✳</span><span>WEBSITES THAT WORK ↗</span><span>DIGITAL EXPERIENCES ✳</span><span>ONLINE STORES ↗</span><span>CREATOR BRANDS ✳</span><span>PRODUCT DESIGN ↗</span><span>BRAND WORLDS ✳</span><span>WEBSITES THAT WORK ↗</span><span>DIGITAL EXPERIENCES ✳</span><span>ONLINE STORES ↗</span><span>CREATOR BRANDS ✳</span><span>PRODUCT DESIGN ↗</span></div>
        </section>
        <section className="bnb-motion-showcase section-wrap" aria-label="Design directions in motion">
          <div className="bnb-motion-copy"><span className="bnb-overline">NOT JUST A PRETTY PAGE / 01</span><h2>Good ideas<br/><em>have a feeling.</em></h2><p>Explore the details, movement and personality that make a digital experience feel unmistakably yours.</p></div>
          <div className="bnb-motion-stage">
            <div className="bnb-motion-orbit"></div>
            <div className="bnb-motion-card bnb-motion-card-a"><span>01 / IDENTITY</span><strong>MAKE<br/>SOME<br/><i>NOISE.</i></strong><small>LOUD IDEAS. CLEAR IMPACT.</small></div>
            <div className="bnb-motion-card bnb-motion-card-b"><span>02 / DIGITAL</span><div className="bnb-motion-sphere"></div><strong>Move<br/>different.</strong><small>BUILT TO BE EXPERIENCED ↗</small></div>
            <div className="bnb-motion-sticker">MADE TO<br/><b>STAND OUT</b> ✳</div>
          </div>
        </section>
        <section className="bnb-discover-section" id="discover"><div className="section-wrap"><div className="bnb-section-heading"><div><span className="bnb-overline">THE IDEA FEED / 01</span><h2>Find the look.<br/><em>Feel the possibility.</em></h2></div><p>Not off-the-shelf templates. A collection of creative directions to help you picture your brand online—from bold storefronts to polished business experiences.</p></div><GalleryFeed /></div></section>
        <section className="bnb-how-section section-wrap" id="how"><div className="bnb-how-intro"><span className="bnb-overline">FROM SPARK TO SITE / 02</span><h2>See it.<br/><em>Shape it. Build it.</em></h2></div><div className="bnb-how-steps"><article><span>01</span><h3>Find your direction</h3><p>Browse the feed and save the feeling, layout or visual style that speaks to your business.</p></article><article><span>02</span><h3>Tell us your vision</h3><p>Share your brand, audience and goals. We’ll turn inspiration into a tailored plan.</p></article><article><span>03</span><h3>Make it real</h3><p>BNB designs and develops your website around your business—not someone else’s template.</p></article></div><a className="bnb-how-cta" href="/services#enquiry">Start with your idea <Arrow /></a></section>
        <section className="bnb-about-section" id="about"><div className="section-wrap bnb-about-inner"><div><span className="bnb-overline">A LITTLE ABOUT BNB / 03</span><h2>Digital ideas.<br/><em>Real-world ambition.</em></h2></div><div><p>Board N Byte is an independent digital studio helping businesses turn ideas into thoughtful websites and useful digital experiences. The feed is your inspiration; the final build is made around you.</p><a href="/services#enquiry">Tell us what you’re building <Arrow /></a></div></div></section>
      </main>
      <footer className="site-footer bnb-discovery-footer"><div className="section-wrap footer-main"><a className="brand footer-brand" href="#home"><img className="brand-logo" src="/brand/bnb-logo.svg" alt="" width="76" height="48" decoding="async"/><span className="brand-name">BOARD N BYTE</span></a><p>Ideas for what's next.<br/>Built around your business.</p><div className="footer-links"><a href="#discover">Discover</a><a href="#how">How it works</a><a href="/services#enquiry">Project enquiry</a><a href="/privacy">Privacy notice</a><a href="mailto:contact.boardnbyte@gmail.com">Email BNB</a></div><a className="back-top" href="#home">BACK TO TOP ↑</a></div><div className="section-wrap footer-bottom"><span>© {new Date().getFullYear()} BNB — BOARD N BYTE</span><span>MADE WITH INTENTION. <b>✳</b></span><span>INDIA</span></div></footer>
    </div>
  );
}
export default App;
