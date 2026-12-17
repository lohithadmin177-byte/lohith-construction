# PROFESSIONAL WEBSITE AUDIT REPORT — Lohith Construction

**Project Audited:** `C:\neww\Lohith` (`http://localhost:4173/` production preview build `dist/`)  
**Reference Origin:** `https://lohith-zeta.vercel.app/`  
**Audit Roles:** Senior Web QA Engineer • Senior Application Security Engineer • Copyright & IP Compliance Auditor  
**Audit Date:** 2026-12-16  
**Audit Mode:** Read-Only / Non-Destructive Inspection (No project files modified)

---

## Overall Assessment

| Audit Pillar | Assessment | Key Rationale |
| :--- | :--- | :--- |
| **Functionality** | **FAIL** | Header `Request Estimate` button failed to leave `#interiors` during live `#interiors` QA; mobile (`<=768px`) lacks navigation to `#interiors` and page sections; estimate form accepts invalid phone/negative plot size; Headquarters uses placeholder address/coordinates. |
| **Responsive Design** | **FAIL** | Zero horizontal document overflow on all 8 viewports, but mobile (`<=768px`) hides `.navbar-links` with no drawer/menu fallback, `1024x768` has `0px` element collision between brand/links/CTA, and intermediate widths (`~862px`) clip the CTA button. |
| **Security** | **FAIL** | Zero `npm audit` CVEs and safe React XSS escaping, **but** no CSP / `X-Frame-Options` / `X-Content-Type-Options` / `Referrer-Policy` / HSTS headers configured, missing form input format/range validation, un-sandboxed `<iframe>`, and outdated direct packages. |
| **Copyright Compliance** | **HIGH RISK** *(Assets: UNVERIFIED)* | Almost all images, videos (including `Veo`-watermarked `no.mp4`), logo, testimonials, and marketing copy were copied from `https://lohith-zeta.vercel.app/` without documented copyright ownership or commercial license proof. |
| **SEO** | **FAIL** | Missing `<meta name="description">`, canonical URL, Open Graph / Twitter tags, JSON-LD structured data, `robots.txt`, `sitemap.xml` (SPA soft-404), and `<h1>` on `/#interiors`. |
| **Performance** | **NEEDS IMPROVEMENT** | `79.45 MB` total `public/` & `dist/` payload; `28.18 MB` eager hero videos (`no.mp4` + `yes.mp4` both loaded); `~45 MB` uncompressed camera JPEGs (`2.2–3.6 MB` each); `2.3 MB` unused `medavakkam` photos in `dist/`; `58/58` `<img>` tags missing `width`/`height`. |
| **Production Readiness** | **NOT READY** | Blocked on unverified IP/copyright clearance, missing mobile navigation, oversized media payload, missing SEO tags, missing HTTP security headers, and placeholder HQ details. |

---

## 1. Executive Summary

A full-stack static source review, dependency/license scan, asset inspection, and live headless Chromium audit (`http://localhost:4173/` and `http://localhost:4173/#interiors`) were executed across `C:\neww\Lohith`.

The reproduced Vite + React 19 application renders cleanly with zero uncaught JavaScript errors, zero `HTTP >= 400` responses, zero `npm audit` CVEs across 151 packages, safe React XSS escaping, and verified contact details (`+91 93810 34355`, `https://wa.me/919381034355`) plus all 6 Chennai service areas (`Perumbakkam`, `Sholinganallur`, `Sithalapakkam`, `Pallikaranai`, `Medavakkam`, `Anna Nagar`).

