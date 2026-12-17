import { useState } from 'react';
import { GOOGLE_REVIEWS_URL, TESTIMONIALS } from '../constants/siteData';
import { useSectionReveal } from '../utils/useSectionReveal';

export default function Testimonials() {
  const [revealRef, isVisible] = useSectionReveal();
  const [activeIndex, setActiveIndex] = useState(0);

  const featured = TESTIMONIALS[activeIndex];
  const total = TESTIMONIALS.length;

  const handlePrev = () => setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  const handleNext = () => setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));

  return (
    <section
      className="arch-section arch-section--stone"
      id="testimonials"
      aria-labelledby="testimonials-heading"
    >
      <div
        ref={revealRef}
        className={`arch-container arch-reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="gallery-top-flex" style={{ marginBottom: 0 }}>
          <div>
            <h2 id="testimonials-heading" className="arch-display-title">
              Trusted by Our Clients
            </h2>
            <p className="arch-lead-copy" style={{ marginTop: 12, maxWidth: '58ch' }}>
              See what homeowners, commercial clients, and property developers say about working
              with our team.
            </p>
          </div>

          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="arch-btn arch-btn--outline"
          >
            Read Google Reviews <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="testimonials-stage">
          <div className="testimonial-featured-box">
            <div>
              <div className="testimonial-quote-mark" aria-hidden="true">
                “
              </div>
              <div
                className="testimonial-rating-line"
                aria-label={`${featured.rating} out of 5 stars`}
              >
                <span className="testimonial-rating-stars">★★★★★</span>
                <span>{featured.title}</span>
              </div>
              <blockquote className="testimonial-featured-quote">{featured.quote}</blockquote>
            </div>

            <div className="testimonial-featured-meta">
              <div>
                <div className="testimonial-author-name">{featured.author}</div>
                <div className="testimonial-author-role">{featured.role}</div>
              </div>

              <div className="testimonial-controls">
                <span className="testimonial-index-pill">
                  {activeIndex + 1} of {total}
                </span>
                <button
                  type="button"
                  className="testimonial-nav-btn"
                  onClick={handlePrev}
                  aria-label="Previous client review"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="testimonial-nav-btn"
                  onClick={handleNext}
                  aria-label="Next client review"
                >
                  →
                </button>
              </div>
            </div>
          </div>

          <div className="testimonial-directory">
            <div className="testimonial-selector-list" role="tablist" aria-label="Select client review">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={`${item.author}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === idx}
                  className={`testimonial-selector-item ${activeIndex === idx ? 'active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="testimonial-selector-name">{item.author}</span>
                  <span className="testimonial-selector-tag">{item.role}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
