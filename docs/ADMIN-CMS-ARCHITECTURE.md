# ADMIN PANEL & CUSTOM CMS ARCHITECTURE PROPOSAL — Lohith Construction

**Project Path:** `C:\neww\Lohith`  
**Document Type:** Architecture & Feasibility Proposal (Pre-Implementation Design)  
**Cost Target:** **$0 / month** ongoing subscription cost (Commercial-Use Compliant)

---

## 1. Existing Website Architecture

### Current Technical Stack
- **Framework & Bundler:** React `19.3.1` (`react-dom` `19.3.1`) bundled with Vite `6.4.6` (`@vitejs/plugin-react` `4.7.0`).
- **Routing:** Hash-based single-view switching in `src/App.jsx` (`window.location.hash === '#interiors'` toggles `<InteriorsPage />`; all other hashes render the 10-section homepage). No pathname-based router (`react-router-dom`) is installed yet.
- **Styling & Visual Effects:** Plain semantic CSS (`src/index.css`), Google Fonts (`Outfit`, `Plus Jakarta Sans`), custom 2D `<canvas>` backgrounds (`AirplaneGridCanvas.jsx`, `Testimonials.jsx`), custom cursor (`GoldenCursor.jsx`), and `@tsparticles/slim` (`3.9.1`) on `#interiors`.
- **Hosting / Deployment:** Static Vite build (`dist/`) originally hosted on Vercel (`lohith-zeta.vercel.app`). No backend API routes, database, authentication, or `vercel.json` exist in `C:\neww\Lohith`.

### Current Hardcoded Content Sources (`src/constants/siteData.js` & JSX Components)
| Content Area | Current Source | Current Structure |
| :--- | :--- | :--- |
| Business Contact & Service Areas | `src/constants/siteData.js:1-17` | `WHATSAPP_NUMBER_DISPLAY`, `WHATSAPP_URL`, `PHONE_HREF`, `INSTAGRAM_URL`, `DEVELOPER_URL`, `SERVICE_AREAS` (6 Chennai hubs) |
| Portfolio Projects | `src/constants/siteData.js:19-92` | `PORTFOLIO_PROJECTS` array (`10` items: `id`, `name`, `location`, `image`, `isSoldOut`, `isReadyToMoveIn`) |
| Homepage 3D Flip Gallery | `src/constants/siteData.js:94-207` | `GALLERY_ITEMS` array (`16` items: `src`, `title`, `location`, `desc`, `category`) |
| Interiors Showcase (`#interiors`) | `src/constants/siteData.js:211-277` | `INTERIORS_SHOWCASE` array (`11` items: `image`, `title`, `subtitle`, `variant`) |
| Engineering Standards Tabs | `src/constants/siteData.js:279-339` | `ENGINEERING_TABS` array (`3` tabs with nested `specs` label/value pairs) |
| Why Choose Lohith (`#values`) | `src/constants/siteData.js:341-370` | `VALUE_PROPOSITIONS` array (`6` items: `title`, `desc`) |
| Testimonials | `src/constants/siteData.js:372-442` | `TESTIMONIALS` array (`8` reviews: `quote`, `author`, `initial`, `role`, `title`, `rating`) |
| FAQs | `src/constants/siteData.js:444-485` | `FAQ_ITEMS` array (`8` Q&A items) |
| Hero, About, Materials, HQ, Footer | Hardcoded JSX | `HeroSection.jsx` (label, title, subtitle, video URLs), `BrandAuthority.jsx` (story, `20+` / `150+` / `50 Yr` / `4.9★` metrics, about image), `SpecsMatrix.jsx` (3 columns × 4 material specs), `DiscoveryHub.jsx` (HQ address, email, map embed), `Footer.jsx` |
| Blogs & SEO Metadata | Not yet implemented | `index.html` has only static `<title>`; no blog route (`/blog`, `/blog/:slug`), `robots.txt`, or `sitemap.xml` exists yet. |

---

## 2. Reusable Concepts from the OSM Electric CMS Architecture

