# My Business OS — UI/UX Audit

**Date:** 28 November 2026  
**Scope:** Dashboard shell, navigation, data tables, charts, forms, feedback, settings, POS, public/login entry points, and mobile behavior.  
**Method:** Source review of `My-Business-OS`, computed contrast checks, a design-system search, and headless Chrome captures at **390×844** and **1440×900**. The public/login pages were captured live from the production build; authenticated dashboard pages were reviewed from source because no dashboard session was available.

**Frameworks applied:** `ui-ux-pro-max` (data-dense dashboard pattern and UX guidelines), `ui-styling` (responsive/accessibility), `apple-design` (mobile interaction/translucency), `emil-design-eng` (motion/polish), `design-system` (token architecture).

---

## Executive summary

The dashboard has a strong visual foundation: consistent Lucide icons, a clear indigo/slate palette, dark-mode coverage, safe-area handling, visible focus styles, reduced-motion support for Motion/CSS, and a coherent glass-panel vocabulary. The public and login pages hold up at 390px without horizontal overflow.

The biggest gaps are not visual polish. They are **mobile access, accessibility semantics, contrast, and scale**. The mobile marketing header has no navigation menu, many controls are below 44px, secondary text is frequently 10–11px at ~2.4:1 contrast, data tables animate every row with an unbounded delay, and toasts/errors are not announced to screen readers.

### Top five priorities

1. **No mobile navigation on the public site.** Features, Pricing, Resources and Company are hidden below `md`, with no hamburger or sheet; “Get Started” is also hidden on mobile.
2. **Secondary text fails contrast.** `text-slate-400` on the light app background measures **2.41:1**; chart ticks measure **2.45:1**. There are **504** `text-slate-400` occurrences, many at 10–11px.
3. **Touch targets are below 44px.** A global mobile rule sets `min-height: 36px`; header icons, sidebar close, cookie buttons, table row actions and toast close are smaller.
4. **Tables do not scale.** `DataTable` renders every row, animates each with `index * 0.03s`, and forces a `min-w-[500px]` horizontal scroll on mobile.
5. **Feedback is visual-only.** Toasts have no `aria-live`/`role="status"`; login errors and successes have no `role="alert"`; chart data has no accessible summary.

---

## What is working

- Consistent icon family (Lucide) and no emoji-as-icon usage.
- Global `:focus-visible` outline (`2px` indigo, offset `2px`).
- Reduced-motion CSS and `<MotionConfig reducedMotion="user">`.
- Safe-area handling in the shell, sidebar, modal and FAB.
- Mobile inputs forced to `16px` to prevent iOS zoom; iOS date-input width fix.
- `min-h-dvh` and `overflow-x-hidden` on the shell.
- Sidebar scroll lock + Escape close; modal scroll lock + Escape close.
- Empty states, skeletons and export feedback exist.
- Public/login pages fit 390px: `scrollWidth === innerWidth === 390`.

---

## Priority findings

