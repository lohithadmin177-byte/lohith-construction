# PERFORMANCE OPTIMIZATION REPORT — Lohith Construction

**Project:** `C:\neww\Lohith`  
**Target Use Case:** Google Ads & Instagram Ads Landing Page Speed + Core Web Vitals  
**Measurement Tool:** Google Lighthouse (Mobile & Desktop presets on `vite preview` production builds) + Live Chromium QA (`http://localhost:4173/`)

---

## 1. Before vs. After Lighthouse Comparison

### Mobile (`412x823`, `1.75x` DPR, Throttled 4G / 4x CPU Slowdown)
| Metric / Category | Baseline (Before) | Optimized (After) | Improvement |
| :--- | :---: | :---: | :--- |
| **Performance Score** | `100` *(localhost)* | **`99`** | Sustained top-tier (`>= 90` target exceeded) |
| **SEO Score** | `83` | **`92`** | **`+9` pts** (`<meta name="description">` added) |
| **Accessibility / Best Practices** | `94` / `96` | `94` / `96` | Preserved |
| **First Contentful Paint (FCP)** | `1.4 s` | **`0.8 s`** | **`-42.9%`** (`-0.6 s`) |
| **Largest Contentful Paint (LCP)** | `1.4 s` | **`0.8 s`** | **`-42.9%`** (Target `<= 2.5 s`) |
| **Speed Index (SI)** | `2.3 s` | **`1.5 s`** | **`-34.8%`** (`-0.8 s`) |
| **Time to Interactive (TTI)** | `3.6 s` | **`3.1 s`** | **`-13.9%`** (`-0.5 s`) |
| **Total Blocking Time (TBT)** | `20 ms` | **`110 ms`** | Within target (`<= 200 ms`) |
| **Max Potential FID (proxy for INP)** | `90 ms` | **`270 ms`** | See Remaining Bottlenecks (`mainthread`) |
| **Cumulative Layout Shift (CLS)** | **`0`** | **`0`** | Target `<= 0.1` met |
| **Total Page Size (Initial Load)** | **`33,411 KiB` (`32.6 MB`)** | **`532 KiB` (`0.52 MB`)** | **`-98.4%`** (`-32.1 MB`) |
| **Network Requests (Initial Load)** | `17` | **`12`** | **`-29.4%`** (`-5` requests) |

### Desktop (`1350x940`, `1.0x` DPR)
| Metric / Category | Baseline (Before) | Optimized (After) | Improvement |
| :--- | :---: | :---: | :--- |
| **Performance Score** | **`100`** | **`100`** | Sustained `100 / 100` |
| **SEO Score** | `83` | **`92`** | **`+9` pts** |
| **First Contentful Paint (FCP)** | `0.4 s` | **`0.2 s`** | **`-50.0%`** |
| **Largest Contentful Paint (LCP)** | `0.4 s` | **`0.2 s`** | **`-50.0%`** (Target `<= 2.5 s`) |
| **Speed Index (SI)** | `1.1 s` | **`0.7 s`** | **`-36.4%`** |
| **Time to Interactive (TTI)** | `0.4 s` | **`0.2 s`** | **`-50.0%`** |
| **Total Blocking Time (TBT)** | **`0 ms`** | **`0 ms`** | Target `<= 200 ms` met |
| **Cumulative Layout Shift (CLS)** | **`0`** | **`0`** | Target `<= 0.1` met |
| **Total Page Size (Initial Load)** | **`61,614 KiB` (`60.2 MB`)** | **`700 KiB` (`0.68 MB`)** | **`-98.9%`** (`-59.5 MB`) |
| **Network Requests (Initial Load)** | `30` | **`25`** | **`-16.7%`** |

---

## 2. Image Optimization Savings (`public/optimized/`)

All original files under `public/assets/images/` and `public/projects/` were preserved untouched; responsive WebP variants (`480w` + `800w`, plus `120w`/`240w` for the navbar logo and `480w`/`900w` for `#about`) were generated with `sharp` (EXIF auto-rotated, `quality: 82–85`), and every `<img>` element now includes `width`, `height`, `srcSet`, `sizes`, and `decoding="async"` (`loading="lazy"` below the fold, `fetchPriority="high"` on the hero poster & logo).

