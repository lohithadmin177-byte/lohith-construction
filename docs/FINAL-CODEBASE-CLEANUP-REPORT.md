# Final Codebase Cleanup Report — Lohith Construction

**Date:** 2026-12-18  
**Project Root:** `C:\neww\Lohith`  
**Git Branch / Base Commit:** `main` (`e1e71984a5c24f88b34698698697de30de621ac9`)  
**Scope Executed:** Restricted Stage 2 Cleanup (approved dead CSS removal, unused export removal, `faq-question-btn` removal, redundant `sho-480.webp` removal, and verification).

---

## 1. Executive Summary

A restricted two-stage engineering audit and cleanup was executed on the Lohith Construction React 19 + Vite application. All pre-existing working tree work (`BrandAuthority`, `ProjectsPortfolio` with both Medavakkam projects, `WhyLohith` 50-year warranty statement, `WhatsAppWidget` pre-filled green widget, `HeroSection`, `Navbar`, `GallerySection`, `InteriorsPage`, SEO/discoverability files, and all original media assets) was preserved intact.

The approved cleanup eliminated **992 lines (`17,524` bytes)** of verified dead CSS from `src/index.css`, reduced the compiled CSS bundle by **20.6%** (`67.85 kB` → `53.85 kB`), removed two unused exports in `src/constants/siteData.js`, cleaned the obsolete `faq-question-btn` class from `src/components/FaqSection.jsx`, and removed the redundant byte-identical duplicate `public/optimized/projects/sho-480.webp` (`32,030` bytes). All production builds, static reference validations, interactive checks, and 5-viewport responsive checks passed without errors. Because `npm audit` could not query the npm registry from the offline sandbox environment (and automated unit tests / ESLint are not configured in this repository), final readiness is assessed honestly as **PRODUCTION READY WITH MINOR LIMITATIONS**.

---

## 2. Files Modified, Created, and Removed

| File | Action | Details |
|---|---|---|
| `src/index.css` | Modified (`2,935` → `1,943` lines; `52,788` → `35,264` B) | Removed confirmed unused CSS variables and dead legacy section styles while retaining active shared `.gallery-card-*` and `section.interiors-page` rules. |
| `src/constants/siteData.js` | Modified (`-3` lines) | Removed only the two approved unused exports: `WHATSAPP_NUMBER_RAW` and `BADGE_COLORS`. |
| `src/components/FaqSection.jsx` | Modified (`-1` / `+1` line) | Removed obsolete legacy class `faq-question-btn` from the FAQ accordion trigger button (`faq-editorial-trigger`). |
| `public/optimized/projects/sho-480.webp` | Deleted (`32,030` B) | Removed byte-identical, unreferenced duplicate of `public/optimized/projects/sho-800.webp` (`sha256: 7425df98929c484c45153da102ae07b3267c4bb55e926c719c584856c55a0983`). |
| `docs/FINAL-CODEBASE-CLEANUP-REPORT.md` | Created | Recorded all Stage 2 changes, metrics, security/dependency status, and verification results. |

**Protected Files Left Untouched:** `src/components/HeroSection.jsx`, `src/components/Navbar.jsx`, `src/components/WhatsAppWidget.jsx`, `src/components/WhyLohith.jsx`, `src/components/ProjectsPortfolio.jsx`, `src/components/DiscoveryHub.jsx`, `src/components/Footer.jsx`, `src/styles/editorial.css`, `index.html`, `public/_headers`, `vercel.json`, `public/llms.txt`, `public/.well-known/ard.json`, all original photographs (`public/projects/*`, `public/assets/images/*`), and hero videos (`public/assets/videos/no.mp4`, `public/assets/videos/yes.mp4`).

---

## 3. Dead Code & Redundant Asset Removal