However, the project is **NOT READY** for commercial production deployment due to:
1. **Unverified Copyright / IP Provenance (Critical/High):** Media, videos (including a `Veo`-watermarked AI video), logo, testimonials, and copy reproduced from `https://lohith-zeta.vercel.app/` lack documented ownership or commercial license verification.
2. **Severe Performance Bloat (Critical/High):** `79.45 MB` deployed to `dist/`, including dual eagerly preloaded hero MP4s (`28.18 MB` combined), multi-megabyte raw camera JPEGs (`2.2–3.6 MB` per card), and `2.3 MB` of orphaned `medavakkam (1..3).jpg` assets.
3. **Mobile & Cross-View Navigation Defects (High):** Mobile viewports (`<=768px`) hide all 8 navbar links without a hamburger menu; clicking `Request Estimate` from `#interiors` failed in live QA (`Navbar.jsx` / `App.jsx` hash-to-view race/failure).
4. **Placeholder Business HQ Details & Weak Form Validation (Medium):** `Visit Headquarters` retains synthetic address `"42, Tech-Noir Boulevard"` and approximate map coordinates `12.987654, 80.223456`; estimate form accepts `"abc-not-a-phone"` and `"-500"` Sq.Ft.
5. **Missing Security Headers & Technical SEO Foundations (Medium):** No `vercel.json` security headers (`CSP`, `HSTS`, `X-Frame-Options`, etc.), no meta description/OG/canonical/structured data, soft-404 `robots.txt`/`sitemap.xml`, and missing `<h1>` on `/#interiors`.

---

## 2. Master Issue Register