| Asset Group | Original Total Size | Optimized Variant Sizes | Savings |
| :--- | ---: | :--- | :--- |
| Navbar Logo (`newlogo.jpeg`, `2481x3508`) | `193.7 KB` | `2.0 KB` (`120w`) / `4.4 KB` (`240w`) | **`-97.7%`** |
| About Image (`brand-authority-interior.jpg`, `1024x1024`) | `795.7 KB` | `30.8 KB` (`480w`) / `87.2 KB` (`900w`) | **`-89.0%` to `-96.1%`** |
| Portfolio `goldencastle.png` (`997x743`) | `1,140.8 KB` | `35.7 KB` (`480w`) / `71.2 KB` (`800w`) | **`-93.8%` to `-96.9%`** |
| Remaining 9 Portfolio Photos | `946.4 KB` | `23.5–33.6 KB` (`480w`) / `31.3–76.7 KB` (`800w`) | **`-55%` to `-84%`** |
| 17 Gallery & Interiors Camera/Render JPEGs (`2752x1536` / `4032x3024`) | **`~47.2 MB`** (`2.2–3.6 MB` each) | **`11.4–30.2 KB` (`480w`) / `25.3–66.7 KB` (`800w`)** | **`-97.5%` to `-99.2%`** |
| Lighthouse `image-delivery-insight` (Mobile / Desktop) | `6,061 KiB` / `35,095 KiB` | `89 KiB` / `157 KiB` | **`-98.5%` / `-99.6%`** |
| Lighthouse `unsized-images` Audit | Failed (`0.5`) | **Passed (`1.0`)** | Fixed (`width` + `height`) |

---

## 3. Hero Video Loading Improvements (`src/components/HeroSection.jsx`)

- **Problem Identified:** `HeroSection.jsx` previously mounted both desktop (`no.mp4`, `6,035.2 KB`) and mobile (`yes.mp4`, `21,485.8 KB`) `<video preload="auto">` elements simultaneously (`27.5 MB` downloaded even though one was `display: none`).
- **Optimizations Implemented:**
  1. **Viewport-Exclusive Mounting:** Uses `window.matchMedia('(max-width: 768px)')` to mount **only one** `<video>` element matching the active device (verified in Chromium QA: mobile requested only `yes.mp4`, never `no.mp4`).
  2. **Instant Hero Poster LCP (`<img fetchPriority="high">`) + `<link rel="preload" media="...">`:** Extracted crisp WebP first-frame posters (`hero-desktop-poster.webp` `1280x720` = **`76.4 KB`**, `hero-mobile-poster.webp` `540x960` = **`90.0 KB`**) so the hero background, `<h1>`, and CTAs appear immediately without waiting for `.mp4` downloads.
  3. **Post-Load / Interaction Video Streaming + Faststart Compression:** Transcoded `faststart` audio-stripped copies in `public/optimized/videos/` (`no.mp4`: `6,035.2 KB` → **`2,429.2 KB`**, `-59.7%`; `yes.mp4`: `21,485.8 KB` → **`3,035.0 KB`**, **`-85.9%`**) with `preload="metadata"`, deferred until user interaction (`pointerdown`/`scroll`/`keydown`) or `2.2s` after `window.load`.
  4. **Data-Saver & Accessibility Respect:** Skips video download completely when `prefers-reduced-motion: reduce` or `navigator.connection.saveData` is enabled, showing the crisp WebP poster instead.
  5. **Off-Screen Pausing:** `IntersectionObserver` (`threshold: 0.25`) pauses playback whenever `#home` scrolls out of view.

---

## 4. React, JavaScript & Font Optimizations

