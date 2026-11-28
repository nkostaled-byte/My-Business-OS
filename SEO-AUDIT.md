# SEO Audit — My Business OS

**Site:** https://dashboard.mygrafixmedia.com
**Audited:** 26 November 2026
**Stack:** Vite + React 19 SPA, React Router, Cloudflare Workers static assets
**Method:** Source review, live HTTP checks (headers, status codes, redirects, payload sizes), robots/sitemap validation, metadata extraction. No Search Console or analytics access was available, so no traffic/index-coverage data is included.

---

## Executive summary

**Health: moderate.** The on-page layer is disciplined — unique titles/descriptions, self-referencing canonicals, Open Graph, JSON-LD, valid OG image (1200×630), sitemap and robots are all present. The blocker is **delivery architecture**: the site is a client-rendered SPA, so every URL returns the same HTML shell, the same homepage title, and the same homepage canonical. Google renders JavaScript, but social scrapers, many AI crawlers, and some secondary engines do not. Combined with soft 404s and indexable private routes, this is the root cause of most findings below.

### Top 5 priorities

1. **Every route serves identical raw HTML** (homepage title/canonical, empty `<body>`). `/pricing`, `/features`, and `/app/orders` all return the homepage canonical. Social/AI crawlers see one page.
2. **Soft 404s and HTML served for missing assets.** Unknown URLs and even missing `.js` files return `200 text/html`.
3. **Private routes are indexable.** `/app/*`, `/login`, `/onboarding` return `200 index, follow` with a homepage canonical until JS runs.
4. **No HTTP → HTTPS redirect.** `http://dashboard.mygrafixmedia.com/` returns `200`.
5. **One 1.87 MB JS bundle (~500 KB compressed)** is shipped to every marketing visitor, including the entire dashboard (POS, inventory, charts, Supabase).

### What is working

- `robots.txt` is reachable and declares the sitemap.
- `sitemap.xml` is valid XML, contains only canonical marketing URLs, no private routes.
- Canonical, title, description, and JSON-LD are all defined in source (`index.html`, `src/lib/seo.ts`).
- OG image exists, is PNG, 1200×630, 106 KB.
- HTTPS certificate valid; Brotli compression enabled; Cloudflare TTFB ~230 ms from Johannesburg.
- Responsive Tailwind layout, viewport meta present, one H1 per public page.
- No images missing `alt` attributes on public pages.
- `Organization` / `WebSite` / `WebApplication` structured data is already present.

---

## Technical SEO findings

### T1 — Client-only rendering: all routes share one HTML shell
**Impact:** High · **Priority:** P0

**Evidence**
- `https://dashboard.mygrafixmedia.com/pricing` raw HTML: `<title>My Business OS — Bookings, POS, Orders & Inventory in One Platform</title>`, `<link rel="canonical" href="https://dashboard.mygrafixmedia.com/">`.
- `https://dashboard.mygrafixmedia.com/app/orders` returns the same title/canonical and `index, follow`.
- Body is only `<div id="root"></div>`; content requires JS.
- Metadata is applied client-side in `src/lib/seo.ts:132` and unknown paths fall back to `HOME_META` (`src/lib/seo.ts:97-100`).

**Why it matters**
Google can render JS, but rendering is deferred and not guaranteed for every page. LinkedIn/X/Facebook/Slack scrapers do not execute JS, so every shared link shows the homepage card. Most AI/answer-engine crawlers do not render JS either, so the product is effectively invisible to them.

**Fix**
Prerender the public routes at build time (or SSR them). Each URL must return its own `<title>`, description, canonical, OG/Twitter tags, and at least the H1/main content in HTML. The existing `ROUTE_META` map is already the source of truth — generate static shells from it. Strategic option: move the marketing pages to the existing Next.js site at `mygrafixmedia.com` (already SSR) and keep this subdomain for the authenticated app.

### T2 — Soft 404s; missing assets return HTML with 200
**Impact:** High · **Priority:** P0