| Issue ID | Category | Severity | File & Line Number | Description | Recommended Solution | Verification Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **AUD-01** | Copyright / IP | **Critical** | `public/assets/videos/no.mp4`, `public/assets/videos/yes.mp4`, `src/components/HeroSection.jsx:121,136` | Hero videos copied from `lohith-zeta.vercel.app`; `no.mp4` bears a `Veo` watermark. Commercial license and AI-output rights are **UNVERIFIED**. | Obtain written ownership/license proof from Lohith Construction or replace with owned/licensed video footage. | **Verified** (observed in `HeroSection.jsx` & screenshot) |
| **AUD-02** | Copyright / IP | **High** | `public/assets/images/*`, `public/projects/*`, `public/fff.png`, `src/constants/siteData.js:19-485` | Logo, favicon, about photo, 10 portfolio photos, 16+ gallery photos, testimonials, and marketing copy were copied from reference site without documented permission (**UNVERIFIED**). | Obtain written sign-off from Mr. T. Balachandar / Lohith Construction confirming full copyright ownership of all photos, logo, and copy. | **Verified** (asset origin audit) |
| **AUD-03** | Performance | **Critical** | `src/components/HeroSection.jsx:111-138`, `public/assets/videos/yes.mp4` (`20.98 MB`), `no.mp4` (`5.89 MB`) | Both desktop (`no.mp4`) and mobile (`yes.mp4`) `<video>` elements mount simultaneously with `preload="auto"`, triggering `28.18 MB` of video fetches (`moov` atom at end causes repeated `206` aborts). | Render only the active viewport video via media query/JS, add `poster` image, compress MP4/WebM with `-movflags +faststart` under ~2–4 MB. | **Verified** (browser network & static size check) |
| **AUD-04** | Performance | **High** | `public/projects/1 (1)..(12).jpeg`, `IMG_3314..3321.jpeg`, `jap.jpeg` (`src/constants/siteData.js:94-243`) | 17 interior photos are raw `2752x1536` / `4032x3024` JPEGs (`2.2 MB`–`3.6 MB` each, totaling `~47 MB`) rendered in `~300x320px` cards. | Resize to `~800px` max dimension, convert to WebP/AVIF (`<120 KB` each), and supply `srcSet`. | **Verified** (Node dimension/size audit) |
| **AUD-05** | Functional / UX | **High** | `src/index.css:496-518`, `src/components/Navbar.jsx:96-119`, `src/components/Footer.jsx:13-27` | At `<=768px`, `.navbar-links` is `display: none` with no mobile hamburger/drawer menu; mobile users cannot access `#interiors`, `#values`, `#materials`, `#about`, `#portfolio`, or `#engineering` from the header. | Add an accessible mobile drawer toggle (`aria-expanded`, `aria-controls`) at `<=768px` exposing all 8 links. | **Verified** (tested at `390x844` & `768x1024`) |
| **AUD-06** | Functional | **High** | `src/components/Navbar.jsx:19-25`, `src/App.jsx:24-38` | Clicking `Request Estimate` (`button.btn.btn-gold.btn-sm`) from `/#interiors` failed to switch away from `#interiors` during live browser QA (`#connect` stayed `0`); `requestAnimationFrame` in `App.jsx` races React state commit. | Pass a `navigateToSection('connect')` callback from `App.jsx` and scroll to `targetId` in a `useEffect([currentView])` after mount. | **Verified** (live QA on `/#interiors`) |
| **AUD-07** | Responsive | **High** | `src/index.css:421-494` | At `1024x768`, brand right (`303px`) collides (`0px` gap) with `Home` (`303px`), and `Connect` (`835px`) collides (`0px` gap) with `Request Estimate` (`835px`); intermediate widths (`~862px`) clip CTA off-screen. | Switch to compact/mobile nav drawer at `<=1024px` or tighten `.navbar-links` spacing below `1120px`. | **Verified** (measured at `1024x768` & `862px`) |
| **AUD-08** | Security | **High** | Deployment root (no `vercel.json`), HTTP headers on `http://localhost:4173/` | Production build defines zero HTTP security headers: missing `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`. | Add `vercel.json` `headers` rule configuring strict CSP (allowing Google Fonts, Google Maps `frame-src`, `wa.me`), HSTS, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `X-Frame-Options: SAMEORIGIN`. | **Verified** (live HTTP header probe) |
| **AUD-09** | Functional / Content | **Medium** | `src/components/DiscoveryHub.jsx:137-143,159,168,178` | Corporate Office uses synthetic placeholder street `"42, Tech-Noir Boulevard, OMR Phase 1, Chennai 600119"`, unverified email `"engineering@lohith.com"`, and approximate coordinates `12.987654, 80.223456`. | Confirm and update with Lohith Construction's verified physical office address, official email, and exact Google Maps Place/coordinates. | **Verified** (live inspection & source read) |
| **AUD-10** | Security / Functional | **Medium** | `src/components/DiscoveryHub.jsx:16-34,63-109` | Estimate form uses `noValidate` and only checks non-empty strings; accepts `"abc-not-a-phone"` and `"-500"` Sq.Ft with no `required`, `maxLength`, `min="1"`, or phone regex validation. | Enforce client-side phone regex (`10–15` digits), positive `plotSize` (`min={100}`, `max={1000000}`), `maxLength` caps, and `aria-invalid`. | **Verified** (submitted invalid values in live QA) |
| **AUD-11** | Performance / Assets | **Medium** | `public/projects/medavakkam (1).jpg`, `(2).jpg`, `(3).jpg` (`2.3 MB` total) | Three unreferenced images (`2,360,011` bytes) reside in `public/projects/` and are copied into `dist/projects/` on every build. | Either integrate intentionally with client approval or move out of `public/` to avoid shipping unused assets. | **Verified** (`dist/` & `src/` cross-check) |
| **AUD-12** | SEO | **Medium** | `index.html:1-19` | Missing `<meta name="description">`, `<link rel="canonical">`, Open Graph (`og:*`), Twitter Card tags, and LocalBusiness JSON-LD structured data. | Add concise meta description, canonical URL, OG/Twitter tags, and `ConstructionCompany` / `LocalBusiness` JSON-LD. | **Verified** (inspected `index.html` & live DOM) |
| **AUD-13** | SEO / Technical | **Medium** | `public/` (missing `robots.txt` & `sitemap.xml`) | `/robots.txt` and `/sitemap.xml` return HTTP `200` `text/html` (SPA fallback `#root` soft-404) instead of valid crawler directives/XML. | Add `public/robots.txt` and `public/sitemap.xml` with canonical production URLs. | **Verified** (probed on `localhost:4173`) |
| **AUD-14** | SEO / Accessibility | **Medium** | `src/components/InteriorsPage.jsx:7` | `/#interiors` renders `0` `<h1>` elements (page starts with `<h2 className="interiors-title">`). | Change `.interiors-title` on `#interiors` view to `<h1>` (preserving `.interiors-title` CSS styling). | **Verified** (DOM heading check on `/#interiors`) |
| **AUD-15** | Performance / CLS | **Medium** | `src/components/*.jsx` (`58/58` `<img>` on `/`, `11/11` on `#interiors`), `public/assets/images/newlogo.jpeg` (`2481x3508px`), `goldencastle.png` (`1.14 MB`) | All `<img>` tags lack explicit `width`/`height` HTML attributes (CLS risk); navbar logo loads a `2481x3508px` (`193.7 KB`) image for a `56px`-tall slot; `goldencastle.png` is `1.14 MB`. | Resize `newlogo.jpeg` to `~120x168px`, convert `goldencastle.png` to WebP, and add `width`/`height` attributes to `<img>` elements. | **Verified** (DOM & Node dimension scan) |
| **AUD-16** | Performance | **Medium** | `index.html:9-12` | External Google Fonts stylesheet (`fonts.googleapis.com`) and main CSS are render-blocking; `index.html` lacks `<link rel="preload">` or self-hosted `.woff2` fonts. | Self-host `Outfit` and `Plus Jakarta Sans` `.woff2` subsets or preload critical font faces. | **Verified** (inspected `index.html`) |
| **AUD-17** | Security | **Low** | `src/components/DiscoveryHub.jsx:177-185` | Google Maps `<iframe>` lacks `sandbox` and `referrerPolicy` attributes. | Add `referrerPolicy="no-referrer-when-downgrade"` (and `sandbox="allow-scripts allow-same-origin allow-popups"` if compatible with Maps embed). | **Verified** (`DiscoveryHub.jsx` source read) |
| **AUD-18** | Security / Deps | **Low** | `package.json:11-19` | Outdated packages: `@tsparticles/engine` & `@tsparticles/slim` `3.9.1` (deprecated in favor of v4; latest `4.6.0`), `vite` `6.4.6` (latest `8.4.4`), `@vitejs/plugin-react` `4.7.0` (latest `6.3.1`). `npm audit` = 0 CVEs. | Plan upgrade to `@tsparticles/*` v4 and newer Vite release in a maintenance pass. | **Verified** (`npm outdated` & `npm audit`) |
| **AUD-19** | Accessibility | **Low** | `src/components/QualityTerminal.jsx:20-34`, `src/components/DiscoveryHub.jsx:44-59`, `src/App.jsx:51` | Custom tab controls lack `role="tablist"`, `role="tab"`, `aria-selected`, and `role="tabpanel"`; `InteriorsPage` relies on 7 fallback images mapped from gallery because origin `/projects/IMG_3312..3320.jpeg` returned HTTP 404. | Add WAI-ARIA tab roles/attributes to `QualityTerminal` and `DiscoveryHub`; confirm `#interiors` image pairings with client. | **Verified** (DOM attribute inspection) |
| **AUD-20** | Copyright / Assets | **Low** | `C:\neww\Lohith\Lohith\*` (`11` `.HEIC`, `7` WhatsApp `.jpeg`, `1` `.mp4`, `logo.png`) | Raw client files reside in workspace subfolder `Lohith/` (not included in `dist/`). Ownership/usage intent is unconfirmed. | Confirm with client whether `Lohith/` assets should replace copied reference assets or be archived outside the repo. | **Verified** (workspace directory inspection) |

