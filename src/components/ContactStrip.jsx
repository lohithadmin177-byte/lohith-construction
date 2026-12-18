import { useSectionReveal } from '../utils/useSectionReveal';

const CONTACT_CARDS = [
  {
    id: 'location',
    href: 'https://maps.app.goo.gl/GgRbsYH8S7VgjzL68?g_st=aw',
    label: 'LOCATION ↗',
    heading: 'Lohith Construction',
    subtitle: 'View on Google Maps / Tap to get directions',
    ariaLabel: 'Lohith Construction — View on Google Maps / Tap to get directions',
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="24"
        height="24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 21s-6-5.35-6-10.5a6 6 0 1 1 12 0C18 15.65 12 21 12 21Z" />
        <circle cx="12" cy="10.5" r="2.25" />
      </svg>
    ),
  },
  {
    id: 'instagram',
    href: 'https://www.instagram.com/lohithconstruction?jplx=Mnlpcng1MzIyMnA0',
    label: 'INSTAGRAM ↗',
    heading: '@lohithconstruction',
    subtitle: 'Official Construction Feed',
    ariaLabel: '@lohithconstruction — Official Construction Feed on Instagram',
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="24"
        height="24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" ry="5.5" />
        <circle cx="12" cy="12" r="4.25" />
        <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export default function ContactStrip() {
  const [revealRef, isVisible] = useSectionReveal();

  return (
    <section
      className="contact-strip-section"
      aria-label="Direct location and social channels"
    >
      <div className="contact-strip-ambient" aria-hidden="true" />
      <div
        ref={revealRef}
        className={`arch-container arch-reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="contact-strip-grid">
          {CONTACT_CARDS.map((card) => (
            <a
              key={card.id}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-strip-card"
              aria-label={card.ariaLabel}
            >
              <span className="contact-strip-icon-ring" aria-hidden="true">
                {card.icon}
              </span>
              <span className="contact-strip-label">{card.label}</span>
              <h3 className="contact-strip-heading">{card.heading}</h3>
              <p className="contact-strip-subtitle">{card.subtitle}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