**Evidence**
- `GET /this-page-does-not-exist-12345` → `200 OK`, homepage metadata.
- `GET /assets/index-DWH2Qypw.js` (stale hash) → `200 OK`, `Content-Type: text/html`, 5,477 bytes. A missing JS file is served the SPA shell.
- Cause: `wrangler.jsonc:10` sets `not_found_handling: "single-page-application"`, which applies to asset paths too.

**Why it matters**
Google reports these as “Soft 404” and wastes crawl budget. Stale cached HTML referencing an old bundle can receive HTML instead of JS, breaking the app for returning users. Asset misses also poison CDN/browser caching.

**Fix**
Route `/assets/*` and non-app paths through a small Worker (or Worker-first rule) that returns a real `404`. Keep SPA fallback only for known client routes. Add a `NotFound` route that renders a proper 404 page, and return `404` status for it.

### T3 — Private routes are indexable
**Impact:** High · **Priority:** P0

**Evidence**
- `/login`, `/onboarding`, `/app`, `/app/orders` all return `200` with `<meta name="robots" content="index, follow">` and the homepage canonical.
- `noindex` is only applied after JS runs (`src/lib/seo.ts`), which crawlers may never execute.
- `public/robots.txt` has no `Disallow` for these paths.

**Why it matters**
Index bloat and thin/duplicate pages under `/app/*`; login and onboarding pages competing with marketing pages. Auth-gated content should never be crawlable.

**Fix**
- Add to `public/robots.txt`:
  ```
  Disallow: /app
  Disallow: /login
  Disallow: /onboarding
  ```
- Also send `X-Robots-Tag: noindex` for those paths at the Worker/Cloudflare layer (defence in depth; robots.txt alone prevents crawling, not indexing of linked URLs).

### T4 — HTTP is not redirected to HTTPS
**Impact:** High · **Priority:** P0

**Evidence**
- `curl -I http://dashboard.mygrafixmedia.com/` → `HTTP/1.1 200 OK` (no `Location`).
- No `Strict-Transport-Security` header on HTTPS responses.

**Why it matters**
Duplicate protocol versions, insecure first hop, and a trust/security signal for users and crawlers. Canonicals are HTTPS, but the HTTP copy is fully served.

**Fix**
Enable Cloudflare **Always Use HTTPS** for the zone, then add HSTS (`max-age=31536000; includeSubDomains; preload` once verified). Verify `http://` returns `301` to the HTTPS URL.

### T5 — Security headers missing
**Impact:** Medium · **Priority:** P1

**Evidence:** Responses include only Cloudflare/NEL headers. No `Strict-Transport-Security`, `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, or `Permissions-Policy`.

**Fix:** Add at the Worker/Cloudflare response-header layer. Start with `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, then a report-only CSP.

### T6 — Hashed assets are not cacheable
**Impact:** Medium · **Priority:** P1

**Evidence:** `Cache-Control: public, max-age=0, must-revalidate` on `/assets/index-*.js` and `.css`, despite content-hashed filenames.

**Why it matters**
Every repeat visit revalidates a 500 KB bundle. Hurts repeat-visit speed and Core Web Vitals field data.

**Fix:** Serve `/assets/*` with `Cache-Control: public, max-age=31536000, immutable`. Keep `max-age=0, must-revalidate` for HTML.

### T7 — One large JS bundle, no route splitting
**Impact:** High · **Priority:** P1

**Evidence**
- Local build: `dist/assets/index-DWH2Qypw.js` = 1,873,911 bytes.
- Live: ~500,574 bytes compressed for the marketing homepage.
- `src/App.tsx` imports every page eagerly, including POS, inventory, billing, Supabase, Recharts, and Motion.

**Why it matters**
Marketing visitors pay for the entire dashboard before seeing the hero. This is the main LCP/INP risk on mobile, and it inflates the cost of every paid click.

**Fix:** `React.lazy()` + `Suspense` per route (public and dashboard separately), and split vendor chunks (`recharts`, `@supabase`, `motion`, `posthog`). Target < 200 KB compressed for the marketing entry.

