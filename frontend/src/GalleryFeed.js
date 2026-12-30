import { useEffect, useMemo, useState } from 'react';
import StudioMedia from './StudioMedia';
import { services } from './servicesData';
import { galleryConcepts, galleryStyles } from './galleryData';
import './GalleryFeed.css';

const Arrow = () => (
  <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 15 15 5M6 5h9v9" />
  </svg>
);

function GalleryFeed({ compact = false }) {
  const [category, setCategory] = useState('all');
  const [style, setStyle] = useState('All styles');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return undefined;
    const onKeyDown = (event) => { if (event.key === 'Escape') setSelected(null); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);
  const visible = useMemo(() => {
    const source = compact
      ? galleryConcepts.filter((item, index, items) => items.findIndex((other) => other.serviceId === item.serviceId) === index)
      : galleryConcepts;

    const filtered = source.filter((item) => {
      const matchesCategory = category === 'all' || category === item.serviceId;
      const matchesStyle = style === 'All styles' || style === item.style;
      const term = search.trim().toLowerCase();
      const matchesSearch = !term ||
        [item.title, item.subtitle, item.category, item.style, item.mood].some((value) => value.toLowerCase().includes(term));
      return matchesCategory && matchesStyle && matchesSearch;
    });
    if (sort === 'alphabetical') return filtered.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === 'category') return filtered.sort((a, b) => a.category.localeCompare(b.category) || a.title.localeCompare(b.title));
    return filtered;
  }, [compact, category, style, search, sort]);

  return (
    <div className={compact ? 'inspo-feed inspo-feed-compact' : 'inspo-feed'}>
      {!compact && (
        <div className="inspo-filters">
          <div className="inspo-tabs" role="group" aria-label="Filter designs by service category">
            <button className={category === 'all' ? 'active' : ''} type="button" aria-pressed={category === 'all'} onClick={() => setCategory('all')}>All designs <span>{galleryConcepts.length}</span></button>
            {services.map((service) => (
              <button key={service.id} className={category === service.id ? 'active' : ''} type="button" aria-pressed={category === service.id} onClick={() => setCategory(service.id)}>
                {service.label}
              </button>
            ))}
          </div>
          <div className="inspo-search-row">
            <label className="inspo-search">
              <span className="inspo-sr">Search design ideas</span>
              <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="9" cy="9" r="6" /><path d="m13.5 13.5 4 4" /></svg>
              <input type="search" value={search} placeholder="Search ideas, styles..." onChange={(event) => setSearch(event.target.value)} />
            </label>
            <label className="inspo-style-control">
              <span className="inspo-sr">Filter by visual style</span>
              <select value={style} onChange={(event) => setStyle(event.target.value)}>{galleryStyles.map((item) => <option key={item}>{item}</option>)}</select>
            </label>
            <label className="inspo-style-control inspo-sort-control">
              <span className="inspo-sr">Sort concepts</span>
              <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort concepts">
                <option value="featured">Featured</option>
                <option value="alphabetical">A–Z</option>
                <option value="category">Category</option>
              </select>
            </label>
            <span className="inspo-count" aria-live="polite">{visible.length} VISUAL CONCEPTS</span>
          </div>
        </div>
      )}

      <div className="inspo-grid">
        {visible.map((item, index) => (
          <button className="inspo-card" key={item.id} type="button" onClick={() => setSelected(item)} aria-label={'Explore ' + item.title + ' ' + item.subtitle}>
            <span className="inspo-card-image">
              <StudioMedia media={item.media || { type: 'image', src: item.image, alt: item.title + ' — ' + item.subtitle + ' concept website preview' }} />
              <span className="inspo-image-hover">Explore concept <Arrow /></span>
              <span className="inspo-image-label">DESIGN CONCEPT</span>
            </span>
            <span className="inspo-card-content">
              <span className="inspo-card-meta">{item.category.toUpperCase()} <span>·</span> {item.style.toUpperCase()}</span>
              <span className="inspo-card-title">{item.title} <span aria-hidden="true">↗</span></span>
              <span className="inspo-card-subtitle">{item.subtitle}</span>
              <span className="inspo-swatches" aria-label={'Color palette: ' + item.colors.join(', ')}>
                {item.colors.map((color) => <i key={color} style={{ background: color }} />)}
              </span>
            </span>
          </button>
        ))}
      </div>

      {selected && (
        <div className="inspo-modal-backdrop" role="presentation" onClick={() => setSelected(null)}>
          <section className="inspo-modal" role="dialog" aria-modal="true" aria-labelledby="inspo-modal-title" onClick={(event) => event.stopPropagation()}>
            <button className="inspo-close" type="button" aria-label="Close concept details" onClick={() => setSelected(null)}>×</button>
            <div className="inspo-modal-image"><StudioMedia media={selected.media || { type: 'image', src: selected.image, alt: selected.title + ' website design concept' }} /></div>
            <div className="inspo-modal-detail">
              <span className="inspo-modal-label">{selected.category.toUpperCase()} / {selected.style.toUpperCase()} / DESIGN DIRECTION</span>
              <h3 id="inspo-modal-title">{selected.title}</h3>
              <strong className="inspo-modal-subtitle">{selected.subtitle}</strong>
              <p>{selected.description}</p>
              <div className="inspo-modal-palette">{selected.colors.map((color) => <span key={color}><i style={{background:color}} />{color.toUpperCase()}</span>)}</div>
              <a className="inspo-modal-cta" href={'/services?service=' + encodeURIComponent(selected.serviceId) + '&package=custom&reference=' + encodeURIComponent(selected.id) + '#enquiry'}>Make this direction yours <Arrow /></a>
              <small>We’ll tailor the visual direction, content and functionality to your business. This is inspiration—not a pre-built template.</small>
            </div>
          </section>
        </div>
      )}

      {!visible.length && <div className="inspo-empty">No concepts match those filters. Try another service or style.</div>}

      <p className="inspo-disclaimer">Original BNB design concepts for visual inspiration, not launched client projects or interactive demos. Final design, features and deliverables are agreed per project.</p>

      {compact && (
        <a className="inspo-view-all" href="#inspiration">Explore the full design feed <span>12 CONCEPTS / 6 SERVICES</span> <Arrow /></a>
      )}

    </div>
  );
}

export default GalleryFeed;