Inspection of the sibling `C:\neww\OSM-electric` project structure (strictly at the architectural/file-layout level—no OSM business content, credentials, or data copied) reveals a clean, battle-tested separation of concerns that fits Lohith Construction well:

- **`admin/` Console Pattern (`index.html`, `admin.css`, `admin.js`):** Dedicated `/admin` dashboard isolated from public marketing bundles so public visitors never download admin UI JavaScript.
- **`api/` Domain Endpoints (`auth.js`, `blogs.js`, `content.js`, `faqs.js`, `media.js`, `reviews.js`, `seo.js`, `robots.txt.js`, `sitemap.xml.js`, plus entity endpoint):** Clean per-resource REST endpoints enforcing server-side auth, validation, and dynamic `robots.txt` / `sitemap.xml` generation.
- **`lib/` Shared Server Utilities (`auth.js`, `cors.js`, `env.js`, `sanitize.js`, `storage.js`):** Centralized CORS allowlist, token verification, HTML/input sanitization, and storage abstraction.
- **`scripts/` Operational Safety (`backup`, `restore`, `migrate`, `audit-e2e-pass`, regression tests):** Automated backup/restore CLI scripts and schema/isolation regression tests.

### Key Architectural Upgrades for Lohith Construction
1. **Replace Vercel Hobby + Firebase Storage/Functions:** As verified in official pricing/terms, **Vercel Hobby strictly prohibits commercial business sites**, and **Firebase Cloud Storage (`*.firebasestorage.app`) + Cloud Functions now require Blaze (paid billing account)**. For Lohith Construction, migrating the hosting/compute layer to **Cloudflare Pages + Pages Functions** solves both commercial compliance and `$0` compute cost.
2. **Add Separate Multi-Photo Project Galleries & Locations:** Unlike OSM's single-image vehicle entries, Lohith Construction needs a `projects` table paired with a `project_gallery_images` child table and normalized `locations` table so each project can own an independent ordered photo gallery without duplicating projects.
3. **Preserve Existing Visual Identity & URLs:** Existing `#home`, `#about`, `#portfolio`, `#interiors`, `#engineering`, `#values`, `#materials`, `#testimonials`, `#faq`, and `#connect` anchors continue working seamlessly while adding clean SEO routes (`/blog`, `/blog/:slug`, `/projects/:slug`, `/admin`).

---

## 3. Free Hosting, Database & Media Comparison

> **Strict Verification Note:** No service is labeled "unlimited" unless its official terms explicitly state so. All figures below reflect current published plan terms.