---

## 3. Functional Testing Results

Tested live against `http://localhost:4173/` and `http://localhost:4173/#interiors`:

- **Working Interactions:**
  - Desktop navbar anchor links (`#home`, `#about`, `#portfolio`, `#engineering`, `#values`, `#materials`, `#connect`) and logo (`#home`) scroll cleanly to their sections.
  - Clicking `Interiors` (`#interiors`) switches `<main>` to `<section className="interiors-page" id="interiors">` rendering 11 interior cards + `#particle-bg` tsParticles canvas.
  - Utility bar Instagram link (`https://www.instagram.com/lohithconstruction/`) and phone link (`tel:+919381034355`) work as expected.
  - Hero CTAs (`Request Estimate` -> `#connect`, `VIEW PROJECTS` -> `#portfolio`) navigate cleanly.
  - Portfolio marquee displays `40` cards (`10` projects repeated `4×`), each linking to `https://wa.me/919381034355?text=...` with `rel="noopener noreferrer"`.
  - Gallery `#gallery` triggers `.gallery-visible` on scroll and toggles `.flipped` on all `16` 3D cards on click.
  - Engineering `#engineering` switches all `3` tabs (`01. Sub-Structure Integrity`, `02. Super-Structure Framework`, `03. Premium Finishing Standards`).
  - Testimonials `#testimonials` `View More` CTA links to `https://www.google.com/search?q=lohith+construction+chennai+reviews`.
  - FAQ `#faq` toggles all `8` accordion buttons (`aria-expanded`), displaying the 6 Chennai locations in Q1 and `50-year structural warranty` in Q6.
  - `DiscoveryHub` `#connect` switches between `Get Digital Estimate` and `Visit Headquarters`, shows empty-field validation error, displays `20+ / 150+ / 50 Yr / 4.9★` metrics in `#about`, and includes the floating WhatsApp widget (`https://wa.me/919381034355`).
