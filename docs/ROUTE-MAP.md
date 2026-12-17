# ROUTE MAP — Lohith Construction

Source inspected: `https://lohith-zeta.vercel.app/`

## Routing Architecture

The website is a **single-page React application (SPA)** built with Vite. It does not use `react-router` or file-based multi-page routing; instead, the root `App` component reads `window.location.hash` and listens to `hashchange` events:

- When `window.location.hash === "#interiors"`, `currentView` switches to `"interiors"`, scrolls smoothly to `{ top: 0, behavior: "smooth" }`, activates the `#particle-bg` tsParticles canvas, and renders the `<InteriorsPage />` view inside `<main>`.
- For any other URL/hash (`""`, `"#home"`, `"#about"`, `"#portfolio"`, `"#engineering"`, `"#values"`, `"#materials"`, `"#testimonials"`, `"#faq"`, `"#connect"`), `currentView` is `"home"` and `<main>` renders all 10 homepage sections sequentially.
- **Note on sub-routes / 404s:** No separate pathname routes (e.g., `/about`, `/contact`, `/projects`) exist in the application router. Vercel serves `index.html` for `/` and static assets under `/assets/*`, `/projects/*`, and `/fff.png`.

---

## Verified Views & Anchor Routes

### 1. `/` (and `#home`, `#about`, `#portfolio`, `#engineering`, `#values`, `#materials`, `#testimonials`, `#faq`, `#connect`)
- **URL:** `https://lohith-zeta.vercel.app/`
- **Page Title:** `Lohith Construction - Premium Architectural Firm`
- **Purpose:** Primary corporate landing page presenting company credentials, project marquee, interior 3D flip gallery, engineering standards terminal, value propositions, material specifications, client reviews, FAQs, and project inquiry/headquarters hub.
- **Section Sequence (inside `<main>`):**
  1. `#home` — `HeroSection` (`section.hero-section`)
  2. `#about` — `BrandAuthority` (`section.section.section-odd.brand-authority`)
  3. `#portfolio` — `ProjectsPortfolio` (`section.projects-portfolio`)
  4. `#gallery` — `GallerySection` (`section.gallery-section`)
  5. `#engineering` — `QualityTerminal` (`section.section.section-odd.quality-terminal`)
  6. `#values` — `WhyLohith` (`section.section.section-slate.why-lohith`)
  7. `#materials` — `SpecsMatrix` (`section.section.section-odd.specs-matrix`)
  8. `#testimonials` — `Testimonials` (`section.t-section`)
  9. `#faq` — `FaqSection` (`section.section.section-even.faq-section`)
  10. `#connect` — `DiscoveryHub` (`section.section.section-even.discovery-hub`)
- **Persistent Shell Components:**
  - `GoldenCursor` (`.golden-cursor-wrapper`)
  - `AirplaneGridCanvas` (`canvas.airplane-grid-canvas`)
  - `Navbar` (`header.site-header` with `.utility-bar` + `nav.navbar`)
  - `Footer` (`footer.footer.section-even`)
  - `WhatsAppWidget` (`a.wa-widget-wrapper`)
- **Images & Media Assets:**
  - Favicon: `/fff.png`
  - Navbar Logo: `/assets/images/newlogo.jpeg`
  - Hero Videos: `/assets/videos/no.mp4` (desktop), `/assets/videos/yes.mp4` (mobile)
  - About Image: `/assets/images/brand-authority-interior.jpg`
  - Portfolio Marquee (10 unique project photos repeated 4×): `/projects/IMG_2758.jpeg`, `/projects/ved.jpg`, `/projects/jj.jpeg`, `/projects/dar.jpg`, `/projects/indi.jpeg`, `/projects/bc5ea388-f91a-4d9c-9c3b-a7c45e653aec.jpeg`, `/projects/anna.jpg`, `/projects/sho.jpg`, `/projects/po.jpg`, `/projects/goldencastle.png`
  - Gallery Grid (16 interior photos): `/projects/IMG_3314.jpeg`, `/projects/1 (3).jpeg`, `/projects/IMG_3321.jpeg`, `/projects/1 (7).jpeg`, `/projects/IMG_3316.jpeg`, `/projects/1 (1).jpeg`, `/projects/1 (6).jpeg`, `/projects/jap.jpeg`, `/projects/1 (2).jpeg`, `/projects/1 (5).jpeg`, `/projects/1 (4).jpeg`, `/projects/1 (8).jpeg`, `/projects/1 (9).jpeg`, `/projects/1 (10).jpeg`, `/projects/1 (11).jpeg`, `/projects/1 (12).jpeg`
- **Internal Links:**
  - Navbar Logo: `#home`
  - Navbar Links: `#home`, `#about`, `#portfolio`, `#interiors`, `#engineering`, `#values`, `#materials`, `#connect`
  - Hero CTAs: `#connect` (`Request Estimate`), `#portfolio` (`VIEW PROJECTS`)
  - Footer Divisions: `#portfolio` (×3)
  - Footer Company: `#about`, `#engineering`