| Platform / Stack | Free Storage Limits | Database Limits | Image Upload Limits | Bandwidth / Egress Limits | Auth Limits | Hosting / Commercial Restrictions | Inactivity / Pause Policy | Payment Method Required? |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Firebase (Spark Plan)** | Hosting: `10 GiB`. **Cloud Storage buckets (`*.firebasestorage.app`) require Blaze.** | Firestore: `1 GiB` stored; `50,000` reads/day, `20,000` writes/day, `20,000` deletes/day | Blocked/restricted on new default buckets without **Blaze**; Cloud Functions require Blaze | Firestore: `10 GiB/mo`; Hosting: `10 GiB/mo` | Email/OAuth: `50,000` MAUs free (`3,000` DAUs if Identity Platform). Phone SMS requires Blaze. | Commercial use allowed, **but** Cloud Storage & Functions practically force Blaze upgrade | Services cut off until quota reset or Blaze upgrade; no 7-day DB pause | **No** for Spark; **Yes (card required)** for Blaze (needed for Storage/Functions) |
| **Supabase (Free Plan)** | File Storage: `1 GB` across buckets | `500 MB` PostgreSQL DB, `2` active projects/org, `500 MB` RAM; unlimited API requests | `50 MB` max file size default (within `1 GB` bucket cap) | `5 GB` standard egress + `5 GB` cached egress/mo | `50,000` MAUs via Supabase Auth | **Commercial use allowed**; no automated daily backups on Free | **Auto-pauses after 7 days of low/no DB activity** (manual dashboard resume required; data kept up to 1 year) | **No** |
| **Cloudflare Pages + D1 + Workers (Free)** | Pages static site + D1 `5 GB` account total (`500 MB` max/DB, up to `10` DBs); KV `1 GB` | D1: `5 million` rows read/day, `100,000` rows written/day; `50` queries/invocation; `7`-day Time Travel | Via external media store (e.g., Cloudinary) or small D1/Git assets; Worker request body `100 MB` max | **Pages static assets: Unlimited bandwidth** per Cloudflare terms. Functions: `100,000` req/day | Custom auth inside Pages Functions (no user-count cap from platform) | **Commercial use allowed**; `500` builds/month | **No inactivity pause**; scales to zero; daily D1 caps reset at `00:00 UTC` | **No** for Pages/Workers/D1; (**Yes** only if enabling Cloudflare R2) |
| **Git-Based CMS (Decap / Pages CMS + Private GitHub Repo + Cloudflare Pages)** | GitHub recommends `<1 GB` repo (`100 MB` max file, `50 MB` warning); Decap does not support Git LFS | No relational DB (flat Markdown/JSON files in Git) | Storing many raw images bloats Git history; best paired with Cloudinary | If hosted on **Cloudflare Pages**: unlimited static bandwidth. *(GitHub Pages prohibits commercial sites & caps `100 GB/mo`)* | GitHub OAuth (needs tiny OAuth proxy worker for Decap; Pages CMS uses GitHub app) | GitHub private repos allow commercial code; must **not** host commercial site on GitHub Pages | **No inactivity pause** | **No** |
| **Self-Hosted Open-Source CMS (Strapi / Directus on Render, Fly.io, or Oracle Cloud)** | **Render:** no persistent disk on free.<br>**Fly:** tiny volumes eat `$5` credit.<br>**Oracle Always Free:** `200 GB` block storage | **Render:** `1 GB` Postgres **expires after 30 days**.<br>**Oracle:** `2` Autonomous DBs (`20 GB` each) or self-hosted Postgres | Limited by VM RAM/disk; Render `512 MB` & Fly `256 MB` OOM under Node CMS | **Oracle Always Free:** `10 TB/mo` outbound.<br>**Render:** `100 GB/mo` | Self-managed (unlimited users in software) | Render/Fly too small for Strapi/Directus. Oracle ARM (`2 OCPU / 12 GB RAM`) handles it, but often hits "out of host capacity" | **Render:** sleeps after `15 min` (`30–50s` cold start).<br>**Oracle:** reclaims instances idle for `30+` consecutive days | **Render:** No.<br>**Fly:** Card needed for `$5/mo` recurring credit.<br>**Oracle:** **Card required** for verification |
| **Media Add-On: Cloudinary (Free Plan)** | Shared `25` monthly credits (`1` credit = `1 GB` storage OR `1 GB` bandwidth OR `1,000` transformations) | N/A (Media CDN) | `10 MB` image / `100 MB` video max per upload (plan dependent) | Shared within `25` credits/mo (e.g., `5 GB` storage + `15 GB` delivery + `5,000` transforms) | API key/secret kept **server-side** for signed uploads | Commercial use allowed; hard stop when 25 credits exhausted (no surprise bill) | No 7-day pause | **No** |
| **Hosting Note: Vercel (Hobby)** | `100 GB` Fast Data Transfer/mo | N/A | N/A | `100 GB/mo` | N/A | **Strictly non-commercial / personal only** per Vercel ToS | Paused on overage | No (Hobby) |

---

## 4. Recommended CMS Architecture