1. **Confirmed Unused CSS (`src/index.css`):**
   - Unused CSS custom properties: `--color-amber-gold-rgb`, `--color-dark-slate`, `--color-light-canvas`.
   - Unused utility/state selectors: `.section-slate`, `.section-light` (and nested heading/paragraph rules), `.gold-text`, and both occurrences of `.hero-frame-canvas` (preserving `.hero-video` rules untouched).
   - Obsolete pre-redesign section styles: `#engineering` (`.qt-*`, `@keyframes tickProgress`), `#values` (`.wl-*`), `#materials` (`.sm-*`, `.spec-*`), `#testimonials` (`.t-*`), and `#faq` (`.faq-*`).
   - Obsolete `#gallery` layout wrappers (`.gallery-section`, `.gallery-ambient-glow`, `.gallery-header`, `.gallery-title`, `.gallery-subheading`, `.gallery-grid`, `.gallery-item`, `.gallery-visible`, `.gallery-card-location`) and obsolete `#interiors` card grid rules (`.interiors-header`, `.interiors-title`, `.interiors-subheading`, `.interiors-grid`, `.interior-card*`, `.interior-img*`, `.interior-overlay`, `.interior-details`, `.interior-headline`, `.interior-subtitle`).
   - Static verification after removal confirmed `0` unmatched class selectors in `src/index.css` (`116` active classes) and `0` unmatched class selectors in `src/styles/editorial.css` (`112` active classes).
2. **Confirmed Unused Exports (`src/constants/siteData.js`):**
   - `WHATSAPP_NUMBER_RAW` and `BADGE_COLORS` had `0` external imports anywhere in `src/` and were safely removed.
3. **Obsolete Component Class (`src/components/FaqSection.jsx`):**
   - Removed `faq-question-btn` from line 51 after confirming `.faq-editorial-trigger` in `src/styles/editorial.css` explicitly defines all typography, padding (`22px 4px`), color/open (`#d4af37`), and `:focus-visible` outline (`2px solid var(--lohith-gold)`) rules, leaving zero visual, functional, or accessibility regression.
4. **Redundant WebP Variant (`public/optimized/projects/sho-480.webp`):**
   - Verified `sho-480.webp` and `sho-800.webp` shared identical byte size (`32,030` bytes) and SHA-256 digest (`7425df98929c484c45153da102ae07b3267c4bb55e926c719c584856c55a0983`), and `src/constants/optimizedMedia.js` references only `/optimized/projects/sho-800.webp` (`width: 410`, `srcSet: undefined`). Zero references existed across the repository. Original `public/projects/sho.jpg` remains untouched.

---

## 4. Dependency Audit

- **Packages Installed (`package.json`):** `react` (`19.3.1`), `react-dom` (`19.3.1`), `@tsparticles/engine` (`3.9.1`), `@tsparticles/slim` (`3.9.1`), `vite` (`6.4.6`), `@vitejs/plugin-react` (`4.7.0`).
- **Removed Dependencies:** None were removed (all 6 declared dependencies are actively used).
- **Online Advisory Check (`npm audit`):** Could not complete inside the offline execution sandbox (`getaddrinfo ENOTFOUND registry.npmjs.org`). Run `npm audit` in an online environment before final release handoff.

---

## 5. Performance Improvements

Measured build bundle changes (`vite build`, `397 modules transformed`):

| Metric | Baseline (Stage 1) | Post-Cleanup (Stage 2) | Change |
|---|---|---|---|
| `src/index.css` source size | `52,788 B` (`2,935` lines) | `35,264 B` (`1,943` lines) | `-17,524 B` (`-992` lines) |
| Production CSS (`dist/assets/index-*.css`) | `67.85 kB` (`11.57 kB` gzip) | `53.85 kB` (`9.29 kB` gzip) | `-14.00 kB` raw / `-2.28 kB` gzip (`-20.6%`) |
| Production JS chunks (`index` + `InteriorsPage` + `ParticlesBackground`) | `439.55 kB` (`132.16 kB` gzip) | `439.53 kB` (`132.16 kB` gzip) | `-0.02 kB` (unchanged behavior) |
| Total `dist/` output | `90,809,299 B` (`114` files, `86.60 MB`) | `90,763,252 B` (`113` files, `86.56 MB`) | `-46,047 B` (`-1` file) |

---

## 6. Security Findings

- **Static Source Scan (`src/` & `index.html`):** Zero hardcoded API keys, credentials, `.env` secrets, `dangerouslySetInnerHTML`, `eval`, or `new Function` calls detected.
- **External Link Hygiene:** Every `target="_blank"` link across all components includes `rel="noopener noreferrer"`.
- **Remaining Security Items (Deferred per Scope Restrictions):**
  - `public/_headers` was left untouched per deployment preservation rules; security headers (`X-Content-Type-Options`, `Referrer-Policy`, `CSP` / frame controls) are not currently configured there.
  - Live `npm audit` advisory check requires an internet-connected shell.