| # | Severity | Finding | Evidence |
|---|---|---|---|
| 1 | **High** | Public mobile header has no navigation menu | `PublicHeader.tsx` L38 hidden `md:flex`; no mobile menu; “Get Started” hidden below `sm` at L90 |
| 2 | **High** | Secondary text/contrast fails WCAG AA | `slate-400` on `#f7f8fa` = **2.41:1**; chart ticks = **2.45:1**; 504 `text-slate-400` uses |
| 3 | **High** | Touch targets below 44px | `index.css` L204–208 `min-height: 36px`; header icons `p-2` + 16px; sidebar close `p-1.5` + 20px |
| 4 | **High** | DataTable row delay grows with row count | `DataTable.tsx` L117–121 `delay: index * 0.03`; 100 rows = 3s before the last row appears |
| 5 | **High** | Toasts/errors are not announced | `ToastContext.tsx` L99–116 has no `aria-live`/`role`; `LoginPage.tsx` L159–178 has no `role="alert"` |
| 6 | **High** | Revenue period selector is non-functional | `RevenueChart.tsx` L25/L42 sets `period` but never filters `data` |
| 7 | **High** | Mobile drawer is not focus-safe | `Sidebar.tsx` L109–116 remains tabbable when closed; no `inert`; no focus trap when open |
| 8 | **Medium** | No skip link and no `<nav>` landmark | `DashboardLayout.tsx` has no skip link; `Sidebar.tsx` L143 is a `div`, not `<nav>` |
| 9 | **Medium** | Modal has no focus trap/initial focus | `Modal.tsx` L52–60 has dialog semantics but no focus management |
| 10 | **Medium** | Header popovers lack expanded state | Only **1** `aria-expanded` in `src`; notifications/profile buttons do not expose state |
| 11 | **Medium** | Data tables are not mobile-friendly | `DataTable.tsx` L104–105 horizontal scroll + `min-w-[500px]`; no card view or pagination |
| 12 | **Medium** | 91 `transition-all` uses | Broad transitions animate layout properties and feel imprecise |
| 13 | **Medium** | Chart animations ignore reduced motion | `isAnimationActive={true}` + 1000–1200ms in `RevenueChart`/`BookingsDonutChart` |
| 14 | **Medium** | Pricing grid is cramped at 1440px | 5 cards at `xl:grid-cols-5`; feature text wraps heavily and the cookie banner covers cards |
| 15 | **Medium** | Cookie banner covers the mobile fold | `CookiesBanner.tsx` L22–51; covers hero preview and first pricing card on load |
| 16 | **Medium** | Page transitions add delay on every route | `DashboardLayout.tsx` L58–68 `AnimatePresence mode="wait"` = exit + enter before content settles |
| 17 | **Medium** | POS mobile flow is long | `POSPage.tsx` L306 stacks product grid and cart; no sticky cart/summary |
| 18 | **Low** | Sidebar has 19 flat items | `Sidebar.tsx` L40–60; no grouping beyond “Locked features” |
| 19 | **Low** | Tiny type throughout | 142 `text-[10px]`, 123 `text-[11px]`, 789 `text-xs`; timestamps at `text-[9px]` in `AIChat` |
| 20 | **Low** | No semantic color tokens | 688 hardcoded `bg-*` utilities; dark mode maintained by hand |

---

## 1. Mobile and responsive

### Verified good
- Public home, pricing, contact and login render at 390px with **no horizontal overflow** (`scrollWidth = 390`).
- Login card measures 358px wide inside the viewport; the heading wraps cleanly.
- Inputs are 16px on mobile, preventing iOS focus zoom.
- Safe-area insets are applied to the shell, sidebar, modal and FAB.

### Problems
- **Public header lacks mobile navigation.** `PublicHeader.tsx` hides the centre nav at `<md` and offers no alternative. Mobile users can only reach “Sign in”; “Get Started” is also hidden below `sm`.
- **Cookie banner dominates the first mobile fold.** It is a ~190px fixed panel over the hero preview and first pricing card. Its close button is ~24px and its two buttons are ~32px tall.
- **Tables rely on horizontal scrolling.** `DataTable` uses `overflow-x-auto` and `min-w-[500px]`; the POS history table uses `min-w-[600px]`. This is an acceptable fallback, but a card/list view at `<md` would be faster to scan.
- **POS on mobile is a long vertical flow.** Products, cart and totals stack; there is no sticky “View cart / Pay” bar. A cashier on a phone has to scroll between items and checkout.
- **Header search disappears on mobile.** `Header.tsx` L244 hides the global search at `<sm` with no search trigger. Global search is a primary dashboard tool.
- **Some controls are hidden without replacement.** “Get Started” in the public header is `hidden sm:inline-block`.