- **Failed / Defective Interactions:**
  1. **`Request Estimate` button on `/#interiors`:** Clicking `button.btn.btn-gold.btn-sm` while viewing `/#interiors` left the URL at `http://localhost:4173/#interiors` (`#connect` count remained `0`) in the live QA run (`Navbar.jsx:19-25` + `App.jsx:29-36` hash/state race).
  2. **Mobile Navigation (`<=768px`):** `.navbar-links` is hidden (`display: none`) and **no mobile menu button/drawer exists**, stranding mobile users from `#interiors`, `#values`, `#materials`, `#about`, `#portfolio`, and `#engineering` from the header.
  3. **Form Validation Gaps:** Submitting `"abc-not-a-phone"` and `"-500"` Sq.Ft passes validation and generates a WhatsApp link with invalid data.
  4. **Headquarters Placeholder Content:** `"42, Tech-Noir Boulevard, OMR Phase 1, Chennai 600119"`, `"engineering@lohith.com"`, and coordinates `12.987654, 80.223456` are synthetic placeholders carried over from the origin site.

---

## 4. Responsive Testing Results

| Viewport | `htmlW` (px) | Horizontal Overflow | Navbar / Layout Observation | Status |
| :--- | ---: | :--- | :--- | :--- |
| `1920 × 1080` | `1905` | None | `brandRight=668`, `Home x=696` (`28px` gap), `Connect right=1453`, `CTA=[1481..1672]` (`28px` gap) | **PASS** |
| `1440 × 900` | `1425` | None | `brandRight=397`, `Home x=450` (`53px` gap), `Connect right=1152`, `CTA=[1205..1397]` (`53px` gap) | **PASS** |
| `1366 × 768` | `1351` | None | `brandRight=345`, `Home x=457` (`112px` gap), `Connect right=1044`, `CTA=[1155..1327]` (`111px` gap) | **PASS** |
| `1024 × 768` | `1009` | None | `brandRight=303` touches `Home x=303` (`0px` gap); `Connect right=835` touches `CTA=[835..990]` (`0px` gap) | **FAIL** |
| `768 × 1024` | `753` | None | `.navbar-links` hidden (`display: none`), no hamburger menu fallback | **FAIL** |
| `430 × 932` | `415` | None | `.navbar-links` hidden, utility bar hidden, no mobile menu fallback | **FAIL** |
| `390 × 844` | `375` | None | `.navbar-links` hidden, utility bar hidden, no mobile menu fallback | **FAIL** |
| `375 × 812` | `360` | None | `.navbar-links` hidden, utility bar hidden, no mobile menu fallback | **FAIL** |

- **Additional intermediate width defect:** Between `769px` and `~960px` (e.g., `862px`), `.navbar-links` remains visible and collides with the brand name, pushing `Request Estimate` off the right edge.

