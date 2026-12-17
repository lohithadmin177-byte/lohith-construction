# TECHNOLOGY AND SOURCE ANALYSIS — Lohith Construction

Source inspected: `https://lohith-zeta.vercel.app/`

## Observed Production Stack (Verified from HTML, CSS, and JS Bundles)

- **Build Tool:** Vite (module entry `/assets/index-CbjUjGsy.js`, single bundled CSS `/assets/index-CNwL_Xla.css`, dynamic chunk imports with `__vite__mapDeps` and `vite:preloadError`).
- **UI Framework:** React 19 (`react/jsx-runtime` using `Symbol.for("react.transitional.element")` and `React.StrictMode` via `createRoot`).
- **Routing:** Native `window.location.hash` + `hashchange` listener in root `App` component (toggles between `home` and `interiors` views; no external router library).
- **Styling:** Plain CSS3 with CSS Custom Properties (`:root` variables) and standard responsive `@media (width<=...)` range syntax. No Tailwind CSS, CSS-in-JS, or UI component library (MUI/Chakra/Shadcn) is used.
- **Typography Provider:** Google Fonts (`Outfit` weights 300–800 and `Plus Jakarta Sans` weights 300–700).
- **Particle & Canvas Systems:**
  - `@tsparticles` / `tsparticles` v`4.3.1` (dynamically chunk-loaded for `#particle-bg` on the `#interiors` view, configured with 80 amber `#ffb300` particles, density 800, linked distance 120, hover repulse).
  - Custom HTML5 `<canvas>` 2D animation in `AirplaneGridCanvas` (`canvas.airplane-grid-canvas`, fixed viewport, 60 constellation nodes, 120 ambient dust dots, 6 active traveling pulses, scroll/mouse parallax, and mouse trail amber particles).
  - Custom HTML5 `<canvas>` 2D animation in `Testimonials` (`canvas.t-particle-canvas`, 40 amber particles with distance-150 connecting lines).
- **Icons & Graphics:** Inline `<svg>` elements for utility bar Instagram & Phone icons, testimonial 5-star ratings, testimonial "View More" arrow, and floating WhatsApp icon; Unicode `✦` and `📍` glyphs for section micro-labels and project locations.
- **Maps Integration:** Google Maps Embed `<iframe>` in the `Visit Headquarters` tab of `#connect`.
- **Hosting:** Vercel (`lohith-zeta.vercel.app`).
- **Form / Backend Integrations:** None detected in the original bundle. The `#connect` form uses native `<form>` without `action` or `onSubmit` handler and a `type="button"` submit button (`Generate Structural Estimate`); `Request Estimate` in the navbar and `Get Directions` in `#connect` had no attached click handlers in the observed bundle.

---

## Reproduction Technology Choice

To achieve a 1:1 pixel-level and behavioral reproduction while delivering clean, maintainable source code:
- **Framework:** **Vite + React 19** (TypeScript or JSX — we will use clean modular React + Vite matching the original build architecture).
- **Styling:** Pure CSS preserving all exact original selectors, custom properties, keyframe animations, transitions, and responsive media queries (`src/index.css`).
- **Particles:** `@tsparticles/slim` / `tsparticles` (or exact equivalent v3/v4 configuration for `#particle-bg`), plus exact custom HTML5 `<canvas>` implementations for `AirplaneGridCanvas` and `Testimonials`.
- **Business Requirements Integration:**
  - Consistent WhatsApp integration (`+91 93810 34355` / `https://wa.me/919381034355`) across utility bar, floating widget, portfolio cards, and interactive estimate/contact actions while preserving exact original button styling.
  - Verified Chennai service locations (`Perumbakkam`, `Sholinganallur`, `Sithalapakkam`, `Pallikaranai`, `Medavakkam`, `Anna Nagar`) integrated cleanly into the contact / service-area / FAQ sections without inventing unverified locations.
