# DESIGN SYSTEM — Lohith Construction

Extracted directly from `https://lohith-zeta.vercel.app/assets/index-CNwL_Xla.css` and verified via browser inspection.

## 1. Color Palette

### CSS Custom Properties (`:root`)
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--color-pitch-black` | `#0a0a0a` | Primary page background, button dark text |
| `--color-charcoal` | `#0e0e0e` | Inputs, Quality Terminal card, Discovery Hub surface |
| `--color-border-gray` | `#262626` | Borders, dividers, ghost button border, card numbers |
| `--color-smoke-gray` | `#a3a3a3` | Body paragraphs, descriptions, labels, secondary links |
| `--color-off-white` | `#e5e5e5` | Headings, primary text, nav links |
| `--color-amber-gold` | `#ffb300` | Primary brand gold accent, active underlines, badges, stars |
| `--color-amber-gold-rgb` | `255, 179, 0` | RGB tuple for rgba accents |
| `--color-dark-slate` | `#1a1e23` | `.section-slate` base tone |
| `--color-light-canvas` | `#f4f4f4` | `.section-light` utility background |

### Section Surfaces & Overlays
- **Hero background:** `#050505`; mobile legibility shield `linear-gradient(#050505a6 0%, #05050559 45%, #050505d9 100%)`
- **`.section-odd`:** `#0a0a0a59` with `backdrop-filter: blur(2px)`
- **`.section-even`:** `#0e0e0e73` with `backdrop-filter: blur(2px)`
- **`.section-slate`:** `#1a1e2380` with `backdrop-filter: blur(2px)`
- **`.projects-portfolio`:** `#0c0c0c`, borders `1px solid #ffffff0d`
- **`.gallery-section`:** `#080808` + top radial glow `radial-gradient(#ffb3000d 0%, #0000 70%)`
- **`.t-section`:** `#050505`
- **`.discovery-hub`:** `#0e0e0e` + 60px/30px architectural gridlines (`#b4c3c812` / `#b4c3c808`) + 45deg repeating lines (`#a0b9be06`) + central amber radial glow (`#ffb3000a`)
- **`.footer`:** `#080808e6` with `backdrop-filter: blur(10px)` and `border-top: 1px solid #262626`

### Interactive & Semantic Colors
- **Primary CTA / Hero Gold:** `#f59e0b` (hover: `#fbbf24`), `.btn-gold`: `#ffb300` (hover: `#ffc133`)
- **Navbar Header:** `#0a0a0a80` (scrolled: `#0a0a0ab3`) with `backdrop-filter: blur(16px)`
- **Utility Bar:** `linear-gradient(90deg, #000c, #0d0d0d99)`
- **Ready to Move In badge:** Text `#10b981`, border `1px solid #10b9814d`, background `#0a0a0a99`
- **Sold Out badge:** Text `#ffffff`, background `#dc2626e6`
- **WhatsApp Widget:** `#25d366` circle, `#ffffff` glyph
- **Testimonial Avatar Palette (cycling modulo 5):** `#d4af37`, `#1a365d`, `#2f855a`, `#4a5568`, `#dd6b20`
- **Interiors View Border Variants:** `variant-1` (`#ffb30026`), `variant-2` (`#00f0ff26`), `variant-3` (`#ff408126`)

---

## 2. Typography

- **Heading Font:** `"Outfit", sans-serif` (Google Fonts weights 300, 400, 500, 600, 700, 800)
- **Body Font:** `"Plus Jakarta Sans", "Public Sans", sans-serif` (Google Fonts weights 300, 400, 500, 600, 700)
- **Base `body`:** `font-size: 16px`, `line-height: 1.65`, `-webkit-font-smoothing: antialiased`

### Type Scale
| Element / Class | Family | Size (Desktop) | Weight | Line Height | Letter Spacing | Transform |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `.hero-label` | Outfit | `12px` | `600` | `1.65` | `0.25em` | `uppercase` |
| `.hero-title` (`h1`) | Outfit | `5.5rem` (`88px`) | `800` | `1.05` | `-0.01em` | `uppercase` |
| `.hero-subtitle` | Plus Jakarta Sans | `1.35rem` | `300` | `1.6` | `normal` | `none` |
| `.section-title` | Outfit | `3.5rem` (`56px`) | `700` | `1.2` | `normal` | `none` |
| `.portfolio-title` / `.gallery-title` | Outfit | `2.8rem` | `800` | `1.2` | `5px` | `uppercase` |
| `.interiors-title` | Outfit | `2.8rem` | `800` | `1.2` | `4px` | `uppercase` |
| `.t-title` | Outfit | `3rem` | `800` | `1.2` | `3px` | `capitalize` |
| `.faq-title` | Outfit | `2.5rem` | `800` | `1.2` | `1px` | `none` |
| `.micro-label` | Outfit | `0.75rem` | `700` | `1.2` | `2px` | `uppercase` |
| `.navbar-logo-text` | Outfit | `1.5rem` | `800` | `1.2` | `5px` | `uppercase` |
| `.navbar-links a` | Outfit | `12px` | `600` | `1.2` | `0.15em` | `uppercase` |
| `.utility-link` | Outfit | `11px` | `500` | `1.2` | `0.1em` | `none` |
| `.ba-copy` | Plus Jakarta Sans | `1.15rem` | `400` | `1.65` | `normal` | `none` |
| `.metric-value` | Outfit | `2rem` | `700` | `1` | `normal` | `none` |
| `.footer-logo` | Outfit | `2rem` | `800` | `1.2` | `4px` | `none` |

---

## 3. Layout, Spacing, Radii & Shadows

- **Header Container Max Width:** `1440px` (`.utility-container`, `.navbar-container`), horizontal padding `40px` (desktop)
- **Content Container Max Width:** `1280px` (`.container`)
- **FAQ Container Max Width:** `850px` (`.faq-container-width`)
- **Discovery Hub Panel Max Width:** `1000px` (`.dh-glass-panel`)
- **Scroll Offset:** `html { scroll-behavior: smooth; scroll-padding-top: 130px; }` (`90px` at `<=768px`, `70px` at `<=480px`)
- **Standard Section Padding:** `100px 24px` (desktop), `60px 20px` (`<=768px`), `48px 16px` (`<=375px`)
- **Special Section Padding:**
  - `.hero-section`: `padding: 0 !important`, `height: 100dvh; min-height: 100vh;`
  - `.projects-portfolio`: `padding: 100px 0` (desktop), `60px 0` (`<=768px`)
  - `.gallery-section`: `padding: 120px 24px` (desktop), `80px 16px` (`<=600px`)
  - `.t-section`: `padding: 120px 0` (desktop), `80px 0` (`<=650px`)
  - `.interiors-page`: `padding: 120px 24px 80px` (desktop), `100px 16px 60px` (`<=768px`)

### Border Radii & Elevation
- **Buttons:** `.btn` (`2px`), `.btn-hero-primary` / `.btn-hero-secondary` (`4px`, mobile `6px`)
- **Cards & Terminals:** `.qt-dashboard`, `.wl-card`, `.tn-input` (`4px`); `.faq-card-item`, `.hq-map` (`6px`); `.dh-glass-panel` (`10px`, `box-shadow: 0 40px 80px #0009, 0 0 0 1px #ffb30014, inset 0 1px #ffffff0a`); `.portfolio-card`, `.gallery-item` (`20px`); `.t-card`, `.interior-card` (`24px`)
- **Badges & Avatars:** `.portfolio-soldout-badge`, `.gallery-card-tag`, `.t-initial-badge`, `.wa-widget-wrapper`, `.golden-cursor-*` (`50px` / `50%`)