### Recommended
1. Add a mobile menu button + sheet in `PublicHeader` with Features, Pricing, Resources, Company and a primary CTA.
2. Replace the cookie panel with a compact bottom bar on mobile, or delay it until after the hero/first interaction.
3. Add a mobile card view for `DataTable` and POS history, or at least a sticky first column.
4. Add a sticky cart/pay bar to POS on `<lg`.
5. Add a search icon to the mobile header that opens a full-screen search sheet.

---

## 2. Accessibility

### Contrast

Computed against the app background (`#f7f8fa`) and white:

| Pair | Ratio | Verdict |
|---|---:|---|
| `slate-400` `#94a3b8` on app bg | **2.41:1** | Fails 4.5:1 |
| `slate-400` on white | **2.56:1** | Fails 4.5:1 |
| Chart tick `#94A3B8` on white | **2.45:1** | Fails 4.5:1 |
| `slate-500` `#64748b` on app bg | **4.48:1** | Borderline fail |
| `slate-500` on dark bg | **4.11:1** | Fails 4.5:1 |
| `slate-600` `#475569` on app bg | **7.13:1** | Pass |
| White on indigo-600 | **6.29:1** | Pass |
| Dark body text `#e8eaed` on `#0a0c0f` | **16.25:1** | Pass |

There are **504** `text-slate-400` uses, many for 10–11px labels. This is the single most widespread accessibility issue.

### Touch targets
- Global mobile rule: `button, a, [role="button"] { min-height: 36px; }` — still below 44px.
- Header: menu `p-2` + 20px icon (~36px), bell `p-2` + 16px (~32px), theme toggle 64×32.
- Sidebar close: `p-1.5` + 20px (~32px) and no `aria-label`.
- Toast close: `p-1` + 14px (~22px) and no `aria-label`.
- Cookie banner: close ~24px; action buttons ~32px.
- DataTable icon actions: `p-1.5` + 16px (~28px).

### Semantics and announcements
- **Toasts:** no `aria-live`, `role="status"` or `aria-atomic`. Screen-reader users miss success/error feedback.
- **Login:** error and success panels are plain divs; add `role="alert"` / `aria-live`.
- **Sidebar:** no `<nav>` landmark; closed drawer remains in the tab order; upgrade modal lacks `role="dialog"`/`aria-modal`/focus trap.
- **Header:** notifications/profile buttons lack `aria-expanded`/`aria-haspopup`; profile button has no accessible name on mobile (text is hidden).
- **Theme toggle:** looks like a switch but has no `role="switch"`/`aria-checked`.
- **Modal:** has dialog semantics but no focus trap or initial focus.
- **Search:** dashboard table search has placeholder only, no label.
- **Tables:** no `scope="col"` on headers.
- **Charts:** no accessible name or text summary; the revenue chart is visual-only. The bookings donut has a textual legend, which is better.

### Recommended
1. Add `aria-live="polite"` to the toast region and `role="alert"` to error toasts; label close buttons.
2. Replace `text-slate-400` with `text-slate-600` for small text on light surfaces; audit dark-mode `slate-500`.
3. Raise all interactive targets to 44px on mobile (`min-h-11`), including icon buttons.
4. Add `inert={!mobileOpen}` (mobile) to the sidebar and a focus trap while open.
5. Add a skip link and wrap sidebar items in `<nav aria-label="Main">`.
6. Add focus trap/initial focus to `Modal` and the sidebar upgrade modal.
7. Add `aria-expanded`/`aria-haspopup` to header dropdowns and `aria-checked` to the theme toggle.
8. Add accessible summaries/tables for charts and `scope="col"` to table headers.
9. Add `autoComplete="email"` / `"current-password"` to login.

---

## 3. Navigation and information architecture

- **19 flat sidebar items** (`Sidebar.tsx` L40–60) plus a “Locked features” section. Grouping would reduce scanning: Sales, Catalogue, Team, Growth, Account.
- **No mobile public nav** is the largest navigation gap.
- **No skip link** and no `<nav>` landmark in the app shell.
- **Page transitions on every route** (`DashboardLayout` L58–68) use `mode="wait"`, so content waits for the old page to exit before the new page enters. For a frequently used dashboard, remove the transition or use a single 120ms opacity fade.
- **Header search is desktop-only**; mobile users lose cross-resource search.
- **Locked features are visible but hidden behind a modal**; the modal copy is vague for non-Business plans (“advanced features”). Name the actual feature.

