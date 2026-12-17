import { useEffect, useRef, useState } from 'react';
import { OPTIMIZED_MEDIA } from '../constants/optimizedMedia';
import { GALLERY_ITEMS } from '../constants/siteData';

function GalleryFlipCard({ item, index }) {
  const [flipped, setFlipped] = useState(false);
  const media = OPTIMIZED_MEDIA[item.src];

  return (
    <div
      className={`gallery-item ${flipped ? 'flipped' : ''}`}
      onClick={() => setFlipped((prev) => !prev)}
      style={{ transitionDelay: `${(index % 5) * 80}ms` }}
    >
      <div className="gallery-card-inner">
        <div className="gallery-card-front">
          <img
            src={media ? media.src : item.src}
            srcSet={media ? media.srcSet : undefined}
            sizes="(max-width: 600px) 92vw, (max-width: 1100px) 46vw, 310px"
            width={media?.width}
            height={media?.height}
            alt={item.title}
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
  );
}

export default function GallerySection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('gallery-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -50px 0px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="gallery-section" id="gallery">
      <div className="gallery-ambient-glow" />
      <div className="container">
        <div className="gallery-header">
          <h2 className="gallery-title">LOHITH INTERIORS</h2>
          <p className="gallery-subheading">
            A balanced grid showcase of premium architectural interior spaces, exhibiting detail and
            design.
          </p>
        </div>
        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item, idx) => (
            <GalleryFlipCard key={item.title} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
