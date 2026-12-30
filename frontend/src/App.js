import { useEffect, useState } from 'react';
import GalleryFeed from './GalleryFeed';
import studioContent from './studioContent.json';
import StudioMedia from './StudioMedia';
import './App.css';

const Arrow = ({ diagonal = false }) => (
  <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={diagonal ? "M5 15 15 5M6 5h9v9" : "M3 10h13m-5-5 5 5-5 5"} />
  </svg>
);

const promptIdeas = [
  'Make my business impossible to ignore',
  'Build a portfolio that feels like me',
  'Give my brand a digital identity',
  'Create a website people remember',
  'Turn my idea into a real product'
];

const navMenus = [
  { label: 'Services', items: [{ title: 'Websites & commerce', detail: 'Digital experiences built to convert', href: '/services?service=business#project-form' }, { title: 'Brand identity', detail: 'A distinct look, voice and direction', href: '/services?service=portfolio#project-form' }, { title: 'Custom software', detail: 'Purpose-built tools and platforms', href: '/services?service=custom#project-form' }] },
  { label: 'Explore', items: [{ title: 'Design inspiration', detail: 'Browse creative directions', href: '#inspiration' }, { title: 'Selected work', detail: 'Ideas, interfaces and visual stories', href: '#work' }, { title: 'Our approach', detail: 'How we take ideas forward', href: '#approach' }] },
  { label: 'About', items: [{ title: 'The BNB studio', detail: 'Independent thinking, thoughtful craft', href: '#studio' }, { title: 'Start a project', detail: 'Tell us what you are building', href: '/services#project-form' }, { title: 'Contact', detail: 'Let’s make something meaningful', href: 'mailto:contact.boardnbyte@gmail.com' }] }
];