---

## 4. Data tables and density

- `DataTable` renders all rows with no pagination, virtualization or “load more”.
- Row entrance delay is `index * 0.03s`; with 100+ rows the last rows stay invisible for seconds. Cap the delay (`Math.min(index, 8)`) or remove row-level motion.
- Mobile uses `overflow-x-auto` with `min-w-[500px]`; scanning requires horizontal panning.
- No sticky header, no column priority, no card fallback.
- Search input has no label; headers have no `scope`.
- Table density is reasonable (`py-3.5`, `text-xs sm:text-sm`), but 12px body text is small for mobile.

**Recommendation:** add pagination (25/50/100), cap row animation, sticky header, `scope="col"`, and a `<md` card/list view with the 3–4 most important fields.

---

## 5. Charts and analytics

- **RevenueChart’s period select does nothing.** `period` is stored but `data` is never filtered. Either implement filtering or remove the control.
- **Chart axis text** uses `#94A3B8` on white (~2.45:1); use `#64748B` or darker.
- **No accessible chart name/summary.** Add `role="img"` + `aria-label`, plus a visually hidden data table or summary.
- **Animations ignore reduced motion.** Recharts `isAnimationActive={true}` and 1000–1200ms durations persist under `prefers-reduced-motion`.
- **KPI cards** are clear; the dashboard preview is explicitly labelled **Preview**, which is good.

---

## 6. Forms and feedback

- Labels are generally present and associated on settings/orders/login.
- **Errors are toast-only** on most forms; there are no inline field errors or error summaries. A failed save should keep the form open, mark invalid fields, and focus the first error.
- **Login error/success** need `role="alert"`; currently they are visual only.
- **Numeric/phone inputs** are inconsistent: some use `type="number"`, few use `inputMode`; add `inputMode="decimal"`/`"tel"` where appropriate.
- **AutoComplete** is missing on login email/password.
- **Disabled/loading states** exist on order/invite/contact actions; keep the button label (“Sending…”, “Inviting…”) and prevent double submit.
- **Toasts** disappear after 4s with no pause on hover/focus.

---

## 7. Visual system and tokens

- **No semantic color layer.** 688 hardcoded `bg-*` utilities; dark mode is maintained by manual `dark:` pairs. A three-layer token system (primitive → semantic → component) would make contrast fixes and brand changes safer.
- **Glassmorphism is heavy.** `glass-panel` uses 18px blur, `glass-strong` 24px, `glass-nav` 20px, over an 18s animated backdrop with 60–90px blurs. On mid-range mobile this can cost frames; reduced motion stops the blobs but not the blur.
- **Typography scale** is compressed at the low end: 10px/11px labels, 12px table text, 9px AI timestamps. Use 12px as the floor for metadata, 14px for body, and 16px for mobile inputs.
- **Spacing** is consistent (3/4/6/8); no major rhythm issues.
- **Icons** are consistent and vector-based.
- **Focus** is consistent and visible.
- **Dark mode** is complete but contrast needs the same audit as light mode.

### Recommended token direction
`--color-bg`, `--color-surface`, `--color-text`, `--color-text-muted`, `--color-border`, `--color-primary`, `--color-danger`, `--color-success`, mapped per theme. Replace ad-hoc `text-slate-400` with `text-muted` and raise `--color-text-muted` to at least 4.5:1 on both themes.

---

## 8. Motion and interaction