### T8 — URL variants return 200
**Impact:** Medium · **Priority:** P1

**Evidence**
- `/pricing/` → `200`
- `/PRICING` → `200`
- `/index.html` → `307` to `/`

**Why it matters:** Duplicate URLs with (currently) homepage canonicals. After T1 they will still need correct canonical/redirect handling.

**Fix:** 301 trailing-slash and case variants to the canonical lowercase path. Enforce one URL format in the sitemap and internal links.

### T9 — Social metadata is not per-route
**Impact:** Medium · **Priority:** P2

**Evidence:** `src/lib/seo.ts:143` updates `og:title`, `og:description`, `og:url` only. `twitter:title`/`twitter:description` are never updated; `og:image` is global. Raw HTML for all routes carries the homepage card.

**Fix:** Covered by T1. Also update Twitter tags and `og:locale` (`en_ZA`) in the same pass.

### T10 — Sitemap content is stale and includes thin pages
**Impact:** Low · **Priority:** P2

**Evidence:** All 9 URLs use `lastmod 2026-09-02`; `/resources` and `/company` are near-empty (see C1/C2).
**Fix:** Generate the sitemap at build from the same route metadata, set `lastmod` from the build/deploy date, and drop thin pages until they have real content.

### T11 — robots.txt is partially Cloudflare-managed
**Impact:** Low · **Priority:** P3

**Evidence:** The served file prepends a Cloudflare “Content Signals” block plus AI-crawler disallows, then the project’s own block, producing two `User-agent: *` groups.
**Note:** This is a business decision, not a bug. It currently blocks `GPTBot`, `ClaudeBot`, `Google-Extended`, `CCBot`, and others, which also removes the site from AI answers that rely on those crawlers. Revisit if AI visibility is a goal.
**Fix:** Keep as-is if intentional; document it. Remove the duplicate wildcard group when editing.

### T12 — Deployment drift
**Impact:** Low · **Priority:** P3

**Evidence:** Live build serves `index-CJkBB928.js` and an em dash in the title; local `dist` has `index-DWH2Qypw.js` and a hyphen. Live is not built from the current tree.
**Fix:** Confirm CI/deploy builds the current default branch; add the commit SHA to a build artifact or response header for verification.

---

## On-page findings

### O1 — Homepage H1 does not match the title or target keyword
**Impact:** High · **Priority:** P0

**Evidence**
- Title: “My Business OS — Bookings, POS, Orders & Inventory in One Platform”
- H1 (`src/pages/MarketingPage.tsx:41`): “Smart solutions for modern teams”

**Why it matters:** “Smart solutions for modern teams” targets nothing. The page’s strongest heading should carry the primary commercial phrase (e.g. “Business management software for bookings, POS, orders and inventory”).

**Fix:** Rewrite H1 to include the primary keyword and the product category; keep the supporting line as the subhead.

### O2 — Organization schema lacks entity data
**Impact:** Medium · **Priority:** P1

**Evidence:** `index.html` JSON-LD contains only `name`, `url`, `logo`. No `address`, `contactPoint`, `sameAs`, `foundingDate`, or `areaServed`. The Contact page shows a Cape Town address and a phone; the email is `security@mygrafixmedia.co.za` (`.co.za`) while the site is `.com`.

**Why it matters:** Weak entity/knowledge-panel signals and E-E-A-T. Inconsistent domain suffix undermines trust.

**Fix:** Add the real NAP to `Organization` (matching the Contact page and Google Business Profile exactly), add `sameAs` (LinkedIn, etc.), and standardize the email domain.

### O3 — Placeholder contact details
**Impact:** Medium · **Priority:** P1

**Evidence:** `src/pages/ContactPage.tsx:278` lists `+27 82 555 0192` (a 555 placeholder). Address is “124 Long Street, Cape Town”.
**Fix:** Replace with a real, monitored phone number or remove it. Add `ContactPoint` schema once confirmed.

### O4 — Dead links on /resources
**Impact:** Medium · **Priority:** P1