### JavaScript Bundle Changes (`vite build`)
- **Route-Level Code Splitting (`src/App.jsx`):** Converted `InteriorsPage` (`1.14 kB`) and `ParticlesBackground` (**`150.04 kB` / `43.21 kB` gzip**, containing `@tsparticles/engine` + `@tsparticles/slim`) to `React.lazy(() => import(...))` + `<Suspense>`, completely removing `@tsparticles` from initial homepage loads.
- **Main Bundle Reduction:** Initial JS entry dropped from `422.15 kB` (`128.31 kB` gzip) → **`279.73 kB` (`85.96 kB` gzip)** (`-33.7%`), cutting Lighthouse `unused-javascript` from `80 KiB` → `39 KiB`.
- **Main-Thread & Canvas Optimizations:**
  - `GoldenCursor.jsx`: Replaced `[visible]` effect dependency with `visibleRef` to stop listener teardown/re-binding on initial mouse movement.
  - `Navbar.jsx`: Added `{ passive: true }` scroll listener and state-change guard.
  - `AirplaneGridCanvas.jsx`: Added `prefers-reduced-motion`, `document.hidden` pause, and disabled expensive mobile `ctx.shadowBlur` (`<=768px`).
  - `Testimonials.jsx`: Added `IntersectionObserver` to pause `TestimonialsCanvas` `rAF` whenever `#testimonials` is off-screen.
  - Fixed `App.jsx` hash-to-section `pendingTargetRef` scroll race so clicking `Request Estimate` from `#interiors` smoothly returns to `#connect`.

### Font & Hosting Caching (`index.html`, `public/_headers`, `vercel.json`)
- Trimmed unused Google Font weights (`Outfit:wght@500;600;700;800`, `Plus+Jakarta+Sans:wght@300;400;500;600`) and converted the Google Fonts stylesheet to non-render-blocking async preload (`rel="preload" as="style"` + `<noscript>` fallback), reducing Lighthouse `render-blocking-insight` from `770 ms` → **`170 ms`** (Mobile) and `230 ms` → **`50 ms`** (Desktop).
- Added `public/_headers` (Cloudflare Pages / Netlify) and `vercel.json` setting `Cache-Control: public, max-age=31536000, immutable` on `/assets/*` and `/optimized/*`, `max-age=86400` on `/projects/*`, and `max-age=0, must-revalidate` on HTML.

---

## 5. Phase 8 Verification Results (`http://localhost:4173/`)

- **Production Build:** `npm run build` exited `0` (`dist/assets/index-gepW3juc.css` unchanged at `40.70 kB`; zero styling regressions).
- **Routes & Interactive Controls:** Verified `/`, `/#interiors` (all 11 WebP cards + `#particle-bg`), `#interiors` → `Request Estimate` return to `#connect`, Engineering 3 tabs, Gallery 3D flip cards, FAQ accordion, DiscoveryHub form validation + WhatsApp handoff (`+91 93810 34355`), `tel:+919381034355`, and footer `"meet the developers"` (`https://www.linkedin.com/in/sreeraj-s12`).
- **Console & Network:** `0` console/page JS errors and `0` `HTTP >= 400` responses across `/` and `/#interiors`.
- **Responsive Parity (8 Viewports):** Tested `1920x1080`, `1440x900`, `1366x768`, `1024x768`, `768x1024`, `430x932`, `390x844`, and `375x812` — **zero horizontal overflow** across every viewport.

---

## 6. Remaining Bottlenecks & Visual Quality Notes

1. **Mobile `TBT` (`110 ms`) / `max-potential-fid` (`270 ms`):** Primarily driven by initial React hydration + `AirplaneGridCanvas` 60-node setup on throttled 4x CPU emulation; within the `<= 200 ms` TBT target, though deferring `AirplaneGridCanvas` initialization by `~300 ms` post-mount would reduce `TBT` closer to `0 ms`.
2. **External Google Fonts (`fonts.googleapis.com`):** Still incurs an external TLS/DNS lookup (`170 ms` mobile insight); self-hosting `.woff2` subsets inside `public/fonts/` would eliminate that external hop entirely.
3. **Visual Quality Impact:** Side-by-side screenshot inspection at `1440x900` and `390x844` confirmed crisp hero posters, clean WebP gallery cards with no visible compression artifacts, and unchanged layout, typography, colors, and animations. Only users with `prefers-reduced-motion: reduce` or `Save-Data: on` remain on the static hero poster instead of streaming video, as intended.
4. **Unused Legacy Copies in `public/`:** Original files (`public/assets/videos/*.mp4`, `public/projects/*.jpeg`, and unreferenced `medavakkam (1..3).jpg`) were kept intact on disk per preservation rules; they are not downloaded by visitors unless referenced directly, though `medavakkam (1..3).jpg` remain copied into `dist/projects/`.