---

## 7. Verification Results

| Check | Result | Details |
|---|---|---|
| Production Build | **PASS** | `npm run build` exited `0` (`397` modules, `dist/assets/index-HtTOiP32.css` `53.85 kB`, built in `2.15s` after final code/CSS/asset edit). |
| Lint | **NOT CONFIGURED** | No lint script or ESLint dependency exists in `package.json`. |
| Type Check | **NOT APPLICABLE** | Standard JavaScript / JSX codebase (no TypeScript). |
| Automated Tests | **NOT CONFIGURED** | No unit/integration test runner configured in `package.json`. |
| Dependency Audit | **FAIL (OFFLINE SANDBOX)** | `npm audit` exited `1` (`ENOTFOUND registry.npmjs.org`); network access disabled in sandbox. |
| Import & Asset Validation | **PASS** | Verified `0` broken `/projects/`, `/assets/`, `/optimized/`, or `/fonts/` paths and `0` unmatched CSS selectors across `src/`. |
| Route Verification | **PASS** | Browser QA on `http://localhost:4173/` and `http://localhost:4173/#interiors` (including `Back to Home` → `#home`) succeeded with `0` failed requests. |
| Responsive Testing | **PASS** | Zero horizontal overflow or section clipping across `1440×900`, `1024×768`, `768×1024`, `390×844`, and `360×780` viewports. |
| Console Errors | **PASS** | `0` browser console errors and `0` failed network requests (`200 OK` on CSS, JS, WebP images including `sho-800.webp` and Medavakkam cards). |
| Visual Regression | **PASS** | Verified dark (`#111111`–`#252525`) + gold (`#D4AF37`) theme, Hero/Navbar preservation, `#about`, `#portfolio`, `#gallery` filter & flip, `#engineering`, `#values` warranty text, `#testimonials`, `#faq` accordion (`padding: 22px 4px`, gold open/focus states, `390×844` mobile layout), `#interiors` (`11` loaded images), and `#25D366` WhatsApp FAB + pre-filled message. |

---

## 8. Remaining Issues

### Actual Bugs
- None identified within tested routes and components.

### Existing Technical Debt
- Unreferenced legacy video files (`public/assets/videos/no.mp4` `6.18 MB` and `public/assets/videos/yes.mp4` `22.00 MB`) and unreferenced raw source images (`50.47 MB` in `public/projects/`) continue to be copied into `dist/` (`86.56 MB` total) per explicit preservation rules.
- Restored `DiscoveryHub.jsx` corporate address (`42, Tech-Noir Boulevard, OMR Phase 1, Chennai, Tamil Nadu 600119`) and Google Maps placeholder coordinates (`12.987654, 80.223456`), echoed in `public/llms.txt`, remain unverified placeholder copy.

### Optional Improvements
- Add ESLint + automated smoke/UI tests for CI protection.
- Add defensive HTTP headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy`) to `public/_headers`.
- Add `<link rel="canonical">`, Open Graph metadata, `robots.txt`, and `sitemap.xml` once the final production domain is locked.
- Consider removing redundant legacy `vercel.json` if Cloudflare Workers is the sole host.

### Issues Requiring External Access
- Run `npm audit` on a network-enabled machine to verify zero transitive CVEs across the `152` resolved packages in `package-lock.json`.

### Issues Requiring Client Approval
- Archiving/removing unreferenced `public/assets/videos/*.mp4` (`26.88 MiB`) and raw `public/projects/*` originals (`50.47 MB`) outside `public/` to minimize build/deploy payload.
- Supplying the verified street address and Google Maps embed URL for `DiscoveryHub.jsx` and `public/llms.txt`.

---

## 9. Final Assessment

**PRODUCTION READY WITH MINOR LIMITATIONS**

All functional, visual, build, CSS, asset, route, and multi-viewport responsive checks passed with zero console or network errors after Stage 2 cleanup. Minor limitations are limited to: (1) online `npm audit` could not be executed in the offline sandbox, (2) ESLint/automated tests are not configured in this project, and (3) `dist/` retains `~77 MB` of intentionally preserved original assets alongside potential placeholder address copy in `DiscoveryHub.jsx` awaiting client confirmation.