**Evidence:** `src/pages/ResourcesPage.tsx:57` — all three “Read article” links are `href="#"`.
**Fix:** Publish the articles or remove the links and the cards. Dead links on an indexable page are a quality and UX signal.

### O5 — Title length
**Impact:** Low · **Priority:** P3

**Evidence:** Homepage title is ~66 characters; will truncate on some SERP widths. Others are within range (51–61).
**Fix:** Move the brand to the end and trim: “Bookings, POS, Orders & Inventory Software | My Business OS” is still long; consider “Business Software: Bookings, POS & Inventory | My Business OS”.

### O6 — No breadcrumbs or page-level schema
**Impact:** Low · **Priority:** P2

**Evidence:** Only global `Organization`/`WebSite`/`WebApplication` JSON-LD. No `BreadcrumbList`; no `SoftwareApplication`/`Product` markup on `/pricing` beyond the global application offers. Pricing prices are hardcoded in `index.html` and can drift from `src/data/pricingData.ts`.
**Fix:** Add `BreadcrumbList` to inner pages and generate the `WebApplication.offers` from `pricingData.ts` at build. Skip `FAQPage` markup — Google restricted FAQ rich results to authoritative government/health sites in 2023.

### O7 — No internal link from the parent domain
**Impact:** Medium · **Priority:** P1

**Evidence:** The marketing site `https://mygrafixmedia.com` (Next.js) does not reference `dashboard.mygrafixmedia.com` or “Business OS” anywhere in its HTML. Its sitemap covers only agency pages.
**Why it matters:** The product gets no authority or discovery from the established parent domain.
**Fix:** Add a product link in the parent site’s nav/footer and a `/business-os` landing page linking to the dashboard’s marketing pages.

### O8 — Images are not lazy-loaded
**Impact:** Low · **Priority:** P3

**Evidence:** No `loading="lazy"` anywhere in `src`. Public pages are mostly inline SVG/Lucide (low impact); dashboard gallery images are the real cost.
**Fix:** Add `loading="lazy"` + `decoding="async"` to below-the-fold gallery images; keep the hero eager.

---

## Content findings

### C1 — `/resources` is a placeholder page
**Impact:** High · **Priority:** P0
~118 words of source, three cards, no article pages, all links dead. It is indexable and in the sitemap at 0.6.
**Fix:** Either publish 3–5 real guides (each a routable page with content and internal links) or `noindex` and remove from the sitemap until ready.

### C2 — `/company` is thin
**Impact:** Medium · **Priority:** P1
~95 words of generic copy, no team, history, or proof. In the sitemap at 0.5.
**Fix:** Add real company detail (who, where, since when, team, mission, proof). Or consolidate into an About section on the homepage and remove the page.

### C3 — Homepage is mostly a product mockup
**Impact:** Medium · **Priority:** P1
The hero is a fake dashboard rendered in HTML, with a greeting and date computed at runtime. Crawlable substance is limited, and the above-the-fold text is duplicated on every visit while the date changes. The H1 also varies nothing but the mockup does.
**Fix:** Keep the mockup as a visual, but add 150–300 words of real, crawlable copy beneath the hero: what the product does, who it is for, and the outcome. Make the static shell contain this copy (T1).

### C4 — No real proof or E-E-A-T assets
**Impact:** Medium · **Priority:** P2
No author pages, no real case studies, no testimonials, no reviews markup. The one case study (“Apex Salon grew revenue by 42%”) reads as fictional.
**Fix:** Publish 1–2 real customer stories with named businesses and numbers, add a founder/team section, and keep claims verifiable.

### C5 — No topical content engine
**Impact:** Strategic · **Priority:** P2
There is no blog, glossary, comparison content, or “alternatives” pages. For a product competing on “booking software”, “salon POS”, “inventory software”, etc., there is no path to non-brand organic traffic.
**Fix:** Build a small content cluster around the top 3 use cases (bookings, POS, inventory) and link each article to `/features` and `/pricing`. Use the `programmatic-seo` / `content-strategy` playbooks if scaling later.

