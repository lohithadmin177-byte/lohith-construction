import { OPTIMIZED_MEDIA } from '../constants/optimizedMedia';
import { INTERIORS_SHOWCASE, WHATSAPP_URL } from '../constants/siteData';

const SHOWCASE_SPANS = ['variant-wide', 'variant-tall', 'variant-half', 'variant-half', 'variant-tall', 'variant-wide'];

export default function InteriorsPage() {
  return (
    <section
      className="interiors-page arch-interiors-page"
      id="interiors"
      aria-labelledby="interiors-page-heading"
    >
      <div className="arch-container">
        <div className="interiors-page-back-bar">
          <a href="#home" className="arch-btn arch-btn--outline">
            <span aria-hidden="true">←</span> Back to Home
          </a>
          <a
            href={`${WHATSAPP_URL}?text=${encodeURIComponent(
              'Hi Lohith Construction, I would like to discuss interior design for my home.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="arch-btn arch-btn--primary"
          >
            Enquire Interiors on WhatsApp
          </a>
        </div>

        <div style={{ maxWidth: '64ch' }}>
          <h2 id="interiors-page-heading" className="arch-display-title">
            Lohith Interiors
          </h2>
          <p className="arch-lead-copy" style={{ marginTop: 14 }}>
            Explore our collection of finished interior spaces, featuring custom woodwork, marble
            finishes, and warm lighting design.
          </p>
        </div>

        <div className="interiors-showcase-mosaic">
          {INTERIORS_SHOWCASE.map((item, idx) => {
            const media = OPTIMIZED_MEDIA[item.image];
            const spanClass = SHOWCASE_SPANS[idx % SHOWCASE_SPANS.length];
            const sizesHint =
              spanClass === 'variant-wide'
                ? '(max-width: 768px) 92vw, 720px'
                : '(max-width: 768px) 92vw, 540px';

            return (
              <article key={item.image} className={`interiors-showcase-item ${spanClass}`}>
                <div className="interiors-showcase-media">
                  <img
                    sizes={sizesHint}
                    srcSet={media ? media.srcSet : undefined}
                    src={media ? media.src : item.image}
                    width={media?.width}
                    height={media?.height}
                    alt={`${item.title} — ${item.category}`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="interiors-showcase-meta">
                  <span className="interiors-showcase-cat">{item.category}</span>
                  <h3 className="interiors-showcase-title">{item.title}</h3>
                  <span className="interiors-showcase-sub">{item.subtitle}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