function HeroCarousel({ projects }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const count = projects.length;

  useEffect(() => {
    if (!playing || count < 2) return undefined;
    const timer = window.setInterval(() => setActiveIndex((index) => (index + 1) % count), 4600);
    return () => window.clearInterval(timer);
  }, [playing, count]);

  const move = (direction) => setActiveIndex((index) => (index + direction + count) % count);
  const visible = [
    { item: projects[(activeIndex - 1 + count) % count], position: 'left' },
    { item: projects[activeIndex], position: 'center' },
    { item: projects[(activeIndex + 1) % count], position: 'right' }
  ];

  return (
    <div className="hero-showcase" aria-label="Featured BNB creative directions">
      <div className="hero-carousel-stage">
        {visible.map(({ item, position }) => (
          <article className={'hero-slide hero-slide-' + position} key={item.reference} aria-hidden={position !== 'center'}>
            <div className="hero-slide-browser">
              <div className="hero-browser-bar">
                <span className="hero-browser-dots"><i /><i /><i /></span>
                <span className="hero-browser-address">{item.reference}.studio</span>
                <span className="hero-browser-menu">•••</span>
              </div>
              <div className="hero-preview">
                {position === 'center' ? (
                  <>
                    <StudioMedia media={item.media} />
                    <div className="hero-preview-shade" />
                    <div className="hero-preview-nav"><span>{item.reference.replace(/-/g, ' ').toUpperCase()}</span><span>ABOUT&nbsp;&nbsp;&nbsp; WORK&nbsp;&nbsp;&nbsp; CONTACT</span></div>
                    <div className="hero-preview-copy"><small>{item.type}</small><h3>{item.title}</h3><p>{item.description}</p><span className="hero-preview-button">EXPLORE PROJECT <Arrow diagonal /></span></div>
                    <div className="hero-preview-note">A DIGITAL EXPERIENCE<br /><b>MADE TO STAND OUT</b></div>
                    <span className="hero-preview-cursor" />
                  </>
                ) : (
                  <div className="hero-side-preview">
                    <img src={item.media?.poster || item.media?.src || ''} alt="" />
                    <span>{item.type}</span>
                    <strong>{item.title}</strong>
                  </div>
                )}
              </div>
            </div>
            <div className="hero-slide-meta"><span>0{projects.findIndex((project) => project.reference === item.reference) + 1} / 0{count}</span><strong>{item.title}</strong><span>{item.type}</span></div>
          </article>
        ))}
      </div>
      <div className="hero-carousel-controls">
        <div className="hero-carousel-progress" aria-label={'Slide ' + (activeIndex + 1) + ' of ' + count}>
          {projects.map((item, index) => <button key={item.reference} type="button" aria-label={'Show slide ' + (index + 1)} aria-current={activeIndex === index ? 'true' : undefined} className={activeIndex === index ? 'is-active' : ''} onClick={() => setActiveIndex(index)} />)}
        </div>
        <div className="hero-carousel-actions">
          <button className="hero-round-control hero-play-control" type="button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? 'Pause carousel' : 'Play carousel'} title={playing ? 'Pause' : 'Play'}>
            {playing ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6v12M16 6v12" /></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 10 6-10 6z" /></svg>}
          </button>
          <button className="hero-round-control" type="button" onClick={() => move(-1)} aria-label="Previous slide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7" /></svg></button>
          <button className="hero-round-control" type="button" onClick={() => move(1)} aria-label="Next slide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg></button>
        </div>
        <span className="hero-carousel-caption">A FEW WAYS WE CAN MAKE AN IMPACT</span>
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const { marquee, capabilities, feature, projects, process, closing } = studioContent;

  useEffect(() => {
    const phrase = promptIdeas[phraseIndex];
    let cursor = 0;
    let deleting = false;
    let pause = 0;
    const timer = window.setInterval(() => {
      if (!deleting) {
        cursor += 1;
        setTypedText(phrase.slice(0, cursor));
        if (cursor >= phrase.length) { deleting = true; pause = 20; }
      } else if (pause > 0) {
        pause -= 1;
      } else {
        cursor -= 1;
        setTypedText(phrase.slice(0, Math.max(0, cursor)));
        if (cursor <= 0) {
          window.clearInterval(timer);
          setPhraseIndex((index) => (index + 1) % promptIdeas.length);
        }
      }
    }, 68);
    return () => window.clearInterval(timer);
  }, [phraseIndex]);

  const closeMenu = () => { setMenuOpen(false); setActiveMenu(''); };

  return (
    <div className="bnb-studio">
      <div className="studio-topline"><span className="studio-live-dot" /> {marquee.eyebrow}<a href="/services#project-form">{marquee.action} <Arrow diagonal /></a></div>
      <header className="studio-header">
        <a className="studio-wordmark" href="#top" aria-label="Board N Byte home" onClick={closeMenu}>
          <img src="/brand/bnb-logo.svg" alt="Board N Byte" className="studio-brand-logo" />
          <span>BOARD N BYTE<small>INDEPENDENT DIGITAL STUDIO</small></span>
        </a>
        <button className="studio-menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation"><span /><span /></button>
        <nav className={menuOpen ? 'studio-nav is-open' : 'studio-nav'} aria-label="Main navigation">
          {navMenus.map((menu) => (
            <div className={'studio-nav-group' + (activeMenu === menu.label ? ' menu-active' : '')} key={menu.label} onMouseEnter={() => setActiveMenu(menu.label)} onMouseLeave={() => setActiveMenu('')}>
              <button type="button" aria-expanded={activeMenu === menu.label} onClick={() => setActiveMenu((value) => value === menu.label ? '' : menu.label)}>{menu.label}<span>⌄</span></button>
              <div className="studio-mega-menu">
                <div className="studio-mega-intro"><span>EXPLORE BNB</span><strong>{menu.label === 'Services' ? 'Make something that matters.' : menu.label === 'Explore' ? 'Find a little inspiration.' : 'Good work starts with a conversation.'}</strong></div>
                <div className="studio-mega-links">{menu.items.map((item) => <a href={item.href} key={item.title} onClick={closeMenu}><strong>{item.title}<Arrow diagonal /></strong><small>{item.detail}</small></a>)}</div>
              </div>
            </div>
          ))}
        </nav>
        <a className="studio-header-cta" href="/services#project-form">Get started <Arrow diagonal /></a>
      </header>

      <main id="top">
        <section className="studio-hero studio-hero-interactive">
          <div className="hero-experience-heading">
            <div className="studio-kicker"><span>INDEPENDENT BY DESIGN</span><span>INDIA · WORKING EVERYWHERE</span></div>
            <h1>Make your next move <em>unmissable.</em></h1>
            <p>From the first idea to the final interaction, we make digital experiences that help ambitious businesses stand out.</p>
            <div className="hero-prompt-row">
              <div className="hero-prompt-box"><span className="hero-prompt-spark">✳</span><span className="hero-prompt-label">I WANT TO</span><span className="hero-prompt-text">{typedText}<i /></span></div>
              <a className="hero-get-started" href="/services#project-form">Get started <Arrow diagonal /></a>
            </div>
          </div>
          <HeroCarousel projects={projects} />
          <div className="hero-bottom-note"><span>SCROLL TO EXPLORE THE STUDIO</span><span>↓</span><span>DESIGN / DEVELOPMENT / DIGITAL</span></div>
        </section>

        <section className="studio-marquee" aria-label="Studio capabilities"><div className="studio-marquee-track">{[...marquee.items, ...marquee.items].map((item, index) => <span key={index}>{item}<b>✳</b></span>)}</div></section>

        <section className="studio-intro section-shell" id="studio">
          <div className="studio-section-index">01 / THE STUDIO</div>
          <div className="studio-intro-content"><h2>Not just a website.<br /><em>A better way forward.</em></h2><p>We turn ambitious ideas into distinctive brands, digital experiences and websites built to move businesses forward. Thoughtful by nature. Built around your goals.</p></div>
        </section>

        <section className="studio-capabilities section-shell" id="capabilities">
          <div className="studio-section-heading"><div><span className="studio-overline">WHAT WE BRING TO THE TABLE</span><h2>Big-picture thinking.<br /><em>Pixel-level care.</em></h2></div><p>One focused team for the things your business needs to show up, stand out and work better online.</p></div>
          <div className="studio-capability-grid">{capabilities.map((item, index) => <article className={'studio-capability studio-capability-' + (index + 1)} key={item.title}><span className="studio-capability-number">0{index + 1} / {item.tag}</span><div className="studio-capability-art"><StudioMedia media={item.media} /><span className="studio-capability-art-label">{item.artLabel}</span></div><div className="studio-capability-copy"><div><h3>{item.title}</h3><p>{item.description}</p></div><a href={'/services?service=' + encodeURIComponent(item.service) + '#project-form'} aria-label={'Enquire about ' + item.title}><Arrow diagonal /></a></div></article>)}</div>
        </section>

        <section className="studio-feature"><div className="studio-feature-inner section-shell"><div className="studio-feature-copy"><span className="studio-overline">{feature.eyebrow}</span><h2>{feature.title}<br /><em>{feature.emphasis}</em></h2><p>{feature.description}</p><a className="studio-light-link" href="/services#project-form">{feature.action} <Arrow /></a></div><div className="studio-feature-media"><StudioMedia media={feature.media} /><span className="studio-feature-media-caption">{feature.caption}</span><span className="studio-feature-index">BNB / 002</span></div></div></section>

        <section className="studio-work section-shell" id="work">
          <div className="studio-section-heading studio-work-heading"><div><span className="studio-overline">A LITTLE CREATIVE INSPIRATION</span><h2>Find your kind<br /><em>of different.</em></h2></div><p>Explore visual directions across brands, websites and digital products. Pick a feeling; we’ll shape the right experience around your business.</p></div>
          <div className="studio-project-grid">{projects.map((item, index) => <a className={'studio-project studio-project-' + (index + 1)} href={'/services?service=' + encodeURIComponent(item.service) + '&reference=' + encodeURIComponent(item.reference) + '#project-form'} key={item.title}><div className="studio-project-media"><StudioMedia media={item.media} /><span className="studio-project-open"><Arrow diagonal /></span><span className="studio-project-counter">0{index + 1}</span></div><div className="studio-project-meta"><div><span>{item.type}</span><h3>{item.title}</h3></div><span className="studio-project-description">{item.description}</span></div></a>)}</div>
          <div className="studio-work-feed"><div><span>MORE DIRECTIONS / BNB DESIGN FEED</span><p>Browse concepts by style, industry or the kind of experience you have in mind.</p></div><a href="#inspiration">Explore the inspiration feed <Arrow /></a></div>
        </section>

        <section className="studio-inspiration" id="inspiration"><div className="section-shell"><div className="studio-inspiration-heading"><div><span className="studio-overline">THE BNB IDEA LIBRARY</span><h2>A starting point<br /><em>for what’s next.</em></h2></div><p>Filter, explore and open a direction. When something clicks, send it our way and make it yours.</p></div><GalleryFeed /></div></section>

        <section className="studio-process section-shell" id="approach"><div className="studio-section-index">03 / HOW WE WORK</div><div className="studio-process-main"><div><span className="studio-overline">GOOD WORK, GOOD PEOPLE</span><h2>Clear from<br />day one.<br /><em>Better at<br />every step.</em></h2><a className="studio-primary-link" href="/services#project-form">Let’s talk about your project <Arrow /></a></div><div className="studio-process-list">{process.map((item, index) => <article key={item.title}><span>0{index + 1}</span><div><h3>{item.title}</h3><p>{item.description}</p></div><b>↗</b></article>)}</div></div></section>

        <section className="studio-closing"><div className="section-shell studio-closing-inner"><span className="studio-overline">{closing.eyebrow}</span><h2>{closing.title}<br /><em>{closing.emphasis}</em></h2><a href="/services#project-form">{closing.action} <Arrow diagonal /></a><div className="studio-closing-orbit">BNB ✳ BNB ✳ BNB ✳</div></div></section>
      </main>

      <footer className="studio-footer"><div className="section-shell studio-footer-main"><a className="studio-wordmark studio-footer-brand" href="#top"><img src="/brand/bnb-logo.svg" alt="Board N Byte" className="studio-brand-logo" /><span>BOARD N BYTE<small>INDEPENDENT DIGITAL STUDIO</small></span></a><p>Independent thinking.<br />Digital things that matter.</p><div className="studio-footer-links"><a href="#work">Selected work</a><a href="#capabilities">What we do</a><a href="#approach">Approach</a><a href="/privacy">Privacy</a><a href="mailto:contact.boardnbyte@gmail.com">Email BNB</a></div><a className="studio-back-top" href="#top">BACK TO TOP ↑</a></div><div className="section-shell studio-footer-bottom"><span>© {new Date().getFullYear()} BOARD N BYTE</span><span>DESIGNED TO MOVE YOU FORWARD</span><span>INDIA / WORLDWIDE</span></div></footer>
    </div>
  );
}

export default App;