| Before | After | Why |
|---|---|---|
| `AnimatePresence mode="wait"` on every route | Single 120ms opacity fade, or no page transition | `mode="wait"` adds exit + enter latency to every navigation |
| `delay: index * 0.03` on table rows | `Math.min(index, 8) * 0.03` or no row motion | Delay grows without bound on long lists |
| 91 `transition-all` | Specify `transform`, `opacity`, `background-color`, `color` | `all` animates layout properties and is imprecise |
| Hover scale without media query | Wrap in `@media (hover: hover) and (pointer: fine)` | Touch taps trigger false hover states |
| Recharts 1000–1200ms always-on | Disable when `prefers-reduced-motion` | Motion preference must apply to chart animations too |
| `scale(0.8)` FAB entries | `scale(0.95)` + opacity | Nothing should appear from nothing; 0.8 is acceptable but 0.95 is calmer |
| Toast progress 4s, no pause | Pause on hover/focus | Users need time to read errors |

**Keep:** the FAB speed-dial stagger (40ms), sidebar active `layoutId` spring, modal spring, and the toast enter/exit curve. They are coherent and not excessive.

---

## 9. Performance observations

- **DataTable:** unbounded row animation + full row render is the main risk for large orders/customers lists.
- **Header search:** filters all arrays synchronously after 300ms; with large data sets, move search to the worker endpoint or use a smaller index.
- **Glass/blur + animated background:** many backdrop-filter layers over moving blobs; consider removing the animated blobs on mobile or reducing blur further.
- **Code splitting** is in place (`App.tsx` lazy routes), which is a real strength.
- **Chart animations** run on every mount; disable when reduced motion or when the chart is off-screen.

---

## 10. Prioritized action plan

### P0 — next sprint
1. Add mobile public navigation (menu + sheet + CTA).
2. Fix contrast: raise small-text colors to `slate-600` on light and audit `slate-500` on dark; fix chart ticks.
3. Raise mobile touch targets to 44px across header, sidebar, cookie banner, tables and toasts.
4. Add `aria-live` to toasts and `role="alert"` to login errors.
5. Make `DataTable` scale: cap row delay, add pagination, add a mobile card view.

### P1 — following sprint
6. Sidebar/modal focus management: `inert`, focus trap, `aria-modal`, close labels.
7. Make the revenue period filter functional; add chart accessibility summaries.
8. Remove/reduce page transitions; clean up `transition-all` and hover media queries.
9. Add a mobile search trigger and a sticky POS cart/pay bar.
10. Replace the mobile cookie panel with a compact consent bar.

### P2 — polish and system
11. Introduce semantic color tokens and a small component state matrix.
12. Group the sidebar into 4–5 sections.
13. Add inline form errors + error summary; add `autoComplete`/`inputMode`.
14. Sticky table headers, column priority, and `scope="col"`.
15. Add skip link, `<nav>` landmark and heading-order audit.

---

## Quick wins (high impact, low effort)

- Add `aria-label="Close navigation"` to the sidebar close button.
- Add `aria-label="Dismiss notification"` to the toast close button.
- Add `aria-live="polite"` around the toast list.
- Add `role="alert"` to the login error box.
- Change `text-slate-400` to `text-slate-600` for 10–11px text on light surfaces.
- Change chart ticks from `#94A3B8` to `#64748B`.
- Cap `DataTable` row delay at 8 rows.
- Remove `mode="wait"` from the route transition.
- Add `inert` to the closed mobile sidebar.
- Add a “Skip to content” link.
- Add `aria-expanded` to header dropdowns.
- Raise the global mobile `min-height` from 36px to 44px.

---

## Fixes applied in this pass

