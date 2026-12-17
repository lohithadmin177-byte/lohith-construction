# ASSET INVENTORY — Lohith Construction

Original website inspected: `https://lohith-zeta.vercel.app/`

## 1. Core Brand, Icon & Video Assets

| Asset Path | Type | Status on Origin | Size (Bytes) | Usage |
| :--- | :--- | :--- | :--- | :--- |
| `/fff.png` | PNG Image | HTTP 200 | 58,721 | Page favicon (`<link rel="icon">`) |
| `/assets/images/newlogo.jpeg` | JPEG Image | HTTP 200 | 198,390 | Header navbar brand logo (`alt="Lohith Construction"`) |
| `/assets/images/brand-authority-interior.jpg` | JPEG Image | HTTP 200 | 814,811 | `#about` Brand Authority right-column image (4:5 aspect) |
| `/assets/videos/no.mp4` | MP4 Video | HTTP 200 | 6,180,003 | Hero background video (desktop `>768px`) |
| `/assets/videos/yes.mp4` | MP4 Video | HTTP 200 | 22,001,450 | Hero background video (mobile `<=768px`) |

---

## 2. Project Portfolio Marquee Assets (`/projects/*`)

| Asset Path | Project Name | Location | Status on Origin | Size (Bytes) |
| :--- | :--- | :--- | :--- | :--- |
| `/projects/IMG_2758.jpeg` | Lohith Selvan Flats (`Ready to Move In`) | Medavakkam, Chennai | HTTP 200 | 186,229 |
| `/projects/ved.jpg` | Vedanth Vihar | Medavakkam, Chennai | HTTP 200 | 160,968 |
| `/projects/jj.jpeg` | Dar Al-Barakah | Perumbakkam, Chennai | HTTP 200 | 82,988 |
| `/projects/dar.jpg` | Individual House | Perumbakkam, Chennai | HTTP 200 | 98,257 |
| `/projects/indi.jpeg` | Individual House | Perumbakkam, Chennai | HTTP 200 | 169,201 |
| `/projects/bc5ea388-f91a-4d9c-9c3b-a7c45e653aec.jpeg` | Individual House | Medavakkam, Chennai | HTTP 200 | 82,988 |
| `/projects/anna.jpg` | Individual House | Anna Nagar, Chennai | HTTP 200 | 85,287 |
| `/projects/sho.jpg` | Aurelia | Sholinganallur, Chennai | HTTP 200 | 71,962 |
| `/projects/po.jpg` | Individual House | Ponmar, Chennai | HTTP 200 | 69,412 |
| `/projects/goldencastle.png` | Happy Homes (`Ready to Move In`) | Perumbakkam, Chennai | HTTP 200 | 1,168,197 |

---

## 3. Homepage 3D Flip Gallery Assets (`#gallery`, `/projects/*`)

All 16 assets downloaded successfully (HTTP 200):

| Asset Path | Card Title | Category | Size (Bytes) |
| :--- | :--- | :--- | :--- |
| `/projects/IMG_3314.jpeg` | Minimalist Bedroom | Bedroom | 2,224,929 |
| `/projects/1 (3).jpeg` | Luxe Lounge Suite | Living Room | 2,965,363 |
| `/projects/IMG_3321.jpeg` | Culinary Studio | Kitchen | 2,877,467 |
| `/projects/1 (7).jpeg` | Executive Den | Home Office | 3,167,893 |
| `/projects/IMG_3316.jpeg` | Pinnacle Dining Hall | Dining Room | 2,409,508 |
| `/projects/1 (1).jpeg` | Sanctuary Ensuite | Bathroom | 2,703,231 |
| `/projects/1 (6).jpeg` | Veranda Lounge | Outdoor | 2,843,858 |
| `/projects/jap.jpeg` | Skyline Penthouse | Penthouse | 3,154,725 |
| `/projects/1 (2).jpeg` | Monolithic Kitchen | Kitchen | 2,849,146 |
| `/projects/1 (5).jpeg` | Modernist Foyer | Foyer | 3,119,043 |
| `/projects/1 (4).jpeg` | Premium Living Space | Living Room | 3,476,316 |
| `/projects/1 (8).jpeg` | Signature Suite | Bedroom | 3,006,547 |
| `/projects/1 (9).jpeg` | Heritage Courtyard | Outdoor | 2,704,413 |
| `/projects/1 (10).jpeg` | Grand Master Suite | Bedroom | 3,679,592 |
| `/projects/1 (11).jpeg` | Designer Kitchen | Kitchen | 2,971,172 |
| `/projects/1 (12).jpeg` | Refined Living Hall | Living Room | 3,009,484 |

