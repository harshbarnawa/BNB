import { useState } from 'react';
import GalleryFeed from './GalleryFeed';
import studioContent from './studioContent.json';
import StudioMedia from './StudioMedia';
import './App.css';

const Arrow = ({ diagonal = false }) => <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={diagonal ? "M5 15 15 5M6 5h9v9" : "M3 10h13m-5-5 5 5-5 5"} /></svg>;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const { marquee, hero, capabilities, feature, projects, process, closing } = studioContent;

  return (
    <div className="bnb-studio">
      <div className="studio-topline"><span className="studio-live-dot" /> {marquee.eyebrow}<a href="/services#project-form">{marquee.action} <Arrow diagonal /></a></div>
      <header className="studio-header">
        <a className="studio-wordmark" href="#top" aria-label="Board N Byte home"><span className="studio-symbol">B<span>N</span>B</span><span>BOARD N BYTE<small>INDEPENDENT DIGITAL STUDIO</small></span></a>
        <button className="studio-menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation"><span/><span/></button>
        <nav className={menuOpen ? 'studio-nav is-open' : 'studio-nav'}><a href="#work" onClick={closeMenu}>Selected work</a><a href="#capabilities" onClick={closeMenu}>What we do</a><a href="#approach" onClick={closeMenu}>Approach</a></nav>
        <a className="studio-header-cta" href="/services#project-form">Start a project <Arrow diagonal /></a>
      </header>

      <main id="top">
        <section className="studio-hero">
          <div className="studio-hero-copy">
            <div className="studio-kicker"><span>INDEPENDENT BY DESIGN</span><span>INDIA · WORKING EVERYWHERE</span></div>
            <h1>Make your<br/>next move<br/><em>unmissable.</em></h1>
            <div className="studio-hero-bottom"><p>We turn ambitious ideas into distinctive brands, digital experiences and websites built to move businesses forward.</p><a className="studio-primary-link" href="#work">Explore what’s possible <Arrow /></a></div>
          </div>
          <div className="studio-hero-visual">
            <div className="studio-hero-index">BNB® / CREATIVE PRACTICE — 001</div>
            <div className="studio-hero-collage">
              <div className="studio-hero-image studio-hero-image-main"><StudioMedia media={hero.media[0]} /></div>
              <div className="studio-hero-image studio-hero-image-side"><StudioMedia media={hero.media[1]} /></div>
              <div className="studio-hero-type">IDEAS<br/><i>INTO</i><br/>IMPACT<span>✳</span></div>
              <div className="studio-hero-stamp">GOOD<br/>THINGS<br/><b>TAKE SHAPE</b></div>
              <div className="studio-hero-caption">STRATEGY / DESIGN / DEVELOPMENT</div>
            </div>
            <div className="studio-hero-visual-foot"><span>SCROLL TO DISCOVER</span><span>↓</span><span>EST. FOR WHAT’S NEXT</span></div>
          </div>
        </section>

        <section className="studio-marquee" aria-label="Studio capabilities"><div className="studio-marquee-track">{[...marquee.items,...marquee.items].map((item,index)=><span key={index}>{item}<b>✳</b></span>)}</div></section>

        <section className="studio-intro section-shell">
          <div className="studio-section-index">01 / THE STUDIO</div>
          <div className="studio-intro-content"><h2>Not just a website.<br/><em>A better way forward.</em></h2><p>From the first spark to the final interaction, we bring clarity, character and craft to every digital touchpoint. Thoughtful by nature. Built around your goals.</p></div>
        </section>

        <section className="studio-capabilities section-shell" id="capabilities">
          <div className="studio-section-heading"><div><span className="studio-overline">WHAT WE BRING TO THE TABLE</span><h2>Big-picture thinking.<br/><em>Pixel-level care.</em></h2></div><p>One focused team for the things your business needs to show up, stand out and work better online.</p></div>
          <div className="studio-capability-grid">{capabilities.map((item,index)=><article className={'studio-capability studio-capability-'+(index+1)} key={item.title}><span className="studio-capability-number">0{index+1} / {item.tag}</span><div className="studio-capability-art"><StudioMedia media={item.media}/><span className="studio-capability-art-label">{item.artLabel}</span></div><div className="studio-capability-copy"><div><h3>{item.title}</h3><p>{item.description}</p></div><a href={'/services?service='+encodeURIComponent(item.service)+'#project-form'} aria-label={'Enquire about '+item.title}><Arrow diagonal/></a></div></article>)}</div>
        </section>

        <section className="studio-feature">
          <div className="studio-feature-inner section-shell"><div className="studio-feature-copy"><span className="studio-overline">{feature.eyebrow}</span><h2>{feature.title}<br/><em>{feature.emphasis}</em></h2><p>{feature.description}</p><a className="studio-light-link" href="/services#project-form">{feature.action} <Arrow /></a></div><div className="studio-feature-media"><StudioMedia media={feature.media}/><span className="studio-feature-media-caption">{feature.caption}</span><span className="studio-feature-index">BNB / 002</span></div></div>
        </section>

        <section className="studio-work section-shell" id="work">
          <div className="studio-section-heading studio-work-heading"><div><span className="studio-overline">A LITTLE CREATIVE INSPIRATION</span><h2>Find your kind<br/><em>of different.</em></h2></div><p>Explore visual directions across brands, websites and digital products. Pick a feeling; we’ll shape the right experience around your business.</p></div>
          <div className="studio-project-grid">{projects.map((item,index)=><a className={'studio-project studio-project-'+(index+1)} href={'/services?service='+encodeURIComponent(item.service)+'&reference='+encodeURIComponent(item.reference)+'#project-form'} key={item.title}><div className="studio-project-media"><StudioMedia media={item.media}/><span className="studio-project-open"><Arrow diagonal/></span><span className="studio-project-counter">0{index+1}</span></div><div className="studio-project-meta"><div><span>{item.type}</span><h3>{item.title}</h3></div><span className="studio-project-description">{item.description}</span></div></a>)}</div>
          <div className="studio-work-feed"><div><span>MORE DIRECTIONS / BNB DESIGN FEED</span><p>Browse concepts by style, industry or the kind of experience you have in mind.</p></div><a href="#inspiration">Explore the inspiration feed <Arrow /></a></div>
        </section>

        <section className="studio-inspiration" id="inspiration"><div className="section-shell"><div className="studio-inspiration-heading"><div><span className="studio-overline">THE BNB IDEA LIBRARY</span><h2>A starting point<br/><em>for what’s next.</em></h2></div><p>Filter, explore and open a direction. When something clicks, send it our way and make it yours.</p></div><GalleryFeed /></div></section>

        <section className="studio-process section-shell" id="approach"><div className="studio-section-index">03 / HOW WE WORK</div><div className="studio-process-main"><div><span className="studio-overline">GOOD WORK, GOOD PEOPLE</span><h2>Clear from<br/>day one.<br/><em>Better at<br/>every step.</em></h2><a className="studio-primary-link" href="/services#project-form">Let’s talk about your project <Arrow /></a></div><div className="studio-process-list">{process.map((item,index)=><article key={item.title}><span>0{index+1}</span><div><h3>{item.title}</h3><p>{item.description}</p></div><b>↗</b></article>)}</div></div></section>

        <section className="studio-closing"><div className="section-shell studio-closing-inner"><span className="studio-overline">{closing.eyebrow}</span><h2>{closing.title}<br/><em>{closing.emphasis}</em></h2><a href="/services#project-form">{closing.action} <Arrow diagonal /></a><div className="studio-closing-orbit">BNB ✳ BNB ✳ BNB ✳</div></div></section>
      </main>

      <footer className="studio-footer"><div className="section-shell studio-footer-main"><a className="studio-wordmark studio-footer-brand" href="#top"><span className="studio-symbol">B<span>N</span>B</span><span>BOARD N BYTE<small>INDEPENDENT DIGITAL STUDIO</small></span></a><p>Independent thinking.<br/>Digital things that matter.</p><div className="studio-footer-links"><a href="#work">Selected work</a><a href="#capabilities">What we do</a><a href="#approach">Approach</a><a href="/privacy">Privacy</a><a href="mailto:contact.boardnbyte@gmail.com">Email BNB</a></div><a className="studio-back-top" href="#top">BACK TO TOP ↑</a></div><div className="section-shell studio-footer-bottom"><span>© {new Date().getFullYear()} BOARD N BYTE</span><span>DESIGNED TO MOVE YOU FORWARD</span><span>INDIA / WORLDWIDE</span></div></footer>
    </div>
  );
}
export default App;
