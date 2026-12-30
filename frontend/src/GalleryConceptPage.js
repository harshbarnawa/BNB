import { Link, useParams } from 'react-router-dom';
import { galleryConcepts } from './galleryData';
import './App.css';
import './GalleryConceptPage.css';

const Arrow = () => <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 15 15 5M6 5h9v9" /></svg>;

function GalleryConceptPage() {
  const { conceptId } = useParams();
  const concept = galleryConcepts.find((item) => item.id === conceptId);
  if (!concept) return <main className="concept-not-found"><h1>Concept not found</h1><Link to="/gallery">Back to design discovery</Link></main>;

  const related = galleryConcepts.filter((item) => item.id !== concept.id && (item.serviceId === concept.serviceId || item.style === concept.style)).slice(0, 3);
  const enquiry = '/services?service=' + encodeURIComponent(concept.serviceId) + '&package=custom&reference=' + encodeURIComponent(concept.id) + '#enquiry';

  return (
    <div className="site-shell svc-page concept-page">
      <div className="announcement"><span className="announcement-dot" /><span>BNB / DESIGN CONCEPT</span><Link to="/services#enquiry">START YOUR PROJECT <Arrow /></Link></div>
      <header className="site-header">
        <Link className="brand" to="/" aria-label="BNB home"><img className="brand-logo" src="/brand/bnb-logo.svg" alt="" width="76" height="48" decoding="async" /><span className="brand-name">BOARD N BYTE</span></Link>
        <nav className="gallery-top-nav" aria-label="Main navigation"><Link to="/">Home</Link><Link to="/services">Services</Link><Link to="/gallery" aria-current="page">Design gallery</Link><Link to="/store">Tech store</Link></nav>
        <Link className="header-cta" to={enquiry}>Build this direction <Arrow /></Link>
      </header>
      <main>
        <div className="concept-breadcrumb section-wrap"><Link to="/gallery">Design discovery</Link><span>/</span><span>{concept.category}</span><span>/</span><strong>{concept.title}</strong></div>
        <section className="concept-detail section-wrap">
          <div className="concept-preview">
            <div className="concept-preview-toolbar"><span><i /> <i /> <i /></span><span>BNB CONCEPT PREVIEW</span><span>{concept.style.toUpperCase()}</span></div>
            <img src={concept.image} alt={concept.title + ' website visual concept'} />
            <div className="concept-preview-caption"><span>ORIGINAL VISUAL DIRECTION</span><span>01 / CONCEPT</span></div>
          </div>
          <aside className="concept-sidebar">
            <div className="concept-kicker"><span className="concept-dot" /> DESIGN DIRECTION / {concept.category.toUpperCase()}</div>
            <h1>{concept.title}</h1>
            <p className="concept-subtitle">{concept.subtitle}</p>
            <p className="concept-description">{concept.description}</p>
            <div className="concept-tags"><span>{concept.style}</span><span>{concept.mood} mood</span><span>Custom build</span></div>
            <div className="concept-palette-heading">COLOR DIRECTION <span>CURATED PALETTE</span></div>
            <div className="concept-palette">{concept.colors.map((color) => <div key={color}><i style={{background:color}} /><span>{color.toUpperCase()}</span></div>)}</div>
            <div className="concept-build-box"><span className="concept-build-eyebrow">IMAGINE THIS FOR YOUR BUSINESS</span><h2>Like this direction?<br/><span>Let's make it yours.</span></h2><p>We’ll shape the layout, content and functionality around your brand and goals. This concept is a starting point—not a pre-built website.</p><Link className="concept-build-cta" to={enquiry}>Request a tailored website <Arrow /></Link><small>No commitment. Tell us what you have in mind.</small></div>
          </aside>
        </section>
        <section className="concept-related section-wrap"><div className="concept-related-head"><div><span className="concept-kicker">KEEP EXPLORING</span><h2>More directions to spark an idea.</h2></div><Link to="/gallery">Browse all concepts <Arrow /></Link></div><div className="concept-related-grid">{related.map((item) => <Link to={'/gallery/' + item.id} className="concept-related-card" key={item.id}><img src={item.image} alt={item.title + ' concept'} loading="lazy"/><span>{item.category.toUpperCase()} · {item.style.toUpperCase()}</span><strong>{item.title} <Arrow /></strong><small>{item.subtitle}</small></Link>)}</div></section>
      </main>
      <footer className="site-footer"><div className="section-wrap footer-main"><Link className="brand footer-brand" to="/"><img className="brand-logo" src="/brand/bnb-logo.svg" alt="" width="76" height="48" decoding="async"/><span className="brand-name">BOARD N BYTE</span></Link><p>Digital ideas. Real-world tech.<br/>Built for what's next.</p><div className="footer-links"><Link to="/">Home</Link><Link to="/services">Services</Link><Link to="/gallery">Design gallery</Link><Link to="/store">Tech Store</Link><Link to="/privacy">Privacy notice</Link><a href="mailto:contact.boardnbyte@gmail.com">Email BNB</a></div></div><div className="section-wrap footer-bottom"><span>© {new Date().getFullYear()} BNB — BOARD N BYTE</span><span>MADE WITH INTENTION. <b>✳</b></span><span>INDIA</span></div></footer>
    </div>
  );
}
export default GalleryConceptPage;