- Added a mobile navigation menu to `PublicHeader` with Features, Pricing, Resources, Company and Get Started, plus a 44px menu trigger and `aria-expanded`.
- Added a mobile search trigger and second-row search input to the dashboard header.
- Added a skip link, `id="main-content"`, and a `<nav aria-label="Main navigation">` landmark.
- Added focus traps to `Modal`, the mobile sidebar drawer and the upgrade prompt; the closed drawer is now `inert`.
- Replaced `AnimatePresence mode="wait"` with a single 120ms opacity fade.
- Added `aria-live` to the toast region and `role="alert"`/`role="status"` to login messages.
- Added `aria-expanded`/`aria-haspopup` to notifications and profile menus; the theme toggles are now exposed as switches.
- Raised mobile buttons to a 44px minimum, including header icons, sidebar close, toast close, modal close and cookie controls.
- Added the unlayered contrast overrides for `text-slate-400`/`text-slate-500` and placeholders in light mode, and `text-slate-500` in dark mode.
- Raised 9/10/11px metadata text to 11/12px.
- Added `--color-chart-tick`, chart `aria-label` + visually hidden summaries, and disabled Recharts animation under reduced motion.
- Removed the non-functional revenue period selector; the chart now says “Recent period”.
- Added `DataTable` pagination (25 rows), a mobile card view, `scope="col"`, a search label, and capped row delays at 8 rows.
- Replaced 91 `transition-all` uses with explicit transition properties.
- Added reduced-transparency/high-contrast fallbacks for the glass surfaces.
- Replaced the dark revenue KPI with an indigo gradient in both themes. **Light mode is otherwise consistent; there are no theme-specific dark panels.**
- Added a sticky mobile cart bar to POS so the total and a “View cart” jump target stay reachable while scrolling the catalog; the checkout dialog now has `role="dialog"`, `aria-modal`, a labelled title, a focus trap and Escape-to-close.
- Compacted the mobile cookie banner: the description is desktop-only, leaving a 138px notice with 44px controls.
- Exposed the pricing monthly/yearly control as a switch, converted its side labels to buttons, and rebuilt all four switches (public header, dashboard header, pricing, upgrade modal) on a 64×32 track with a 24px knob, 4px inset and 32px travel; the header knob shows the active theme icon. Geometry was measured in-browser to be symmetric in both states.
- Removed the dead date-range selector from the dashboard overview — it changed its own value but never filtered any metric, matching the earlier removal of the chart period selector.

### Still open

- Hover transforms are still applied on touch devices in some places; a `@media (hover: hover)` pass is not complete.
- The semantic color-token layer is a CSS override, not a full primitive → semantic → component refactor.
- Glass translucency changes the composed contrast; measure final rendered pixels in-browser before sign-off.

---

## Verification and limitations

- **No authenticated dashboard session** was available, so dashboard pages were reviewed from source and component behavior, not live screenshots. Public home/pricing/contact/login were captured at 390×844 and 1440×900 from the production build.
- **Light-mode check:** confirmed by capturing home and pricing at 1440×900 and 390×844 with `grafix_theme=light`. Rendered body background was `rgb(247,248,250)` with `rgb(15,23,42)` text; the only previously dark surface was the intentional revenue KPI, now an indigo gradient. No dark panels remain in light mode.
- **Automated checks:** `npm run lint` (`tsc --noEmit`) and `npm run build` pass. The mobile menu was exercised over CDP; computed muted text is `rgb(91,107,124)` (≈5.1:1 on `#f7f8fa`), mobile `scrollWidth === innerWidth === 390`, and the menu exposes all five links.
- **Full public sweep:** all ten public routes (home, pricing, features, resources, company, contact, privacy, terms, security, login) were loaded at 390×844; every one reports `scrollWidth === innerWidth`, and every rendered switch measures 64×44 with a 64×32 track and a symmetric 4px knob inset.
- **No real-device or Safari testing**; safe-area and iOS input fixes are present in CSS but not verified on hardware.
- **No screen-reader or keyboard-only pass**; findings are based on markup and interaction code.
- **No analytics or session data**; prioritization is heuristic.
- Contrast ratios are calculated from solid hex values. Glass translucency changes the actual composed background, so measure final rendered pixels in the browser before sign-off.
- The 390px screenshots verified `scrollWidth === innerWidth`; there is no horizontal page overflow on the captured public/login pages. The earlier appearance of clipping was a headless-window minimum-width artifact, not a layout defect.