- **External Links:**
  - Utility bar Instagram: `https://www.instagram.com/lohithconstruction/`
  - Utility bar Phone: `tel:+919381034355`
  - Portfolio cards (each of 10 unique projects): `https://wa.me/919381034355?text=Hi%20Lohith%20Construction%2C%20I%20am%20interested%20in%20knowing%20more%20about%20the%20%22<ProjectName>%22%20project.`
  - Testimonials View More card: `https://www.google.com/search?q=lohith+construction+chennai+reviews`
  - Discovery Hub Headquarters Google Maps Embed: `https://www.google.com/maps/embed?pb=...`
  - Footer Instagram: `https://www.instagram.com/lohithconstruction/`
  - Footer Developer credit: `https://www.instagram.com/intellex.web/`
  - Floating WhatsApp Widget: `https://wa.me/919381034355`
- **Interactive Elements:**
  - Scroll listener toggling `.site-header.scrolled` at `scrollY > 50`
  - Engineering Standards 3-tab selector (`.qt-tab`)
  - Gallery 16-card 3D flip (hover on desktop, click `.flipped` toggle) + IntersectionObserver reveal (`.gallery-visible`)
  - Portfolio marquee continuous scroll with hover pause
  - FAQ 8-item single-open accordion (`.faq-question-btn`)
  - Discovery Hub 2-tab switch (`Get Digital Estimate` / `Visit Headquarters`), 4 form inputs, `Generate Structural Estimate` button, `Get Directions` button
  - Custom Golden Cursor + click ripple + AirplaneGridCanvas + Testimonials particle canvas
- **Mobile Behaviour (`<=768px` / `<=480px`):**
  - `.navbar-links` hidden (`display: none`); no hamburger drawer exists; only logo + `Request Estimate` CTA remain.
  - `.utility-bar` shrinks to `32px` at `<=768px` and hides (`display: none`) at `<=480px`.
  - `.hero-video-desktop` hides; `.hero-video-mobile` (`/assets/videos/yes.mp4`) and `.hero-legibility-shield` activate.
  - Multi-column grids stack to 2 columns (`<=1024px`/`<=1100px`) and 1 column (`<=768px`/`<=650px`/`<=600px`).
  - `.qt-sidebar` switches to horizontal scrollable tab strip.
  - `.golden-cursor-wrapper` hides (`display: none`) on touch/coarse pointer devices.

---

### 2. `/#interiors`
- **URL:** `https://lohith-zeta.vercel.app/#interiors`
- **Page Title:** `Lohith Construction - Premium Architectural Firm`
- **Purpose:** Dedicated interiors gallery view displaying 11 bespoke interior design cards over a tsParticles amber network background.
- **Section Sequence (inside `<main>`):**
  1. `#interiors` — `InteriorsPage` (`section.interiors-page`)
- **Additional Shell Component:**
  - `ParticlesBackground` (`canvas#particle-bg`, initialized via `@tsparticles` v4.3.1 when `currentView !== "home"`)
- **Images & Assets Referenced in Original Source:**
  - 11 interior cards:
    - `/projects/IMG_3312.jpeg` *(404 on original server)*
    - `/projects/IMG_3313.jpeg` *(404 on original server)*
    - `/projects/IMG_3314.jpeg` *(200 OK)*
    - `/projects/IMG_3315.jpeg` *(404/unavailable on original server)*
    - `/projects/IMG_3315 (1).jpeg` *(404 on original server)*
    - `/projects/IMG_3316.jpeg` *(200 OK)*
    - `/projects/IMG_3317.jpeg` *(404 on original server)*
    - `/projects/IMG_3318.jpeg` *(checking/unavailable on original server)*
    - `/projects/IMG_3319.jpeg` *(unavailable on original server)*
    - `/projects/IMG_3320.jpeg` *(unavailable on original server)*
    - `/projects/IMG_3321.jpeg` *(200 OK)*
- **Internal & External Links:** Shares persistent `Navbar` and `Footer` and `WhatsAppWidget`. Clicking any non-`#interiors` nav link (`#home`, `#about`, `#portfolio`, `#engineering`, `#values`, `#materials`, `#connect`) changes `window.location.hash` away from `#interiors`, returning `currentView` to `"home"` and scrolling to the target section.
- **Interactive Elements:** Card hover elevation (`translateY(-8px)`), image zoom (`scale(1.05)`), tsParticles repulse hover interaction (`distance: 80`).
- **Mobile Behaviour:** `.interiors-grid` uses `repeat(auto-fill, minmax(240px, 1fr))` with `20px` gap and `padding: 100px 16px 60px`.
