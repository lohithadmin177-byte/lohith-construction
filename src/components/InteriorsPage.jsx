import { OPTIMIZED_MEDIA } from '../constants/optimizedMedia';
import { INTERIORS_SHOWCASE } from '../constants/siteData';

export default function InteriorsPage() {
  return (
    <section className="interiors-page" id="interiors">
      <div className="interiors-header">
        <h2 className="interiors-title">LOHITH INTERIORS</h2>
        <p className="interiors-subheading">
          Explore our exclusive gallery of bespoke interior designs, where clean geometric lines meet
          warm luxury lighting.
        </p>
      </div>

      <div className="interiors-grid">
        {INTERIORS_SHOWCASE.map((item) => {
          const media = OPTIMIZED_MEDIA[item.image];
          return (
            <div key={item.title} className={`interior-card ${item.variant}`}>
              <div className="interior-img-wrapper">
                <img
                  src={media ? media.src : item.image}
                  srcSet={media ? media.srcSet : undefined}
                  sizes="(max-width: 768px) 92vw, 300px"
                  width={media?.width}
                  height={media?.height}
                  alt={item.title}
                  className="interior-img"
                  loading="lazy"
                  decoding="async"
                />
                <div className="interior-overlay" />
              </div>
              <div className="interior-details">
                <h3 className="interior-headline">{item.title}</h3>
                <span className="interior-subtitle">{item.subtitle}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
