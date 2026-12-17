import { useEffect, useRef } from 'react';
import {
  BADGE_COLORS,
  GOOGLE_REVIEWS_URL,
  TESTIMONIALS,
} from '../constants/siteData';

function StarRating({ rating }) {
  return (
    <div className="t-stars">
      {Array.from({ length: 5 }, (_, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          className={`t-star ${idx < rating ? 'filled' : 'empty'}`}
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialsCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId;
    let isVisible = false;
    const particles = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 40; i += 1) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 0.5,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = 'rgba(255, 179, 0, 0.3)';
      ctx.beginPath();
      for (const p of particles) {
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
          if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        }
        ctx.moveTo(p.x + p.r, p.y);
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      }
      ctx.fill();

      ctx.lineWidth = 0.6;
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const dx = a.x - b.x;
          if (dx > 150 || dx < -150) continue;
          const dy = a.y - b.y;
          if (dy > 150 || dy < -150) continue;
          const distSq = dx * dx + dy * dy;
          if (distSq < 22500) {
            const dist = Math.sqrt(distSq);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(255, 179, 0, ${0.08 * (1 - dist / 150)})`;
            ctx.stroke();
          }
        }
      }

      if (isVisible && !reducedMotion && !document.hidden) {
        rafId = requestAnimationFrame(render);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(render);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="t-particle-canvas" />;
}

export default function Testimonials() {
  return (
    <section className="t-section" id="testimonials">
      <TestimonialsCanvas />
      <div className="container">
        <div className="t-header">
          <h2 className="t-title">Trusted by Our Clients</h2>
          <p className="t-subheading">
            See what homeowners, businesses, and developers have to say about our quality
            workmanship and reliable service.
          </p>
        </div>

        <div className="t-grid">
          {TESTIMONIALS.map((item, idx) => {
            const bgColor = BADGE_COLORS[idx % BADGE_COLORS.length];
            return (
              <div key={`${item.author}-${idx}`} className="t-card">
                <div className="t-badge-container">
                  <div className="t-initial-badge" style={{ backgroundColor: bgColor }}>
                    {item.initial}
                  </div>
                </div>
                <div className="t-stars-wrapper">
                  <StarRating rating={item.rating} />
                </div>
                <h4 className="t-card-title">{item.title}</h4>
                <p className="t-quote">"{item.quote}"</p>
                <div className="t-client-info">
                  <span className="t-client-name">{item.author}</span>
                  <span className="t-client-role">{item.role}</span>
                </div>
              </div>
            );
          })}

          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="t-card t-card-viewmore"
          >
            <div className="t-viewmore-icon-wrapper">
              <svg className="t-viewmore-arrow" viewBox="0 0 24 24">
                <path
                  d="M5 12h14M12 5l7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </div>
            <div className="t-viewmore-text">
              <h3 className="t-viewmore-heading">View More</h3>
              <p className="t-viewmore-sub">Read More Client Reviews</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