---

## 5. Security Vulnerabilities & Dependency Audit

### Code & Server Findings
- **Secrets / Credentials:** `0` API keys, tokens, passwords, or `.env` files in repo or `dist/`.
- **XSS / Unsafe HTML:** `0` uses of `dangerouslySetInnerHTML`, `eval()`, `new Function()`, `innerHTML`, `document.write`. Payload `<img src=x onerror=alert(1)>` tested in `#dh-full-name` and `#dh-location` did not execute and was safely React-escaped / `encodeURIComponent`-encoded.
- **SQLi / CSRF:** No backend database or authenticated session cookies exist (static client-side SPA).
- **External Links & Protocols:** All `42` external `<a>` links on `/`, Google Fonts `<link>`, and Google Maps `<iframe>` use `https://` and include `rel="noopener noreferrer"` on `target="_blank"`.
- **Production Exposure Probes (`localhost:4173`):** `/.git/HEAD`, `/.env`, and `/assets/*.js.map` returned SPA `index.html` (`#root`), confirming no `.git`, `.env`, or JS source maps are exposed in `dist/`.
- **Missing Security Headers (High):** `vercel.json` is absent; no `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, or `Permissions-Policy` headers are configured.
- **Form Input Validation (Medium):** `DiscoveryHub.jsx:16-34,63-109` permits invalid phone strings and negative `plotSize` values (`-500`) without format/range enforcement.
- **Iframe Hardening (Low):** `DiscoveryHub.jsx:178` lacks `referrerPolicy` and `sandbox` attributes.

### Dependency Audit (`package.json` / `package-lock.json`)
- **`npm audit --json`:** **0 vulnerabilities** (`critical: 0`, `high: 0`, `moderate: 0`, `low: 0`) across `151` total packages (`40` prod, `112` dev).
- **Outdated Packages (`npm outdated`):**
  - `@tsparticles/engine`: `3.9.1` (latest `4.6.0` — v3 deprecated)
  - `@tsparticles/slim`: `3.9.1` (latest `4.6.0` — v3 deprecated)
  - `vite`: `6.4.6` (latest `8.4.4`)
  - `@vitejs/plugin-react`: `4.7.0` (latest `6.3.1`)

---

## 6. Copyright and Intellectual Property Findings

### A. Images & Videos (All Origin-Extracted Assets: **UNVERIFIED**)
| Asset Group | Origin / Source | Count / Sizes | Copyright Status | Risk Level |
| :--- | :--- | :--- | :--- | :--- |
| Hero Videos (`no.mp4`, `yes.mp4`) | Copied from `lohith-zeta.vercel.app` (`no.mp4` shows `Veo` watermark) | 2 MP4s (`6.04 MB`, `21.49 MB`) | **UNVERIFIED** — Proof of ownership / AI commercial rights required | **CRITICAL / HIGH** |
| Brand Logo (`newlogo.jpeg`) & Favicon (`fff.png`) | Copied from `lohith-zeta.vercel.app` | 2 files (`193.7 KB`, `57.3 KB`) | **UNVERIFIED** — Requires confirmation of brand ownership by Lohith Construction | **HIGH** |
| About Image (`brand-authority-interior.jpg`) | Copied from `lohith-zeta.vercel.app` | 1 JPEG (`795.7 KB`) | **UNVERIFIED** — Appears stock/3D render; license unconfirmed | **HIGH** |
| Portfolio Photos (`IMG_2758.jpeg`, `ved.jpg`, `jj.jpeg`, `dar.jpg`, `indi.jpeg`, `bc5ea388...jpeg`, `anna.jpg`, `sho.jpg`, `po.jpg`, `goldencastle.png`) | Copied from `lohith-zeta.vercel.app` | 10 images | **UNVERIFIED** — Project ownership / photography release required | **HIGH** |
| Gallery / Interiors Photos (`1 (1)..(12).jpeg`, `IMG_3314..3321.jpeg`, `jap.jpeg`) | Copied from `lohith-zeta.vercel.app` | 17 JPEGs (`2.2–3.6 MB` each) | **UNVERIFIED** — 13 appear to be AI/stock interior renders (`2752x1536`) + 4 camera photos (`4032x3024`); licenses unconfirmed | **HIGH** |
| Unused `public/projects/medavakkam (1..3).jpg` & `Lohith/*` | Local workspace files provided by user | 3 unused JPEGs + 20 local files in `Lohith/` | **UNVERIFIED** — Client-supplied; confirm client owns rights before publishing | **MEDIUM** |

### B. Fonts & Icons
- **Fonts:** `Outfit` and `Plus Jakarta Sans` loaded from Google Fonts (`fonts.googleapis.com`). Both are released under **SIL Open Font License 1.1 (OFL-1.1)** — **LOW RISK** (permitted for commercial web use).
- **Icons:** Inline `<svg>` glyphs (`Navbar.jsx`, `Testimonials.jsx`, `WhatsAppWidget.jsx`). WhatsApp brand icon represents Meta/WhatsApp brand mark in standard widget link context — **LOW RISK** (follow WhatsApp Brand Guidelines).

### C. Website Content & Third-Party Trademarks
- **Marketing Copy, Testimonials, FAQs:** Reproduced from `https://lohith-zeta.vercel.app/` (naming founder `Mr. T. Balachandar`, projects `Lohith Selvan Flats`, `Vedanth Vihar`, `Dar Al-Barakah`, `Aurelia`, `Happy Homes`, and 8 named client reviews). **UNVERIFIED** — Must confirm written authorization from Lohith Construction and client review consent.
- **Third-Party Trademarks:** `Saint-Gobain`, `Ultratech`, `JSW Neosteel`, `Asian Paints`, `Kajaria`, `Somany`, `Kohler`, `Jaquar`, `Legrand`, `Schneider Electric`, `Finolex`, `SBI`, `HDFC`, `ICICI`, `RERA` appear as text specifications. Ensure factual accuracy and avoid implying official endorsement/partnership where only product usage exists (**MEDIUM RISK**).
- **Developer Credit (`Footer.jsx:35-41`):** Links to `https://www.instagram.com/intellex.web/` (`meet the developers`) carried over from reference site (**UNVERIFIED**).

### D. npm Dependency Licenses
- `150/151` packages use permissive OSS licenses (`MIT`, `ISC`, `BSD-2-Clause`, `BSD-3-Clause`, `Apache-2.0`, `0BSD`), including all production dependencies (`react`, `react-dom`, `@tsparticles/engine`, `@tsparticles/slim` — all `MIT`).
- `1/151` package (`caniuse-lite`, `devDependencies` only) uses `CC-BY-4.0` (not shipped in `dist/`). **LOW RISK**.

---

## 7. SEO Findings

- **Good:** `<html lang="en">`, valid `<title>`, single `<h1>` on `/`, non-empty `alt` on all active project/gallery/interiors images, semantic `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`.
- **Missing / Broken:**
  - No `<meta name="description">`.
  - No `<link rel="canonical">`.
  - No Open Graph (`og:title`, `og:description`, `og:image`, `og:url`) or Twitter Card tags.
  - No `LocalBusiness` / `ConstructionCompany` JSON-LD structured data.
  - `/robots.txt` and `/sitemap.xml` are missing (serve `index.html` soft-404).
  - `/#interiors` has `0` `<h1>` headings (starts at `<h2>`), and hash routing (`#interiors`) prevents separate URL indexing by search engines.
  - `2` `<img src="">` elements with `alt=""` observed in DOM during browser audit (lazy/unrendered marquee or placeholder state).

---

## 8. Performance Findings

- **Total Static Footprint (`public/` & `dist/`):** **`79.45 MB`**.
- **Hero Video Bottleneck:** Both `no.mp4` (`6,180,003` B) and `yes.mp4` (`22,001,450` B) use `preload="auto"` on mount — fetching **`28.18 MB`** on initial page load even though one `<video>` is `display: none`.
- **Unoptimized Images:**
  - `16` gallery JPEGs total **`~45 MB`** (`2.2–3.6 MB` each at `2752x1536` / `4032x3024` for `300x320px` cards).
  - `newlogo.jpeg` is `2481x3508px` (`193.7 KB`) for a `56px` navbar height.
  - `goldencastle.png` is `1.14 MB` (`997x743px`).
  - `medavakkam (1..3).jpg` (`2.3 MB`) are orphaned in `public/projects/` and `dist/projects/`.
- **CLS & Render Blocking:** `58/58` `<img>` tags lack `width` and `height` HTML attributes; Google Fonts CSS + bundle CSS are render-blocking; `index-BkEZDsV3.js` is `422.15 KB` (`128.31 KB` gzip).

---

## 9. Broken Links and Assets Summary

- **HTTP `>= 400` Responses on `localhost:4173`:** `0` (all active `/` and `/#interiors` assets returned `200 OK`, and videos returned `206 Partial Content` with initial aborted range probes).
- **Origin Reference Caveat:** On the original site (`lohith-zeta.vercel.app/#interiors`), `7` image paths (`IMG_3312.jpeg`, `IMG_3313.jpeg`, `IMG_3315.jpeg`, `IMG_3315 (1).jpeg`, `IMG_3317.jpeg`, `IMG_3319.jpeg`, `IMG_3320.jpeg`) returned `HTTP 404`; this reproduction mapped those 7 cards to existing gallery JPEGs to avoid broken images (`InteriorsPage.jsx` / `siteData.js`).
- **Functional / Navigation Failures:** `Request Estimate` button on `/#interiors` failed to return to `#connect`; mobile (`<=768px`) header lacks navigation links; `/robots.txt` & `/sitemap.xml` soft-404; Headquarters `Get Directions` & address use placeholder values.

---

## 10. Critical Issues & Prioritized Recommended Fixes

1. **Clear Copyright / IP Rights (Critical):** Obtain written proof of ownership/licensing from Lohith Construction for all photos, logo, copy, and videos (especially replacing `Veo`-watermarked `no.mp4` and unverified stock/AI interior renders if unlicensed).
2. **Compress & Conditionally Load Media (Critical):** Replace dual `preload="auto"` hero videos (`28.18 MB`) with a single media-matched, faststart-encoded video (`<3 MB`) + `poster`; resize & convert `public/projects/*.jpeg` (`~45 MB`) to WebP (`<120 KB` each); remove unused `medavakkam (1..3).jpg` (`2.3 MB`) if not needed.
3. **Fix Mobile Navigation & `#interiors` Return CTA (High):** Add an accessible mobile menu drawer at `<=1024px` / `<=768px` (also fixing the `0px` collision at `1024px` and clipping at `~862px`), and refactor `Navbar.jsx` + `App.jsx` scroll-after-view-switch using `useEffect`.
4. **Add Security Headers & Strict Form Validation (High/Medium):** Add `vercel.json` with CSP, HSTS, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy`; enforce phone regex & positive `plotSize` validation in `DiscoveryHub.jsx`; replace placeholder HQ address/email/coordinates with verified business data.
5. **Add Complete SEO & Accessibility Markup (Medium):** Add meta description, canonical URL, OG/Twitter tags, LocalBusiness JSON-LD, `public/robots.txt`, `public/sitemap.xml`, `<h1>` on `#interiors`, `width`/`height` on `<img>` tags, and WAI-ARIA `role="tab"`/`aria-selected` on tabs.

---

## 11. Deployment Readiness

**Status: NOT READY FOR PRODUCTION.**  
The site should **not** be deployed publicly until copyright/licensing clearance (AUD-01, AUD-02), media optimization (AUD-03, AUD-04), mobile navigation & CTA bug fixes (AUD-05, AUD-06, AUD-07), HTTP security headers (AUD-08), verified HQ contact details (AUD-09), and core SEO metadata (AUD-12, AUD-13) are resolved and re-verified.