### Recommended Stack (`$0/month`, Commercial-Safe, Zero Credit Card, Zero 7-Day Pause)
- **Public Frontend & Admin SPA:** React + Vite hosted on **Cloudflare Pages** (commercial use allowed, unlimited static bandwidth, global CDN).
- **Backend API Layer:** **Cloudflare Pages Functions** (`/api/*` serverless edge endpoints, `100,000` free requests/day).
- **Database:** **Cloudflare D1** (SQLite at the edge — `500 MB`/DB, `5M` rows read/day, `100K` rows written/day, `7`-day point-in-time Time Travel backups, zero inactivity pausing).
- **Media Storage & Optimization:** **Cloudinary Free Plan** (`25` credits/month, automatic WebP/AVIF & resizing transformations, signed server-authorized uploads, zero credit card required) — cutting Lohith Construction's `79.45 MB` unoptimized image/video weight by >85% so monthly bandwidth easily stays within free credits.

### Why This Beats the Alternatives for Lohith Construction
1. Unlike **Supabase Free**, Cloudflare D1 **never auto-pauses after 7 days** of quiet traffic.
2. Unlike **Firebase**, it **does not force a Blaze credit card** for image uploads or serverless functions.
3. Unlike **Git-based CMS**, it supports **structured relational data** (separate project galleries, locations, services, blogs, FAQs, testimonials, SEO) + instant live database publishing without waiting 1–2 minutes per Vite rebuild.
4. Unlike **Vercel Hobby**, **Cloudflare Pages permits commercial business websites** on the `$0` tier.

### Target Route & Module Architecture
- **Public Routes (React Router / Clean Pathnames + Legacy Hash Redirects):**
  - `/` (Homepage — loads published sections from `/api/public/bootstrap` with static fallback)
  - `/interiors` (and `#interiors` compatibility redirect)
  - `/projects` and `/projects/:slug` (Individual project detail + dedicated multi-photo gallery)
  - `/blog` and `/blog/:slug` (Published articles with SEO metadata)
  - `/robots.txt` and `/sitemap.xml` (Dynamic Pages Functions generated from published DB rows)
- **Admin Routes (Code-split lazy bundle or `/admin`):**
  - `/admin/login` (Protected authentication gate)
  - `/admin/*` (Protected by server-verified `HttpOnly` session cookie)

---

## 5. Database Schema Proposal (Cloudflare D1 / SQLite)

All content tables support explicit `status` (`'draft' | 'published' | 'archived'`), timestamps, and soft-delete or audit tracking.