---

## 4. `#interiors` Subview Assets & Missing Origin Files

On the original `#interiors` route (`Lu` array in `index-CbjUjGsy.js`), 11 image paths are referenced, of which **4 return HTTP 200** and **7 return HTTP 404** on `https://lohith-zeta.vercel.app/`:

| Card Title | Original Referenced Path | Origin Status | Reproduction Resolution |
| :--- | :--- | :--- | :--- |
| Luxe Lounge Suite | `/projects/IMG_3312.jpeg` | **HTTP 404** | Mapped to downloaded original `/projects/1 (3).jpeg` (matches `Luxe Lounge Suite` in `#gallery`) |
| Monolithic Kitchen | `/projects/IMG_3313.jpeg` | **HTTP 404** | Mapped to downloaded original `/projects/1 (2).jpeg` (matches `Monolithic Kitchen` in `#gallery`) |
| Minimalist Bedroom | `/projects/IMG_3314.jpeg` | HTTP 200 (2,224,929 B) | Exact original `/projects/IMG_3314.jpeg` |
| Executive Den | `/projects/IMG_3315.jpeg` | **HTTP 404** | Mapped to downloaded original `/projects/1 (7).jpeg` (matches `Executive Den` in `#gallery`) |
| Atrium Gallery | `/projects/IMG_3315 (1).jpeg` | **HTTP 404** | Mapped to downloaded original `/projects/1 (9).jpeg` (original interior photo) |
| Pinnacle Dining Hall | `/projects/IMG_3316.jpeg` | HTTP 200 (2,409,508 B) | Exact original `/projects/IMG_3316.jpeg` |
| Veranda Lounge | `/projects/IMG_3317.jpeg` | **HTTP 404** | Mapped to downloaded original `/projects/1 (6).jpeg` (matches `Veranda Lounge` in `#gallery`) |
| Sanctuary Ensuite | `/projects/IMG_3318.jpeg` | HTTP 200 (2,355,746 B) | Exact original `/projects/IMG_3318.jpeg` |
| Modernist Foyer | `/projects/IMG_3319.jpeg` | **HTTP 404** | Mapped to downloaded original `/projects/1 (5).jpeg` (matches `Modernist Foyer` in `#gallery`) |
| Skyline Penthouse | `/projects/IMG_3320.jpeg` | **HTTP 404** | Mapped to downloaded original `/projects/jap.jpeg` (matches `Skyline Penthouse` in `#gallery`) |
| Culinary Studio | `/projects/IMG_3321.jpeg` | HTTP 200 (2,877,467 B) | Exact original `/projects/IMG_3321.jpeg` |

---

## 5. Inline SVGs & Web Fonts

- **Google Fonts:** `Outfit` (300–800) and `Plus Jakarta Sans` (300–700) loaded via `fonts.googleapis.com`.
- **Inline SVGs:**
  1. Utility Bar Instagram glyph (`viewBox="0 0 24 24"`, `13×13`)
  2. Utility Bar Phone glyph (`viewBox="0 0 24 24"`, `13×13`)
  3. Testimonials 5-star rating icon (`viewBox="0 0 24 24"`, `16×16`)
  4. Testimonials View More arrow (`viewBox="0 0 24 24"`, `28×28`)
  5. Floating WhatsApp widget logo (`viewBox="0 0 16 16"`, `fill="#FFF"`)
