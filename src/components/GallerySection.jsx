import { useState } from 'react';
import { OPTIMIZED_MEDIA } from '../constants/optimizedMedia';
import { GALLERY_ITEMS } from '../constants/siteData';
import { useSectionReveal } from '../utils/useSectionReveal';

const INTERIOR_CATEGORIES = [
  'All Spaces',
  'Living Room',
  'Bedroom',
  'Kitchen',
  'Bathroom',
  'Home Office',
  'Foyer, Dining & Hall',
];

function getBentoSpan(idx, filter) {
  if (filter !== 'All Spaces') return 'span-wide';
  const pattern = ['span-hero', 'span-tall', 'span-wide', 'span-wide', 'span-tall', 'span-hero'];
  return pattern[idx % pattern.length];
}

function InteriorEditorialCard({ item, spanClass }) {
  const [flipped, setFlipped] = useState(false);
  const media = OPTIMIZED_MEDIA[item.src];
  const sizesHint =
    spanClass === 'span-hero'
      ? '(max-width: 768px) 92vw, 820px'
      : spanClass === 'span-wide'
        ? '(max-width: 768px) 92vw, 600px'
        : '(max-width: 768px) 92vw, 420px';

  const handleToggle = () => setFlipped((prev) => !prev);
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggle();
    }
  };

  return (
    <article
      className={`interior-editorial-card ${spanClass} ${flipped ? 'flipped' : ''}`}
    >
      <div
        className="interior-flip-stage"
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${item.title} (${item.category}) — ${flipped ? 'show front photograph' : 'view project details'}`}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
      >
        <div className="gallery-card-inner">
          <div className="gallery-card-front">
            <img
              sizes={sizesHint}
              srcSet={media ? media.srcSet : undefined}
              src={media ? media.src : item.src}
              width={media?.width}
              height={media?.height}
              alt={`${item.title} — ${item.category}`}
              loading="lazy"
              decoding="async"
              className="gallery-img"
            />
          </div>
          <div className="gallery-card-back">
            <div className="gallery-back-content">
              <span className="gallery-card-tag">{item.category}</span>
              <h3 className="gallery-card-title">{item.title}</h3>
              <div className="gallery-divider" />
              <p className="gallery-card-desc">{item.desc}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="interior-caption-strip">
        <div className="interior-caption-main">
          <span className="interior-caption-cat">{item.category}</span>
          <span className="interior-caption-title">{item.title}</span>
        </div>
        <button
          type="button"
          className="interior-inspect-btn"
          onClick={handleToggle}
          aria-expanded={flipped}
        >
          {flipped ? 'Photo' : 'Details'}
        </button>
      </div>
    </article>
  );
}

export default function GallerySection() {
  const [revealRef, isVisible] = useSectionReveal();
  const [selectedCategory, setSelectedCategory] = useState('All Spaces');

  const visibleItems = GALLERY_ITEMS.filter((item) => {
    if (selectedCategory === 'All Spaces') return true;
    if (selectedCategory === 'Foyer, Dining & Hall') {
      return (
        item.category === 'Foyer' ||
        item.category === 'Hallway' ||
        item.category === 'Yoga Room' ||
        item.category === 'Dining Room'
      );
    }
    return item.category === selectedCategory;
  });

  return (
    <section
      className="arch-section arch-section--paper"
      id="gallery"
      aria-labelledby="gallery-heading"
    >
      <div
        ref={revealRef}
        className={`arch-container arch-reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="gallery-top-flex">
          <div>
            <h2 id="gallery-heading" className="arch-display-title">
              Lohith Interiors
            </h2>
            <p className="arch-lead-copy" style={{ marginTop: 12, maxWidth: '58ch' }}>
              Explore our residential interiors across kitchens, bedrooms, bathrooms, libraries, and
              foyers. Click or tap any photograph to read its details.
            </p>
          </div>

          <a href="#interiors" className="arch-btn arch-btn--outline">
            View Full Interiors <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="portfolio-filter-group" role="tablist" aria-label="Filter interior spaces">
          {INTERIOR_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`arch-tab-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="interiors-bento-grid">
          {visibleItems.map((item, idx) => (
            <InteriorEditorialCard
              key={item.src}
              item={item}
              spanClass={getBentoSpan(idx, selectedCategory)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