```sql
-- 1. Admin Users & Sessions
CREATE TABLE admin_users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  password_hash TEXT NOT NULL,      -- PBKDF2-SHA256 / Argon2id salt+hash
  role TEXT NOT NULL DEFAULT 'editor', -- 'super_admin' | 'editor'
  is_active INTEGER NOT NULL DEFAULT 1,
  failed_attempts INTEGER NOT NULL DEFAULT 0,
  locked_until TEXT,
  last_login_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE admin_sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
  token_hash TEXT UNIQUE NOT NULL,  -- SHA-256 of opaque random token
  expires_at TEXT NOT NULL,
  ip_address TEXT,
  user_agent TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 2. Project Locations (Chennai Service Areas & Hubs)
CREATE TABLE locations (
  id TEXT PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,        -- e.g. 'Perumbakkam', 'Medavakkam'
  city TEXT NOT NULL DEFAULT 'Chennai',
  state TEXT NOT NULL DEFAULT 'Tamil Nadu',
  slug TEXT UNIQUE NOT NULL,
  is_service_area INTEGER NOT NULL DEFAULT 1,
  display_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'published'
);

-- 3. Projects & Separate Project Galleries
CREATE TABLE projects (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  location_id TEXT REFERENCES locations(id) ON DELETE SET NULL,
  location_display TEXT NOT NULL,   -- e.g. 'Medavakkam, Chennai, Tamil Nadu'
  category TEXT NOT NULL,           -- 'Residential' | 'Commercial' | 'Custom Villa' | 'Flats'
  cover_media_id TEXT REFERENCES media_assets(id) ON DELETE SET NULL,
  summary TEXT,
  badge_type TEXT DEFAULT 'none',   -- 'none' | 'ready_to_move' | 'sold_out' | 'ongoing'
  display_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'draft', -- 'draft' | 'published' | 'archived'
  published_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE project_gallery_images (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  media_id TEXT NOT NULL REFERENCES media_assets(id) ON DELETE CASCADE,
  caption TEXT,
  alt_text TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_cover INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 4. Interiors Showcase Items
CREATE TABLE interior_items (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  subtitle TEXT,
  category TEXT NOT NULL,
  description TEXT,
  media_id TEXT NOT NULL REFERENCES media_assets(id) ON DELETE RESTRICT,
  card_variant TEXT DEFAULT 'variant-1',
  show_on_home_flip INTEGER NOT NULL DEFAULT 1,
  show_on_interiors_page INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'draft'
);

-- 5. Services & Engineering / Material Specifications
CREATE TABLE services (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,           -- 'value_prop' | 'engineering_phase' | 'material_spec' | 'service'
  short_description TEXT NOT NULL,
  specs_json TEXT,                  -- JSON array of { label, value }
  icon_or_media_id TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'draft'
);

-- 6. Blog Management
CREATE TABLE blogs (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT,
  content_markdown TEXT NOT NULL,   -- Sanitized before render
  cover_media_id TEXT REFERENCES media_assets(id) ON DELETE SET NULL,
  author_name TEXT NOT NULL,
  category TEXT,
  tags_json TEXT,
  seo_title TEXT,
  seo_description TEXT,
  status TEXT NOT NULL DEFAULT 'draft',
  published_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 7. Testimonials & FAQs
CREATE TABLE testimonials (
  id TEXT PRIMARY KEY,
  author TEXT NOT NULL,
  role TEXT NOT NULL,
  title TEXT NOT NULL,
  quote TEXT NOT NULL,
  rating INTEGER NOT NULL DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  avatar_color TEXT DEFAULT '#d4af37',
  sort_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'draft'
);

CREATE TABLE faqs (
  id TEXT PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'draft'
);

-- 8. Singleton Site Settings, Homepage, About/Contact & SEO
CREATE TABLE site_sections (
  section_key TEXT PRIMARY KEY,     -- 'hero' | 'about_metrics' | 'contact_hq' | 'footer' | 'admin_settings'
  data_json TEXT NOT NULL,          -- Structured JSON for section fields & stats
  updated_by TEXT REFERENCES admin_users(id),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE seo_metadata (
  route_pattern TEXT PRIMARY KEY,   -- '/' | '/interiors' | '/blog' | '/projects'
  title TEXT NOT NULL,
  meta_description TEXT NOT NULL,
  canonical_url TEXT,
  og_title TEXT,
  og_description TEXT,
  og_image_url TEXT,
  noindex INTEGER NOT NULL DEFAULT 0,
  schema_json TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 9. Media Library & Audit Trail
CREATE TABLE media_assets (
  id TEXT PRIMARY KEY,
  public_id TEXT UNIQUE NOT NULL,   -- Cloudinary public_id
  secure_url TEXT NOT NULL,
  format TEXT NOT NULL,             -- 'webp' | 'jpg' | 'png' | 'mp4'
  width INTEGER,
  height INTEGER,
  bytes INTEGER NOT NULL,
  alt_text TEXT,
  folder TEXT NOT NULL DEFAULT 'general',
  uploaded_by TEXT REFERENCES admin_users(id),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE audit_logs (
  id TEXT PRIMARY KEY,
  actor_id TEXT REFERENCES admin_users(id),
  action TEXT NOT NULL,             -- 'create' | 'update' | 'publish' | 'unpublish' | 'delete' | 'login'
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  summary TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
```

---

## 6. Admin Dashboard Module Design

All 14 requested CMS modules map to dedicated screens in `/admin`:

1. **Dashboard:** Live counts (Published vs Draft blogs, active projects, total gallery photos, FAQs, testimonials, media storage quota gauge), quick links ("New Blog", "Add Project", "Upload Media"), and recent `audit_logs` activity feed.
2. **Blog Management:** Rich Markdown/structured editor with live preview, auto-slug generator (collision-checked), cover image picker from Media Library, category/tags, Draft / Published / Archived toggle, and per-post SEO overrides.
3. **Project Management:** CRUD for projects (`title`, `slug`, `location`, `badge_type` e.g. `Ready to Move In` / `Sold Out`, `cover_media_id`, `display_order`, `status`). Editing updates the existing UUID row in-place (`PUT /api/admin/projects/:id`), preventing duplicates.
4. **Separate Project Galleries:** Dedicated gallery manager inside each project (`/admin/projects/:id/gallery`) supporting multi-file upload, drag-and-drop `sort_order`, captions, `alt_text`, and cover photo selection without mixing photos across projects.
5. **Project Locations:** Manage the 6+ Chennai service locations (`Perumbakkam`, `Sholinganallur`, `Sithalapakkam`, `Pallikaranai`, `Medavakkam`, `Anna Nagar`), toggling `is_service_area` (controls `#connect` & FAQ dynamic location list) and `status`.
6. **Services Management:** Manage `Why Choose Lohith` value cards, `Engineering Standards` 3-tab technical specs, and `The Master Specification` material brands.
7. **Testimonials:** CRUD for client reviews (`author`, `role`, `title`, `quote`, `rating` 1–5, `avatar_color`, `status`, ordering).
8. **FAQ Management:** CRUD + drag ordering for FAQ Q&As with Draft/Published status.
9. **Homepage Content:** Edit Hero label, H1 title, subtitle, CTA labels, hero video/poster URLs, and About metrics (`20+`, `150+`, `50 Yr`, `4.9★`) via structured form fields.
10. **About & Contact Content:** Edit founder story copy (`Mr. T. Balachandar`), corporate HQ address, verified WhatsApp number (`+91 93810 34355`), email, Google Maps coordinates/embed URL, and footer links.
11. **SEO Management:** Per-route `<title>`, `<meta description>`, canonical URL, Open Graph image/copy, `noindex` switch, and automatic `sitemap.xml` / `robots.txt` regeneration.
12. **Media Library:** Grid browser filtered by folder (`projects`, `interiors`, `blogs`, `brand`), showing dimensions/file size/alt text, usage reference check before deletion (prevents deleting an image currently bound to a published project/blog).
13. **Admin Authentication:** Email + password login with rate-limiting/account lockout (`5` failed tries -> `15 min` lock), session revocation, and password change flow.
14. **Admin Settings:** Manage admin users & roles (`super_admin` vs `editor`), trigger manual JSON database export/backup download, and view system health/audit logs.

---

## 7. Authentication & Security Architecture

- **Password Hashing:** Strong salted hashing via Web Crypto **PBKDF2-SHA256** (`>= 100,000` iterations, unique 16-byte random salt per user) or **Argon2id**; timing-safe constant-time comparison.
- **Session Management:** Server issues an opaque `256-bit` random session token stored hashed (`SHA-256`) in `admin_sessions`, delivered via **`HttpOnly; Secure; SameSite=Strict; Path=/`** cookie (never `localStorage` tokens, eliminating token theft via XSS).
- **Server-Side Authorization & RBAC:**
  - Every `/api/admin/*` Pages Function runs middleware verifying session cookie + expiry + `is_active` flag before executing any handler.
  - `super_admin` can manage `admin_users`, `site_sections`, `seo_metadata`, and hard deletes; `editor` can create/edit/publish blogs, projects, galleries, FAQs, and testimonials.
- **CSRF & Origin Protection:** `SameSite=Strict` cookies combined with strict `Origin` / `Referer` header validation on all `POST`, `PUT`, `PATCH`, `DELETE` requests, plus an anti-CSRF double-submit or custom header check.
- **Input Validation & Sanitization:** Strict Zod/schema validation on every endpoint (length limits, URL `https:` allowlist, positive integers, enum checks); Blog Markdown rendered safely via `marked` + `DOMPurify` (never unsanitized `dangerouslySetInnerHTML`).
- **Secure Image Uploads:**
  - Admin requests a short-lived **signed upload signature** from `POST /api/admin/media/sign` (keeps Cloudinary `API_SECRET` strictly in Cloudflare encrypted environment secrets—never in frontend bundle).
  - Enforce server & Cloudinary upload presets: allowed MIME/magic bytes (`image/jpeg`, `image/png`, `image/webp`, `video/mp4` only; block SVG/HTML uploads to prevent stored XSS), max `5 MB` images / `10 MB` video, auto-strip EXIF GPS metadata.
