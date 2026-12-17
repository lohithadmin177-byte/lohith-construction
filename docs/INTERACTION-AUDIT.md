# INTERACTION AND ANIMATION AUDIT — Lohith Construction

Documented from `https://lohith-zeta.vercel.app/` runtime behaviour, `index-CNwL_Xla.css`, and `index-CbjUjGsy.js`.

## 1. Page Load & Hero Animations
- **Hero Video Fade-In (`.hero-video-card`):** `@keyframes revealMedia` from `opacity: 0` to `1` over `1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)` with `0.2s` delay (`forwards`).
- **Hero Content Entrance (`.hero-content`):** `@keyframes settleContent` from `opacity: 0; transform: translateY(30px)` to `opacity: 1; transform: translateY(0)` over `1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)` with `0.6s` delay (`forwards`). On mobile (`<=768px`), animation is disabled (`opacity: 1; transform: none; animation: none`).
- **Hero Video Playback Resilience:**
  - Captures frame 1 onto `canvas.hero-frame-canvas` on `loadeddata`, hides canvas on `playing` or `play()` resolution.
  - Registers fallback `touchstart` / `click` listeners to start playback if browser autoplay is blocked.
  - Uses `IntersectionObserver` (`threshold: 0.3`) to pause video when scrolled out of view and resume when visible.

## 2. Scroll-Triggered & Continuous Animations
- **Sticky Header Shrink:** Scroll listener toggles `.site-header.scrolled` when `window.scrollY > 50` (transitions navbar padding `18px 40px` -> `12px 40px`, background `#0a0a0a80` -> `#0a0a0ab3`, utility bar `36px` -> `30px` over `0.3s`).
- **Smooth Anchor Scrolling:** `html { scroll-behavior: smooth; scroll-padding-top: 130px; }` (`90px` `<=768px`, `70px` `<=480px`).
- **Gallery Staggered Reveal:** `IntersectionObserver` (`threshold: 0.05`, `rootMargin: "0px 0px -50px 0px"`) adds `.gallery-visible` to `#gallery` once intersected; each `.gallery-item` transitions `opacity` and `transform` over `0.8s cubic-bezier(0.25, 1, 0.5, 1)` with `transitionDelay: (index % 5) * 80 ms`.
- **Portfolio Infinite Marquee:** `.portfolio-marquee-track` animates `translate(0)` -> `translate(-25%)` over `25s linear infinite`; pauses on `:hover` (`animation-play-state: paused`).
- **Engineering Tab Progress Line:** Active `.qt-tab.active .progress-line` runs `@keyframes tickProgress` (`translateY(-100%)` -> `translateY(100%)`) over `2s linear infinite`.
- **Background Constellation Canvas (`AirplaneGridCanvas`):** `requestAnimationFrame` loop with scroll parallax (`scrollY * 0.1` dust, `scrollY * 0.3` nodes) and mouse parallax (`offset * 0.02`).
- **Testimonials Particle Canvas (`.t-particle-canvas`):** 40 amber particles bouncing off canvas edges with dynamic connecting lines (`opacity = 0.08 * (1 - dist / 150)`).

## 3. Hover, Click & Interactive Controls
- **Custom Golden Cursor (`GoldenCursor`):**
  - Inner dot tracks `clientX/clientY` directly (`translate3d`).
  - Outer glow ring lerps at `0.15` per animation frame.
  - Hovering `A`, `BUTTON`, `INPUT`, `TEXTAREA`, `.btn`, `[role="button"]` applies `.hovered` (`dot` `7px -> 12px`, `glow` `44px -> 64px`).
  - `mousedown` applies `.active` (`dot` `5px`, `glow` `32px`) and spawns `.golden-cursor-ripple` (`goldenPulse` `0.55s` expansion to `90px`, cleaned up at `600ms`).
- **Navbar Links:** `::after` gold underline grows `width: 0 -> 100%` over `0.3s cubic-bezier(0.16, 1, 0.3, 1)` on hover or `.active`.
- **Buttons:** `.btn-gold` / `.btn-ghost` / `.btn-hero-primary` / `.btn-hero-secondary` lift `translateY(-2px)` on hover (`0.3s`).
- **Brand Authority Wireframe:** `.image-wrapper:hover .gold-wireframe` shifts `translate(10px, -10px)` (`0.3s`).
- **Portfolio Cards:** Hover shifts card `translateY(-8px)` (`0.4s`) and zooms image `scale(1.05)` (`0.6s`) while adjusting contrast/brightness/sepia filter.
- **Gallery 3D Flip Cards:** Hover on `@media (hover: hover)` or click (toggling `.flipped`) rotates `.gallery-card-inner` `rotateY(180deg)` over `0.6s cubic-bezier(0.4, 0, 0.2, 1)`.
- **Engineering Standards Tabs:** Clicking `.qt-tab` switches active tab state (`0`, `1`, `2`) and updates `.qt-viewer` header & `.spec-row` items.
- **FAQ Accordion:** Clicking `.faq-question-btn` toggles single-open index (`activeIndex === index ? null : index`), rotating `.faq-icon-indicator` `180deg` (`+` <-> `−`) and expanding `.faq-answer-wrapper` (`max-height: 0 -> 250px` over `0.4s`, `opacity: 0 -> 1` over `0.3s`).
- **Discovery Hub Tabs (`#connect`):** Clicking `Get Digital Estimate` / `Visit Headquarters` switches `.toggle-btn.active` and swaps between `.dh-form` and `.dh-hq`.
- **Origin Gaps Noted & Resolved in Reproduction:**
  - In the original site, `Request Estimate` (navbar), `Generate Structural Estimate` (`#connect`), and `Get Directions` (`#connect`) had no click handlers attached. In the reproduction, `Request Estimate` navigates smoothly to `#connect` (even from `#interiors`), `Generate Structural Estimate` validates inputs and opens a pre-filled WhatsApp conversation (`https://wa.me/919381034355?text=...`) with confirmation feedback, and `Get Directions` opens Google Maps directions.
