# SEO Scorecard — My Business OS

**Re-audited:** 26 November 2026
**Live:** https://dashboard.mygrafixmedia.com
**Build:** local `dist` after the SEO fix pass

---

## Headline score

| Target | Score |
|---|---:|
| **Live deployment today** | **50 / 100** |
| **New build, ready to deploy** | **84 / 100** |
| Technical SEO subscore (build) | 95 / 100 |
| Content / E-E-A-T subscore (build) | 70 / 100 |
| Authority / off-site subscore (build) | 40 / 100 |

The live site has **not** been redeployed since the fixes. It still serves the old SPA shell, so its score is materially lower than the build's.

---

## Category breakdown

| Category | Weight | Live | Build | Why |
|---|---:|---:|---:|---|
| Crawlability & indexation | 25 | 12 | 24 | Live: every URL serves the homepage canonical, soft 404s, private routes indexable. Build: per-route shells, real 404s, noindex private routes, clean sitemap |
| Technical foundations | 20 | 6 | 18 | Live: no HTTPS redirect, no security headers, `max-age=0` assets, 500 KB gzip single bundle. Build: headers, immutable assets, 404s, route splitting, PostHog deferred off the critical path; HTTP redirect still manual |
| On-page & metadata | 15 | 10 | 14 | Live: titles exist only after JS, generic H1, duplicate raw meta. Build: unique titles/descriptions/canonicals/OG/Twitter, improved H1s |
| Structured data & entity | 10 | 7 | 10 | Build adds NAP, `areaServed`, `en-ZA`, `WebPage` and `BreadcrumbList` per route, Organization description/email, WebApplication feature list/screenshot; still no `sameAs` or review schema |
| Content quality & E-E-A-T | 20 | 12 | 14 | Company expanded, static no-JS summaries added, old brand strings removed; still no real case studies, testimonials, author bios, or guides |
| Authority / off-site | 10 | 3 | 4 | Parent-domain footer link added in the local parent repo but not deployed; no measurable backlink profile or content engine |
| **Total** | **100** | **50** | **84** | |

---

## What changed in this re-audit

- Confirmed the live site is still the old deployment: `/pricing`, `/features`, `/resources`, `/company`, `/contact`, and `/app/orders` all return the same homepage title and canonical.
- Confirmed live `/this-page-does-not-exist` returns **200**, live `/pricing/` and `/PRICING` return **200**, and live `/app/orders` is `index, follow`.
- Confirmed live HTTP returns **200** with no redirect, and no HSTS, nosniff, Referrer-Policy, Permissions-Policy, or X-Frame-Options.
- Confirmed live sitemap is the old 9-URL file with `lastmod 2026-09-02`.
- Found and fixed remaining **“My Grafix OS”** brand strings in Terms, Privacy, Onboarding, Settings, Website Manager, Upgrade Modal, and Contact.
- Fixed the Contact H1 from “Contact My Grafix Media” to “Contact My Business OS”.
- Improved the Features H1 from “Everything you need to power your business” to “Everything you need to run bookings, POS, orders and inventory”.
- Re-ran `npm run lint` and `npm run build`: both pass. Build emits 31 route shells, `404.html`, and an 8-URL sitemap.
- Added 80–150 words of accurate static summary content and a real H1 to every indexable public page for non-JS crawlers.
- Added `BreadcrumbList` JSON-LD to every inner indexable page.
- Added `Organization.description`, support email, and `WebApplication.featureList`/`screenshot`.
- Deferred `posthog-js` off the entry chunk: initial marketing JS is now ~205 KB gzip, down from ~287 KB.

## What the build now verifies

- Per-route title, description, canonical, robots, OG, Twitter, `WebPage`, and `BreadcrumbList` JSON-LD.
- Static H1, summary, and feature list in the `<noscript>` body of every public page.
- PostHog is not module-preloaded in the entry HTML; it loads after first render.
- `/pricing/` → 307 to `/pricing`; `/PRICING` → 404.
- Unknown paths and missing assets → 404 with the branded page.
- `/app`, `/app/*`, `/login`, `/onboarding` → noindex meta + `X-Robots-Tag`.
- `/assets/*` → `max-age=31536000, immutable`.
- HSTS, nosniff, Referrer-Policy, Permissions-Policy, X-Frame-Options on HTML responses.
- Sitemap: 8 indexable URLs with the build date.

---

## Why the build is 84, not 90+

1. **No full HTML body rendering.** The build ships static shells + a real `<noscript>` summary. Google renders JavaScript, but many AI crawlers and no-JS clients will only see the summary, not the full app. This is the largest remaining technical limitation.
2. **Initial marketing JS is still ~205 KB gzip.** PostHog is deferred, but React, Supabase, and Motion still load globally.
3. **HTTP → HTTPS is still manual.** The build is ready, but the live zone still returns 200 over HTTP until “Always Use HTTPS” is enabled in Cloudflare.
4. **No proof or E-E-A-T assets.** There are no named case studies, testimonials, author pages, or review markup. The one “Apex Salon” case study is placeholder content.
5. **No content engine.** `/resources` is now noindexed because it is thin, so there is almost no non-brand organic surface.
6. **Authority is thin.** One parent-domain footer link is added locally but not deployed; no backlink profile was measurable in this audit.
7. **Schema gaps.** No `sameAs`, breadcrumbs, or honest review/rating markup.
8. **CSP is not set.** Security headers are in place, but a CSP still needs an allow-list for PostHog, Supabase, Google Fonts, and Cloudinary.

## What would move the score

| Action | Expected gain |
|---|---:|
| Deploy the build + purge cache | +28 to +32 (live goes from ~50 to ~78–82) |
| Enable Cloudflare Always Use HTTPS | +2 |
| Deploy the parent-site footer link | +1 |
| Add 2–3 real named case studies/testimonials | +3 to +5 |
| Publish 3–5 real guides and re-index `/resources` | +3 to +5 |
| Server-render or prerender public page bodies | +3 to +5 |
| Defer Supabase auth on marketing routes | +1 to +2 |
| Add `sameAs`, review schema, and a CSP report-only policy | +1 to +2 |

A realistic ceiling after deployment, HTTPS, and real proof content is **90–93/100**. The current build is technically strong; the remaining gap is content, proof, and off-site authority rather than crawl/index mechanics.