- **Backup & Recovery Strategy:**
  - **Layer 1 (Platform):** Cloudflare D1 Time Travel (`7`-day point-in-time recovery included free).
  - **Layer 2 (Automated Export):** GitHub Actions scheduled weekly cron (`$0`) or on-demand Admin Settings export calling a signed backup endpoint / `wrangler d1 export` to save encrypted SQL/JSON snapshots into a private GitHub repository (`backups/`).

---

## 8. Image Storage Strategy

- **Why Move Out of `public/`:** Currently `public/` holds `79.45 MB` of unoptimized media (`47 MB` raw camera JPEGs + `28.18 MB` MP4s). Static Git bundling hits slow builds and GitHub's `<1 GB` recommendation quickly.
- **Recommended Pipeline (Cloudinary Free Tier — 25 Credits/mo):**
  1. Upload existing verified assets + future CMS uploads into structured Cloudinary folders (`lohith/projects`, `lohith/interiors`, `lohith/blogs`, `lohith/brand`).
  2. Deliver via Cloudinary transformation URLs (`f_auto,q_auto,w_800` for project cards/gallery, `f_auto,q_auto,w_1200` for blog covers, `f_auto,q_auto,w_120` for navbar logo).
  3. **Bandwidth Impact:** Resizing `~3 MB` JPEGs to `~70 KB` WebP/AVIF reduces per-image payload by **97%** (`~1.2 MB` per full homepage image view instead of `47 MB`), allowing ~15,000+ monthly gallery views inside Cloudinary's free `25` credits!
  4. Hero video optimization: Compress `no.mp4` (`<2.5 MB`) and `yes.mp4` (`<2.5 MB`) with `faststart` and render only the active viewport source.

---

## 9. Live Website Publishing Workflow

1. **Draft vs Published Isolation:**
   - All public endpoints (`GET /api/public/*`) query strictly `WHERE status = 'published'`. Drafts and archived entries are **never** returned to unauthenticated clients.
   - Admin preview uses an authenticated preview flag (`?preview=1` validated server-side via admin cookie).
2. **Idempotent Editing (Zero Duplicates):**
   - Creating a record generates a stable UUID `id` and enforces a `UNIQUE` constraint on `slug`. Updating calls `PUT /api/admin/<entity>/:id` against the existing primary key—never `INSERT`ing a duplicate row.
3. **Safe Deletion:**
   - Media deletion checks foreign references across `projects`, `project_gallery_images`, `blogs`, and `interior_items` and blocks or warns if in use.
   - Deleting a blog/project defaults to archiving (`status = 'archived'`, removing it from public API & `sitemap.xml` cleanly) with an explicit `super_admin`-only permanent delete confirmation.
4. **Persistence & Immediate Live Updates:**
   - Public pages read directly from D1 via `/api/public/*` (short edge cache e.g. `max-age=60, stale-while-revalidate=300` or instant cache purge via Cloudflare Cache API on publish), so changes persist across refreshes and appear live within seconds without requiring a full code rebuild.
5. **URL & SEO Preservation:**
   - All existing section IDs (`#home`, `#about`, `#portfolio`, `#gallery`, `#engineering`, `#values`, `#materials`, `#testimonials`, `#faq`, `#connect`) and `#interiors` hash compatibility remain intact.
   - Blog/project slugs trigger automatic `301` redirect entries if an admin renames a published slug.

---

## 10. Deployment Strategy

- **Host:** **Cloudflare Pages** connected to a **private GitHub repository** (`$0/month`, commercial use permitted).
- **Environments:**
  - `main` branch -> Production (`lohithconstruction.com` / `*.pages.dev`).
  - `staging` / PR branches -> Automatic Preview deployments bound to a separate `lohith-cms-staging` D1 database.
