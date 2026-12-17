import { useState } from 'react';
import { FAQ_ITEMS } from '../constants/siteData';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="section section-even faq-section" id="faq">
      <div className="container faq-container-width">
        <div className="faq-section-header">
          <div className="micro-label">✦ FREQUENTLY ASKED</div>
          <h2 className="section-title faq-title">Frequently Asked Questions</h2>
          <p className="faq-subtitle">
            Quick responses to key service, project execution, and consultation enquiries.
          </p>
        </div>

        <div className="faq-accordion-container">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`faq-card-item ${isOpen ? 'faq-item-expanded' : ''}`}
              >
                <button
                  type="button"
                  className={`faq-question-btn ${isOpen ? 'open' : ''}`}
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-question-text">{item.question}</span>
                  <span className="faq-icon-indicator">{isOpen ? '−' : '+'}</span>
                </button>
                <div className={`faq-answer-wrapper ${isOpen ? 'open' : ''}`}>
                  <div className="faq-answer-inner">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
