# COMPONENT INVENTORY — Lohith Construction

Every component in `https://lohith-zeta.vercel.app/` verified from the live DOM and production bundle:

1. **`GoldenCursor` (`.golden-cursor-wrapper`)**
   - Renders `.golden-cursor-glow` (`44×44` lerped follower), `.golden-cursor-dot` (`7×7` instant tracker), and ephemeral `.golden-cursor-ripple` spans on click (`600ms` lifetime).
   - Active only when `(hover: hover) and (pointer: fine)` matches; hidden on touch/coarse devices.

2. **`AirplaneGridCanvas` (`canvas.airplane-grid-canvas`)**
   - Fixed full-viewport (`100vw × 100vh`, `z-index: -1`) 2D canvas rendering 120 ambient background dust particles, 60 drifting constellation nodes (20% amber `#f59e0b`, 80% white) connected within `200px`, up to 6 traveling light pulses, and decaying amber mouse-trail sparks.

3. **`Navbar` (`header.site-header`)**
   - **`.utility-bar`:** Instagram link (`@lohithconstruction`) + Phone link (`+91 93810 34355`, `tel:+919381034355`).
   - **`nav.navbar`:** Brand logo (`/assets/images/newlogo.jpeg` + `LOHITH CONSTRUCTION`), 8 uppercase navigation links (`Home`, `About`, `Portfolio`, `Interiors`, `Engineering`, `Values`, `Materials`, `Connect`), and `Request Estimate` gold CTA (`button.btn.btn-gold.btn-sm`).
   - Adds `.scrolled` class when `window.scrollY > 50`.

4. **`ParticlesBackground` (`canvas#particle-bg`)**
   - Mounted conditionally when `currentView !== "home"` (`#interiors` view). Uses tsParticles v4 configuration (`80` amber `#ffb300` particles, links `distance: 120`, hover `repulse`).

5. **`HeroSection` (`section.hero-section#home`)**
   - Dual responsive `<video>` layers: desktop (`/assets/videos/no.mp4`) with `<canvas class="hero-frame-canvas">` first-frame fallback, and mobile (`/assets/videos/yes.mp4`) with `.hero-legibility-shield`.
   - Centered `.hero-content`: `.hero-label` (`✦ ESTABLISHED 2007`), `h1.hero-title` (`LOHITH CONSTRUCTION`), `.hero-subtitle`, and `.hero-actions` (`Request Estimate` -> `#connect`, `VIEW PROJECTS` -> `#portfolio`).

6. **`BrandAuthority` (`section.section.section-odd.brand-authority#about`)**
   - Two-column 50/50 grid (`gap: 60px`): left column with `.micro-label`, `.section-title`, `.ba-copy`, and `.metrics-bar` (`20+`, `150+`, `50 Yr`, `4.9★`); right column with `.image-wrapper`, `.gold-wireframe`, and `/assets/images/brand-authority-interior.jpg`.

7. **`ProjectsPortfolio` (`section.projects-portfolio#portfolio`)**
   - `.portfolio-header` + `.portfolio-marquee-container` with edge alpha mask and `.portfolio-marquee-track` rendering 10 unique projects repeated 4× (`40` `.portfolio-card` anchor links opening pre-filled WhatsApp inquiries `https://wa.me/919381034355?text=...`). Supports `Ready to Move In` and `SOLD OUT` badges.

8. **`GallerySection` (`section.gallery-section#gallery`)**
   - `.gallery-ambient-glow`, `.gallery-header`, and 4-column `.gallery-grid` of 16 `.gallery-item` 3D flip cards (`perspective: 1000px`, front image + back category tag, title, divider, description).

9. **`QualityTerminal` (`section.section.section-odd.quality-terminal#engineering`)**
   - `.qt-dashboard` (`350px 1fr` split): 3 `.qt-tab` sidebar buttons with animated `.progress-line` and `.qt-viewer` displaying `VERIFIED STANDARD` badge and `.spec-row` grid.

10. **`WhyLohith` (`section.section.section-slate.why-lohith#values`)**
    - 3-column `.wl-grid` of 6 numbered `.wl-card` items (`01`–`06`).

11. **`SpecsMatrix` (`section.section.section-odd.specs-matrix#materials`)**
    - 3-column `.sm-columns` (`Structure & Enclosure`, `Surface & Flooring`, `Plumbing & Electrical`), 4 `spec-item`/`spec-brand` pairs per column.

12. **`Testimonials` (`section.t-section#testimonials`)**
    - `canvas.t-particle-canvas` (40 amber particles) + 4-column `.t-grid`: 8 `.t-card` review cards (overlapping `.t-initial-badge`, 5 gold SVG stars, title, 4-line clamped quote, author/role footer) + 1 gold `.t-card-viewmore` CTA link (`https://www.google.com/search?q=lohith+construction+chennai+reviews`).

13. **`FaqSection` (`section.section.section-even.faq-section#faq`)**
    - Narrow `.faq-container-width` (`850px`) with 8 `.faq-card-item` accordion rows (`+` / `−` toggle).

14. **`DiscoveryHub` (`section.section.section-even.discovery-hub#connect`)**
    - Architectural blueprint grid background + `.dh-glass-panel` (`1000px` max width, 2px top amber gradient bar) + 2-tab `.dh-toggle-switch` (`Get Digital Estimate` / `Visit Headquarters`).
    - Tab 1: 2×2 `.form-grid` (`Full Name`, `Phone Number`, `Plot Location (City/Area)`, `Plot Size (Sq.Ft)`) + full-width `Generate Structural Estimate` gold button.
    - Tab 2: 2-column `.dh-hq` with corporate address, direct line, email, service areas, `Get Directions` ghost button, and embedded Google Maps `<iframe>`.

15. **`InteriorsPage` (`section.interiors-page#interiors`)**
    - Hash-routed subview rendering `.interiors-header` and `.interiors-grid` of 11 `.interior-card` items (`variant-1`, `variant-2`, `variant-3`).

16. **`Footer` (`footer.footer.section-even`)**
    - 3-column `.footer-container` (`2fr 1fr 1fr`): `LOHITH` brand column, `Divisions`, `Company`, plus `.footer-bottom` copyright and developer link.

17. **`WhatsAppWidget` (`a.wa-widget-wrapper`)**
    - Fixed bottom-right (`24px`, mobile `20px / 16px`) `#25d366` circular button linking to `https://wa.me/919381034355`.
