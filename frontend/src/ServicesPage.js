import { useState } from 'react';
import { services } from './servicesData';
import EnquiryForm from './EnquiryForm';
import { getGalleryConcept } from './galleryData';
import './App.css';
import './ServicesPage.css';

const Arrow = () => <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 15 15 5M6 5h9v9" /></svg>;

function ServicesPage() {
  const params = new URLSearchParams(window.location.search);
  const concept = getGalleryConcept(params.get('reference'));
  const initialRequirements = concept ? 'I like the ' + concept.title + ' visual direction (' + concept.style + '). Please adapt this concept to my brand and business goals.' : '';
  const [selectedServiceId, setSelectedServiceId] = useState(() => services.some((service) => service.id === params.get('service')) ? params.get('service') : services[0].id);
  const [selectedPackageTierId, setSelectedPackageTierId] = useState(() => ['starter','growth','custom'].includes(params.get('package')) ? params.get('package') : 'custom');

  return (
    <div className="site-shell bnb-project-page">
      <div className="announcement"><span className="announcement-dot" /><span>BNB / YOUR PROJECT STARTS HERE</span><a href="/">BACK TO DISCOVERY <Arrow /></a></div>
      <header className="site-header"><a className="brand" href="/" aria-label="BNB home"><img className="brand-logo" src="/brand/bnb-logo.svg" alt="" width="76" height="48" decoding="async"/><span className="brand-name">BOARD N BYTE</span></a><nav className="main-nav bnb-project-nav"><a href="/">Discover</a><a href="#project-form">Project enquiry</a></nav><a className="header-cta" href="#project-form">Tell us your idea <Arrow /></a></header>
      <main>
        <section className="bnb-project-hero section-wrap"><span className="bnb-overline">LET’S MAKE SOMETHING MEANINGFUL</span><h1>Have a vision?<br/><em>Let’s bring it to life.</em></h1><p>Tell us a little about your business and what you’re imagining. We’ll follow up to understand the scope and next steps—no pressure, no one-size-fits-all package.</p><div className="bnb-project-steps"><span><b>01</b> Share your idea</span><span><b>02</b> Align on scope</span><span><b>03</b> Build together</span></div></section>
        <section id="project-form" className="bnb-project-form-section"><div className="section-wrap bnb-project-form-wrap"><div className="bnb-project-form-intro"><span className="bnb-overline">PROJECT BRIEF / START A CONVERSATION</span><h2>What are we<br/><em>building?</em></h2><p>Choose the closest project type. We can figure out the details together.</p><div className="bnb-project-assurance"><span>✳</span><div><strong>Thoughtful, tailored work</strong><small>Your brand. Your goals. A build shaped around you.</small></div></div></div><div className="bnb-project-form-card"><EnquiryForm services={services} selectedServiceId={selectedServiceId} onServiceChange={setSelectedServiceId} selectedPackageTierId={selectedPackageTierId} onPackageChange={setSelectedPackageTierId} initialRequirements={initialRequirements}/></div></div></section>
      </main>
      <footer className="site-footer"><div className="section-wrap footer-main"><a className="brand footer-brand" href="/"><img className="brand-logo" src="/brand/bnb-logo.svg" alt="" width="76" height="48"/><span className="brand-name">BOARD N BYTE</span></a><p>Ideas for what's next.<br/>Built around your business.</p><div className="footer-links"><a href="/">Discover</a><a href="#project-form">Project enquiry</a><a href="/privacy">Privacy notice</a><a href="mailto:contact.boardnbyte@gmail.com">Email BNB</a></div><a className="back-top" href="/">BACK TO DISCOVERY ↑</a></div><div className="section-wrap footer-bottom"><span>© {new Date().getFullYear()} BNB — BOARD N BYTE</span><span>MADE WITH INTENTION. <b>✳</b></span><span>INDIA</span></div></footer>
    </div>
  );
}
export default ServicesPage;