- **Security Headers (`public/_headers`):** Configure `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`.
- **Secrets Management:** Store `SESSION_SECRET`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, and initial admin bootstrap secret solely in Cloudflare Pages Dashboard Environment Variables (Encrypted).

---

## 11. Estimated Ongoing Costs

| Component | Service | Monthly Cost | Exceeds Free Tier If... |
| :--- | :--- | ---: | :--- |
| Frontend + Edge API | Cloudflare Pages + Functions | **$0.00** | `>100,000` dynamic API requests/day or `>500` Git builds/mo *(static bandwidth is unlimited)* |
| Relational Database | Cloudflare D1 | **$0.00** | `>500 MB` DB data, `>5M` rows read/day, or `>100K` writes/day |
| Media Storage & CDN | Cloudinary Free Plan | **$0.00** | `>25` monthly credits (~`5 GB` storage + `~20 GB` transformed image delivery/mo) |
| Source Control & CI Backups | GitHub Free (Private Repo) | **$0.00** | Repo `>1 GB` or `>2,000` Actions minutes/mo |
| Domain & SSL | Existing domain + Cloudflare SSL | **$0.00** *(excl. annual domain renewal)* | — |
| **Total Ongoing CMS Cost** | — | **$0.00 / month** | — |

---

## 12. Free-Tier Limitations & Risks

1. **D1 Daily Row-Read Cap (`5M` rows/day):** Poorly indexed `SELECT *` queries on high traffic could burn the 5M row-read cap. *Mitigation:* Add explicit indexes on `(status, sort_order)`, `(slug)`, and `(project_id)`, and return a cached aggregated `/api/public/bootstrap` payload (`Cache-Control: public, max-age=60`).
2. **Cloudinary `25` Credit Ceiling:** Serving unoptimized `3 MB` images or `21 MB` MP4 videos from Cloudinary would exhaust `25` credits quickly. *Mitigation:* Enforce WebP/AVIF transformations (`w_800,f_auto,q_auto`) and keep compressed hero videos on Cloudflare Pages static CDN (where static bandwidth is unlimited) while storing CMS photos in Cloudinary.
3. **Cloudflare Functions `100,000` req/day:** Burst bot traffic hitting uncached `/api/public/*` endpoints counts toward `100K`/day. *Mitigation:* Cache public GET JSON responses at Cloudflare CDN edge (`Cache-Control: public, s-maxage=120`) so CDN cache hits do not invoke Functions.
4. **No Native `0`-Config D1 GUI:** Admin panel itself provides the full content GUI, and `wrangler d1` provides CLI migrations/exports.

---

## 13. Phased Implementation Plan

- **Phase 1 — Foundation, Routing & Security Headers:** Add `react-router-dom`, preserve legacy anchor/`#interiors` redirects, add `_headers` security policy, `public/robots.txt`, `public/sitemap.xml`, SEO tags, and mobile hamburger drawer.
- **Phase 2 — Database & Auth Backend (`/api/admin/auth`, D1 Schema):** Provision Cloudflare D1 schema (`0001_init.sql`), PBKDF2 password hashing, `HttpOnly` session cookies, RBAC middleware, and seed script migrating `siteData.js` into D1.
- **Phase 3 — Media Library & Asset Optimization:** Wire Cloudinary signed upload API (`/api/admin/media`), optimize existing verified photos (`f_auto,q_auto`), and bind media selector modal.
- **Phase 4 — Core CMS Modules (`/admin`):** Build Dashboard, Projects + Separate Project Galleries, Locations, Blogs, Interiors, Services/Specs, Testimonials, FAQs, Homepage/About/Contact editors, SEO manager, and Admin Settings.
- **Phase 5 — Public Live Data Integration & Verification:** Connect homepage, `/interiors`, `/projects/:slug`, `/blog`, `/blog/:slug`, and dynamic `/sitemap.xml` to live published D1 data with static fallback; run end-to-end persistence, security, and responsive audits before cutover.
