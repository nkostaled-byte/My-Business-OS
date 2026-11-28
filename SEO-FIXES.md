# SEO Fixes — My Business OS

**Site:** https://dashboard.mygrafixmedia.com
**Completed:** 26 November 2026
**Scope:** All actionable items from `SEO-AUDIT.md`

---

## Status summary

| Area | Status |
|---|---|
| Per-route HTML, titles, descriptions, canonicals | Fixed |
| Social cards (OG/Twitter) per route | Fixed |
| Soft 404s and missing-asset HTML responses | Fixed |
| Private routes indexed | Fixed |
| URL variants (trailing slash, uppercase) | Fixed |
| Sitemap freshness | Fixed |
| H1 / title keyword alignment | Fixed |
| Organization / NAP schema | Fixed |
| Page schema | Fixed (`WebPage` per indexable route) |
| Security headers | Fixed (except CSP) |
| Asset caching | Fixed |
| JS bundle size / route splitting | Fixed |
| Thin `/resources` page | De-indexed + dead links fixed |
| Thin `/company` page | Expanded |
| Placeholder phone number | Removed |
| Parent-domain link | Added in `mygrafixsite` footer |
| HTTP → HTTPS redirect | **Manual Cloudflare setting** |
| CSP | **Not added** (risk of breaking PostHog/Supabase/fonts) |
| Real case studies / ongoing content | **Remaining (content work)** |

---

## 1. Indexation and routing

- Added `src/lib/seoMeta.ts` as the single source of truth for route metadata. It is pure TypeScript (no React) so the build can import it.
- Added a Vite `closeBundle` plugin in `vite.config.ts` that generates:
  - **31 static route shells** (11 public + 20 dashboard/auth routes), each with the correct `<title>`, description, canonical, robots, OG, Twitter, and `WebPage` JSON-LD.
  - `dist/404.html` — a branded, noindex 404 page.
  - `dist/sitemap.xml` — 8 indexable URLs with the build date as `lastmod`.
- Changed `wrangler.jsonc` to:
  - `not_found_handling: "404-page"`
  - `html_handling: "auto-trailing-slash"`
- Added `<noscript>` summaries with an H1, description, and navigation links to every generated page.
- Added a build-time assertion that fails the build if a route's title/canonical was not replaced or a noindex route still has a canonical.

**Result:** `/pricing` no longer serves the homepage canonical. Unknown paths and missing JS files return real 404s. `/pricing/` redirects to `/pricing`; `/PRICING` returns 404.

## 2. Private routes

- `public/robots.txt` now disallows `/app`, `/login`, and `/onboarding`.
- `public/_headers` sends `X-Robots-Tag: noindex, nofollow` for `/app`, `/app/*`, `/login`, and `/onboarding`.
- Generated shells for those routes also contain `<meta name="robots" content="noindex, nofollow">`.

## 3. Security and caching

`public/_headers` now sets:

- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `X-Frame-Options: SAMEORIGIN`
- `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- `Cache-Control: public, max-age=31536000, immutable` for `/assets/*`

**Not added:** `Content-Security-Policy`. A working CSP needs allow-lists for PostHog, Supabase, Google Fonts, and Cloudinary; adding it blind would risk breaking auth and analytics. Use a report-only policy next.

## 4. Performance

- All 31 pages are now `React.lazy()` route chunks inside one `<Suspense>` boundary.
- Vendor chunks split React, Supabase, PostHog, Motion, and Recharts.
- Marketing page no longer downloads the dashboard charts bundle.

**Before:** one 1,873,911-byte JS file (~500 KB compressed).
**After:** 118 KB main app (~31.6 KB gzip) + vendor chunks; the 384 KB charts bundle loads only on dashboard analytics/overview pages. Initial marketing JS is still ~287 KB gzip because auth/PostHog/Motion are global.

## 5. Metadata, schema, and content

- Home title: `Bookings, POS, Orders & Inventory Software | My Business OS` (59 rendered chars).
- Home H1: `Run bookings, POS, orders and inventory in one business OS`.
- `Organization` schema now includes the Cape Town address, `areaServed: South Africa`, and a support `contactPoint`.
- `WebSite` includes `inLanguage: en-ZA`.
- `<html lang="en-ZA">` and `og:locale: en_ZA`.
- Every indexable route gets a `WebPage` JSON-LD block tied to the existing `WebSite` node.
- `/company` expanded with company, location, data-protection, support, and update information.
- `/resources` set to `noindex` and removed from the sitemap; the three dead `href="#"` links now point to the contact page, with an honest “full guides are in preparation” note.
- Removed the placeholder phone number `+27 82 555 0192` from the Contact page.
- `metadata.json` renamed from “Remix: My Grafix OS” to “My Business OS”.
- Added a “My Business OS” footer link on the parent site `mygrafixsite` (`components/layout/Footer.tsx`).

## 6. Type health

Fixed 7 pre-existing TypeScript errors so `npm run lint` passes:

- Added optional `serviceId`, `staffId`, `durationMinutes`, and `startTime` to `Booking`.
- Added `notes` to `Customer`.
- Fixed null/undefined guards in `LeadBusinessFinder`, `LeadAuditCenter`, and `LeadDetailView`.

---

## Verification

| Check | Result |
|---|---|
| `npm run lint` | Pass |
| `npm run build` | Pass — 31 route shells, 404, sitemap |
| `GET /pricing` | 200, correct title/canonical/OG/Twitter |
| `GET /app/orders` | 200, `noindex`, `X-Robots-Tag` |
| `GET /login`, `/onboarding`, `/app` | 200, `X-Robots-Tag` |
| `GET /this-does-not-exist` | 404, branded 404 page |
| `GET /assets/missing.js` | 404 (previously 200 HTML) |
| `GET /pricing/` | 307 → `/pricing` |
| `GET /PRICING` | 404 |
| `GET /assets/index-*.js` | 200, `max-age=31536000, immutable` |
| Security headers on `/` | HSTS, nosniff, Referrer-Policy, Permissions-Policy, XFO |
| `sitemap.xml` | 8 URLs, current `lastmod` |
| JSON-LD parse | Valid on all sampled pages |
| Parent footer file | `eslint` passes |

Verified with `wrangler dev` against the real Workers asset handler, not just `vite preview`.

---

## Manual follow-ups

1. **Enable Cloudflare “Always Use HTTPS”** for the zone. The repo cannot toggle this. Until it is on, `http://` still returns 200. HSTS is already set for HTTPS responses.
2. **Deploy and purge cache**, then re-check `/pricing`, `/app/orders`, `/unknown`, and `/assets/missing.js` on the live domain.
3. **Search Console / Bing Webmaster Tools:** submit `https://dashboard.mygrafixmedia.com/sitemap.xml`; watch “Soft 404”, “Duplicate, Google chose different canonical”, and “Crawled – currently not indexed”.
4. **CSP report-only** after allow-listing PostHog, Supabase, Google Fonts, and Cloudinary.
5. **Real proof and content:** add named case studies/testimonials and 3–5 real guides before making `/resources` indexable again.
6. **Parent-site lint:** `mygrafixsite` has 45 pre-existing ESLint errors (mostly unescaped apostrophes and `any` in unrelated files). The footer file touched for this fix lints clean; the full parent lint is not green.
7. **Confirm the security email domain:** the Security page uses `security@mygrafixmedia.co.za` while the site is `.com`. Change only if the `.co.za` inbox is not the real one.
