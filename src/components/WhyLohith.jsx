import { OPTIMIZED_MEDIA } from '../constants/optimizedMedia';
import { VALUE_PROPOSITIONS } from '../constants/siteData';
import { useSectionReveal } from '../utils/useSectionReveal';

const TRUST_IMG = OPTIMIZED_MEDIA['/projects/indi.jpeg'];

export default function WhyLohith() {
  const [revealRef, isVisible] = useSectionReveal();

  return (
    <section
      className="arch-section arch-section--paper"
      id="values"
      aria-labelledby="values-heading"
    >
      <div
        ref={revealRef}
        className={`arch-container arch-reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <h2 id="values-heading" className="arch-display-title" style={{ maxWidth: '22ch' }}>
          Why Choose Lohith Construction
        </h2>

        <div className="trust-split-grid">
          <div className="trust-visual-column">
            <div className="trust-photo-wrap">
              <img
                sizes="(max-width: 1100px) 92vw, 480px"
                srcSet={TRUST_IMG ? TRUST_IMG.srcSet : undefined}
                src={TRUST_IMG ? TRUST_IMG.src : '/projects/indi.jpeg'}
                width={TRUST_IMG?.width}
                height={TRUST_IMG?.height}
                alt="Completed residential development built by Lohith Construction in Perumbakkam, Chennai"
                loading="lazy"
                decoding="async"
              />
            </div>

            <p className="trust-warranty-statement">
              We are the only construction company in Tamil Nadu offering a{' '}
              <span className="trust-warranty-highlight">50-year structural warranty</span>.
            </p>

            <div className="trust-stat-matrix">
              <div className="trust-stat-box">
                <span className="trust-stat-val">20+</span>
                <span className="trust-stat-lbl">Years of Excellence</span>
              </div>
              <div className="trust-stat-box">
                <span className="trust-stat-val">150+</span>
                <span className="trust-stat-lbl">Structures Delivered</span>
              </div>
              <div className="trust-stat-box">
                <span className="trust-stat-val">50 Yr</span>
                <span className="trust-stat-lbl">Structural Warranty</span>
              </div>
              <div className="trust-stat-box">
                <span className="trust-stat-val">4.9★</span>
                <span className="trust-stat-lbl">Average Rating</span>
              </div>
            </div>
          </div>

          <div className="trust-guarantees-list">
            {VALUE_PROPOSITIONS.map((item) => (
              <div key={item.title} className="trust-guarantee-row trust-guarantee-row--plain">
                <h3 className="trust-row-title">{item.title}</h3>
                <p className="trust-row-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