### C6 — Product/brand naming is inconsistent
**Impact:** Low · **Priority:** P3
“My Business OS”, “Business OS”, “My Grafix OS” (in `metadata.json`), and “My Grafix Media” are used interchangeably. `metadata.json` still says “Remix: My Grafix OS”.
**Fix:** Pick one product name and one organization name; use them consistently in titles, schema, footer, and social profiles.

---

## International / local SEO

- Single language (`<html lang="en">`), so hreflang is correctly absent.
- Currency is ZAR and the business is in Cape Town, but nothing tells search engines this: `Organization` has no `address`/`areaServed`, and `lang` is `en` rather than `en-ZA`.
- **Fix:** Add `address` (`PostalAddress`, Cape Town, ZA), `areaServed: South Africa`, and `og:locale: en_ZA`. Keep `lang="en"` if the copy is neutral English; use `en-ZA` if it is localized.

---

## Prioritized action plan

### P0 — this week (blocks indexing quality and speed)
1. Redirect HTTP → HTTPS (Cloudflare Always Use HTTPS) + HSTS.
2. Add `Disallow: /app`, `/login`, `/onboarding` to `public/robots.txt` and send `X-Robots-Tag: noindex` for them.
3. Return real `404`s for unknown routes and `/assets/*` misses; add a `NotFound` route.
4. Prerender public routes so each returns its own title/description/canonical/OG + H1 in HTML.
5. Fix the homepage H1 to match the target keyword.
6. Replace or remove the placeholder `/resources` page and its dead links.

### P1 — next 2–4 weeks
7. Code-split routes; target < 200 KB compressed for the marketing entry.
8. `Cache-Control: immutable` for `/assets/*`.
9. Add security headers (nosniff, Referrer-Policy, Permissions-Policy, CSP report-only).
10. Complete `Organization` schema with real NAP + `sameAs`; fix the `.co.za` vs `.com` email.
11. Expand `/company` or remove it; add real proof/case study.
12. Link to the product from `mygrafixmedia.com`.
13. 301 trailing-slash and case variants.

### P2 — quarter
14. Build the content cluster (bookings, POS, inventory) with internal links to `/features` and `/pricing`.
15. Generate the sitemap from route metadata; add `BreadcrumbList` and build-time pricing offers.
16. Revisit AI-crawler policy if AI search visibility matters.
17. Add real reviews/testimonials with appropriate (honest) markup.

### Quick wins
- H1 rewrite (minutes).
- robots.txt disallow (minutes).
- Always Use HTTPS toggle (minutes).
- Remove `href="#"` links (minutes).
- Add `og:locale` and Twitter meta updates in `src/lib/seo.ts` (minutes).
- 301 uppercase/trailing-slash variants (Cloudflare rule).

---

## Measurement plan

1. Verify the property in Google Search Console and Bing Webmaster Tools; submit `sitemap.xml`.
2. Baseline: indexed vs expected pages, “Crawled – currently not indexed”, “Soft 404”, “Duplicate, Google chose different canonical”.
3. Run PageSpeed Insights (mobile) on `/`, `/features`, `/pricing` before and after code splitting.
4. Validate JSON-LD with the Rich Results Test (it renders JS, unlike static fetchers).
5. After prerender, re-check raw HTML with `curl` (no JS) to confirm per-route tags; check social cards with the LinkedIn Post Inspector and X Card Validator.
6. Track organic clicks/impressions per page in GSC monthly; add conversion tracking for signups from organic.

---

## Checks performed / not performed

**Performed:** live status codes and redirects; response headers; robots.txt and sitemap; raw HTML extraction; metadata and schema source review; H1/alt/dead-link scan; payload sizes; OG image dimensions.

**Not performed:** Search Console/analytics data (no access); Lighthouse lab run; real-device Core Web Vitals; mobile tap-target and contrast checks; log-file crawl analysis; backlink profile.

**Note on rendering:** findings about raw HTML are deliberate. Google renders JS, but the audit treats the no-JS response as the baseline because social, AI, and secondary crawlers do not.
