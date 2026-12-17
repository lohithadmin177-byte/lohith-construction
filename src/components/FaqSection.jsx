import { useState } from 'react';
import { FAQ_ITEMS, WHATSAPP_URL } from '../constants/siteData';
import { useSectionReveal } from '../utils/useSectionReveal';

export default function FaqSection() {
  const [revealRef, isVisible] = useSectionReveal();
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      className="arch-section arch-section--paper"
      id="faq"
      aria-labelledby="faq-heading"
    >
      <div
        ref={revealRef}
        className={`arch-container arch-reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="faq-split-grid">
          <div className="faq-sticky-intro">
            <h2 id="faq-heading" className="arch-display-title">
              Frequently Asked Questions
            </h2>
            <p className="arch-lead-copy">
              Clear answers on our Chennai service areas, construction supervision, 50-year
              structural warranty, and bank loan assistance.
            </p>
            <div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="arch-btn arch-btn--outline"
              >
                Ask an Engineer on WhatsApp
              </a>
            </div>
          </div>

          <div className="faq-editorial-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="faq-editorial-item">
                  <button
                    type="button"
                    className={`faq-editorial-trigger faq-question-btn ${isOpen ? 'open' : ''}`}
                    onClick={() => toggleItem(idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>
                    <span className="faq-editorial-plus" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  <div className={`faq-editorial-panel ${isOpen ? 'open' : ''}`}>
                    <div className="faq-editorial-panel-inner">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
