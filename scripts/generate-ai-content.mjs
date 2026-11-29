/**
 * Generates AI-readable content at the site root:
 *   /llms.txt, /llms-full.txt, /markdown-mirrors.txt and the page mirrors.
 *
 * Run after `vite build` so the files land in dist alongside the HTML shells:
 *   node scripts/generate-ai-content.mjs
 *   node scripts/generate-ai-content.mjs --out dist
 *
 * Content comes from src/data/*.ts and src/lib/seoMeta.ts, so prices, routes
 * and page descriptions stay in sync with the website.
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { SITE_NAME, SITE_URL, ROUTE_META, canonicalUrlFor } from '../src/lib/seoMeta.ts';
import { PRICING_PLANS, HOSTING_PLANS } from '../src/data/pricingPlans.ts';
import { PRICING_COMPARISON_ROWS } from '../src/data/pricingComparison.ts';
import { AI_PAGES, PRODUCT, SECONDARY_PAGES } from '../src/data/aiContent.ts';
import { PRODUCT_FEATURES } from '../src/data/features.ts';
import { CONTACT_FAQS, PRICING_FAQS } from '../src/data/faqs.ts';

const args = process.argv.slice(2);
const outFlag = args.indexOf('--out');
const outDir = path.resolve(process.cwd(), outFlag >= 0 ? args[outFlag + 1] : 'dist');

if (outFlag >= 0 && !args[outFlag + 1]) {
  throw new Error('Missing value for --out');
}

const rootUrl = (routePath) => `${SITE_URL}${routePath}`;
const heading = (level, text) => `${'#'.repeat(level)} ${text}`;
const rand = (value) => `R${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;

function paragraph(text) {
  return `${text}\n\n`;
}

function bullets(items) {
  return `${items.map((item) => `- ${item}`).join('\n')}\n\n`;
}

function renderFaqs(faqs, level) {
  return faqs
    .map((faq) => `${heading(level, faq.q)}\n\n${faq.a}\n\n`)
    .join('');
}

function renderSection(section, level) {
  let out = `${heading(level, section.heading)}\n\n`;
  for (const text of section.paragraphs ?? []) out += paragraph(text);
  if (section.bullets?.length) out += bullets(section.bullets);
  if (section.faqs?.length) out += renderFaqs(section.faqs, level + 1);
  return out;
}

function renderPlan(plan, level) {
  let out = `${heading(level, plan.name)}\n\n`;
  out += paragraph(plan.tagline);

  if (plan.monthlyPrice === 0) {
    out += bullets([
      `Price: ${plan.monthlyBillingText}`,
      `Includes: ${plan.features.join('; ')}`,
    ]);
    return out;
  }

  out += bullets([
    `Monthly: ${rand(plan.monthlyPrice)} per month`,
    `Annual: ${rand(plan.yearlyPrice)} per month, billed as ${rand(plan.yearlyPrice * 12)} per year`,
    ...(plan.badge ? [`Badge: ${plan.badge}`] : []),
    ...(plan.includedFromPrevious ? [`Builds on: ${plan.includedFromPrevious}`] : []),
    `Includes: ${plan.features.join('; ')}`,
  ]);
  return out;
}

function renderPlanComparison(level) {
  const plans = PRICING_PLANS;
  const columns = plans.map((plan) => plan.name);
  const keys = plans.map((plan) => plan.id);
  let out = `${heading(level, 'Plan comparison')}\n\n`;
  out += `| Feature | ${columns.join(' | ')} |\n`;
  out += `| --- | ${columns.map(() => '---').join(' | ')} |\n`;
  for (const row of PRICING_COMPARISON_ROWS) {
    out += `| ${row.feature} | ${keys.map((key) => (row[key] ? 'Yes' : '—')).join(' | ')} |\n`;
  }
  out += '\n';
  return out;
}

function renderPlans(level = 3, title = 'Plans and prices') {
  let out = `${heading(level, title)}\n\n`;
  out += paragraph(
    'All prices are in South African rand (ZAR). Annual billing saves 20% and is charged once per year. Upgrade, downgrade or cancel at any time from the Billing page in your dashboard.'
  );
  for (const plan of PRICING_PLANS) out += renderPlan(plan, level + 1);
  out += renderPlanComparison(level + 1);
  return out;
}

function renderHostingPlans(level = 3) {
  let out = `${heading(level, 'Hosting plans')}\n\n`;
  out += paragraph(
    'Hosting is billed monthly in South African rand (ZAR) and can be cancelled at any time. It is a standalone product: no dashboard subscription is required.'
  );
  for (const plan of HOSTING_PLANS) {
    out += `${heading(level + 1, plan.name)}\n\n`;
    out += paragraph(plan.tagline);
    if (plan.audience) out += paragraph(`Best for: ${plan.audience}`);
    const details = [
      `Price: ${rand(plan.monthlyPrice)} per month`,
      'Billing: monthly; cancel anytime',
      ...(plan.includedFromPrevious ? [`Builds on: ${plan.includedFromPrevious}`] : []),
      `Includes: ${plan.features.join('; ')}`,
      ...(typeof plan.storageGb === 'number' ? [`Storage: ${plan.storageGb} GB`] : []),
    ];
    out += bullets(details);
  }
  return out;
}

function relatedLinks(level) {
  let out = `${heading(level, 'Related pages')}\n\n`;
  out += `- [Home](${canonicalUrlFor('/')})\n`;
  out += `- [Features](${canonicalUrlFor('/features')})\n`;
  out += `- [Pricing](${canonicalUrlFor('/pricing')})\n`;
  out += `- [Website hosting](${canonicalUrlFor('/hosting')})\n`;
  out += `- [About My Business OS](${canonicalUrlFor('/company')})\n`;
  out += `- [Contact](${canonicalUrlFor('/contact')})\n`;
  out += `- [Security and data protection](${canonicalUrlFor('/security')})\n`;
  out += `- [Full product reference](${rootUrl('/llms-full.txt')})\n`;
  out += `- [Markdown mirrors](${rootUrl('/markdown-mirrors.txt')})\n\n`;
  return out;
}

function renderMirror(page) {
  const meta = ROUTE_META[page.route];
  const title = meta.staticContent?.heading ?? meta.title;
  let out = `${heading(1, title)}\n\n`;
  out += `> ${meta.description}\n\n`;
  out += `Canonical HTML page: ${canonicalUrlFor(page.route)}\n\n`;
  if (page.route === '/pricing') out += renderPlans(2);
  if (page.route === '/hosting') out += renderHostingPlans(2);
  for (const section of page.sections) out += renderSection(section, 2);
  out += relatedLinks(2);
  return out.trimEnd() + '\n';
}

function renderLlmsTxt() {
  let out = `${heading(1, SITE_NAME)}\n\n`;
  out += `> ${PRODUCT.summary}\n\n`;
  out += paragraph(
    `${SITE_NAME} is built in Cape Town by ${PRODUCT.operator}, a design, development and automation studio. It replaces disconnected booking, point of sale, order, inventory, invoicing and customer tools with one workspace. Dashboard plans start free, with paid plans from R49 per month. Website hosting is a separate monthly product from R99 per month.`
  );

  out += `${heading(2, 'Product')}\n\n`;
  for (const [label, route, note] of [
    ['Home', '/', 'Overview of the platform, who it is for and how to get started.'],
    ['Features', '/features', 'Online bookings, point of sale, order management, inventory, invoicing, CRM, staff access and analytics.'],
    ['Pricing', '/pricing', `${PRICING_PLANS.map((plan) => plan.name).join(', ')} dashboard plans with monthly and annual pricing.`],
    ['Website hosting', '/hosting', 'Standalone monthly website hosting with Basic, Pro, E-commerce and E-commerce Pro plans.'],
    ['About My Business OS', '/company', 'The mission behind My Business OS and the team at My Grafix Media.'],
    ['Security and data protection', '/security', 'Security measures, encrypted storage, access controls and POPIA-aligned data handling.'],
    ['Contact and support', '/contact', 'Sales, support, partnerships and general enquiries.'],
  ]) {
    out += `- [${label}](${canonicalUrlFor(route)}): ${note}\n`;
  }
  out += '\n';

  out += `${heading(2, 'Features')}\n\n`;
  out += `- [Feature overview](${canonicalUrlFor('/features')}): ${PRODUCT_FEATURES.map(
    (feature) => feature.title
  ).join('; ')}.\n\n`;

  out += `${heading(2, 'Pricing')}\n\n`;
  out += `- [Dashboard pricing and plan comparison](${canonicalUrlFor('/pricing')}): ${PRICING_PLANS.map(
    (plan) => `${plan.name} ${plan.monthlyPrice === 0 ? 'R0' : rand(plan.monthlyPrice) + '/month'}`
  ).join(', ')}; annual billing saves 20%.\n`;
  out += `- [Website hosting pricing](${canonicalUrlFor('/hosting')}): ${HOSTING_PLANS.map(
    (plan) => `${plan.name} ${rand(plan.monthlyPrice)}/month`
  ).join(', ')}; standalone monthly product, no dashboard subscription required.\n\n`;

  out += `${heading(2, 'Documentation and machine-readable content')}\n\n`;
  out += `- [Full product reference](${rootUrl('/llms-full.txt')}): product overview, features, pricing, FAQs, getting started and support details in one Markdown document.\n`;
  out += `- [Markdown mirrors](${rootUrl('/markdown-mirrors.txt')}): index of plain-text versions of the public pages.\n`;
  out += `- [Home (Markdown)](${rootUrl('/index.md')})\n`;
  out += `- [Features (Markdown)](${rootUrl('/features.md')})\n`;
  out += `- [Pricing (Markdown)](${rootUrl('/pricing.md')})\n`;
  out += `- [Website hosting (Markdown)](${rootUrl('/hosting.md')})\n`;
  out += '\n';

  out += `${heading(2, 'Frequently asked questions')}\n\n`;
  out += `- **How does billing work?** Dashboard plans offer monthly or annual billing; annual saves 20%. Hosting is billed monthly. Payments are processed through Paystack, with no setup fees. [Pricing](${canonicalUrlFor('/pricing')})\n`;
  out += `- **Can I cancel anytime?** Yes. Upgrade, downgrade or cancel from the Billing page; access continues until the end of the current billing period.\n`;
  out += `- **Do I need a dashboard subscription for hosting?** No. Website hosting is a standalone monthly product. [Hosting](${canonicalUrlFor('/hosting')})\n`;
  out += `- **Can I have multiple businesses?** Each account covers one business workspace. Create a separate account for each business.\n\n`;

  out += `${heading(2, 'Optional')}\n\n`;
  for (const [label, route] of [
    ['Privacy Policy', '/privacy'],
    ['Terms of Service', '/terms'],
  ]) {
    out += `- [${label}](${canonicalUrlFor(route)}): ${ROUTE_META[route].description}\n`;
  }
  out += `- [Contact and support](${canonicalUrlFor('/contact')}): ${PRODUCT.support.email} · ${PRODUCT.support.hours}.\n`;

  return out.trimEnd() + '\n';
}

function renderLlmsFullTxt() {
  let out = `${heading(1, `${SITE_NAME} — full product reference`)}\n\n`;
  out += `> ${PRODUCT.summary}\n\n`;
  out += paragraph(
    `${SITE_NAME} is a product of ${PRODUCT.operator}, based at ${PRODUCT.support.address}. This document covers public product information only; authenticated dashboard content and customer data are not included.`
  );

  out += `${heading(2, 'Product overview')}\n\n`;
  out += paragraph(
    'My Business OS brings bookings, point of sale, orders, inventory, invoicing, customers and analytics into one workspace. Service and product businesses use it to take bookings, sell in person, manage online orders, track stock, invoice clients and see revenue analytics without re-entering the same information across separate tools.'
  );
  out += paragraph(
    `It is built by ${PRODUCT.operator} in Cape Town, South Africa, for growing businesses that need enterprise-grade operational tools without enterprise overhead.`
  );
  out += paragraph(`Tagline: ${PRODUCT.tagline}`);

  out += `${heading(2, 'Who it is for')}\n\n`;
  out += bullets(PRODUCT.audience);

  out += `${heading(2, 'Core features')}\n\n`;
  for (const feature of PRODUCT_FEATURES) {
    out += `${heading(3, feature.title)}\n\n${feature.description}\n\n`;
  }
  out += paragraph(
    'Feature availability depends on the plan. The Free plan includes orders, customers, bookings, the overview dashboard, basic analytics and a daily AI Image Studio quota. Paid plans unlock additional tools and higher usage limits. E-commerce, website and gallery features are provided through standalone hosting plans. See the pricing and hosting pages for the current comparison.'
  );

  out += `${heading(2, 'Pricing and plans')}\n\n`;
  out += paragraph(
    'Start free and upgrade as your business grows. Choose monthly or annual billing; annual billing saves 20%. Upgrade, downgrade or cancel at any time from the Billing page. Payments are processed securely through Paystack, with no setup fees.'
  );
  out += renderPlans(3, 'Plan options');

  out += `${heading(2, 'Website hosting')}\n\n`;
  out += renderHostingPlans(3);

  out += `${heading(2, 'Frequently asked questions')}\n\n`;
  out += `${heading(3, 'Plans and billing')}\n\n`;
  out += renderFaqs(PRICING_FAQS, 4);
  out += `${heading(3, 'Websites, hosting and custom work')}\n\n`;
  out += renderFaqs(CONTACT_FAQS, 4);

  out += `${heading(2, 'Getting started')}\n\n`;
  out += bullets(PRODUCT.gettingStarted);

  out += `${heading(2, 'Company and support')}\n\n`;
  out += paragraph(
    'My Business OS was built with a simple mission: eliminate software fragmentation and equip growing businesses with enterprise-grade operational tools at an affordable price. It is built in Cape Town by My Grafix Media, a design, development and automation studio.'
  );
  out += bullets([
    `Email: ${PRODUCT.support.email}`,
    `Office: ${PRODUCT.support.address}`,
    `Business hours: ${PRODUCT.support.hours}`,
    PRODUCT.support.response,
  ]);

  out += `${heading(2, 'Security and data protection')}\n\n`;
  out += paragraph(
    'My Business OS is designed with security, POPIA alignment and reliable data handling in mind.'
  );
  out += bullets([
    'SSL/TLS encryption between customers and the website.',
    'Edge threat protection, including a web application firewall.',
    'Encrypted authentication with secure password hashing and token-based sessions.',
    'Role-based permissions for staff dashboard access.',
    'Encrypted storage at rest.',
    'POPIA-aligned handling of business and customer information; GDPR-aware data handling.',
  ]);
  out += paragraph(`Report a security concern to ${PRODUCT.support.email}.`);

  out += `${heading(2, 'Public pages and Markdown mirrors')}\n\n`;
  for (const page of AI_PAGES) {
    out += `- [${ROUTE_META[page.route].staticContent?.heading ?? ROUTE_META[page.route].title}](${canonicalUrlFor(page.route)}) · [Markdown](${rootUrl(page.mirror)})\n`;
  }
  for (const route of SECONDARY_PAGES) {
    out += `- [${ROUTE_META[route].title}](${canonicalUrlFor(route)})\n`;
  }

  return out.trimEnd() + '\n';
}

function renderMirrorIndex() {
  let out = `${heading(1, `${SITE_NAME} — Markdown mirrors`)}\n\n`;
  out += paragraph(
    'Plain-text Markdown versions of the public My Business OS pages. Each file links to its canonical HTML page.'
  );

  const sections = [
    ['Product', ['/', '/features', '/pricing', '/hosting']],
    ['Company', ['/company', '/contact', '/security']],
  ];

  for (const [name, routes] of sections) {
    out += `${heading(2, name)}\n\n`;
    for (const route of routes) {
      const page = AI_PAGES.find((candidate) => candidate.route === route);
      out += `${rootUrl(page.mirror)}\n`;
    }
    out += '\n';
  }

  out += `${heading(2, 'Machine-readable references')}\n\n`;
  out += `${rootUrl('/llms.txt')}\n`;
  out += `${rootUrl('/llms-full.txt')}\n`;

  return out.trimEnd() + '\n';
}

// ── Validate sources before writing anything ──────────────────────────────

assert(SITE_URL.startsWith('https://'), 'SITE_URL must be an absolute HTTPS URL');
assert(!SITE_URL.endsWith('/'), 'SITE_URL must not have a trailing slash');
assert(PRICING_PLANS.length > 0, 'No pricing plans found');
assert(HOSTING_PLANS.length > 0, 'No hosting plans found');

for (const plan of PRICING_PLANS) {
  for (const row of PRICING_COMPARISON_ROWS) {
    assert.equal(
      typeof row[plan.id],
      'boolean',
      `Comparison row "${row.feature}" is missing a value for plan "${plan.id}"`
    );
  }
}

const mirrorPaths = AI_PAGES.map((page) => page.mirror);
assert.equal(new Set(mirrorPaths).size, mirrorPaths.length, 'Duplicate mirror paths');

for (const page of AI_PAGES) {
  const meta = ROUTE_META[page.route];
  assert(meta, `AI page route is missing from ROUTE_META: ${page.route}`);
  assert(meta.index !== false, `AI page route is not indexable: ${page.route}`);
  assert(page.mirror.startsWith('/') && page.mirror.endsWith('.md'), `Invalid mirror path: ${page.mirror}`);
  assert(!page.route.startsWith('/app'), `Private route in AI content: ${page.route}`);
}

// ── Render ────────────────────────────────────────────────────────────────

const outputs = new Map();
outputs.set('llms.txt', renderLlmsTxt());
outputs.set('llms-full.txt', renderLlmsFullTxt());
outputs.set('markdown-mirrors.txt', renderMirrorIndex());
for (const page of AI_PAGES) outputs.set(page.mirror.slice(1), renderMirror(page));

assert.equal(outputs.size, AI_PAGES.length + 3, 'Unexpected number of generated files');

// ── Validate links and write ──────────────────────────────────────────────

const publicPaths = new Set(
  Object.entries(ROUTE_META)
    .filter(([, meta]) => meta.index !== false)
    .map(([route]) => canonicalUrlFor(route))
);
publicPaths.add(rootUrl('/llms.txt'));
publicPaths.add(rootUrl('/llms-full.txt'));
publicPaths.add(rootUrl('/markdown-mirrors.txt'));
for (const mirror of mirrorPaths) publicPaths.add(rootUrl(mirror));

for (const [file, content] of outputs) {
  for (const match of content.matchAll(/\]\(([^)\s]+)\)/g)) {
    const href = match[1];
    if (href.startsWith('mailto:')) continue;
    assert(href.startsWith(SITE_URL), `${file}: link is not on ${SITE_URL}: ${href}`);
    const pathname = href.slice(SITE_URL.length).split('#')[0].split('?')[0];
    assert(
      publicPaths.has(`${SITE_URL}${pathname}`),
      `${file}: link points to an unknown or private route: ${href}`
    );
  }
}

fs.mkdirSync(outDir, { recursive: true });
for (const [file, content] of outputs) {
  fs.writeFileSync(path.join(outDir, file), content);
  assert(fs.existsSync(path.join(outDir, file)), `Failed to write ${file}`);
}

console.log(
  `[ai-content] wrote ${outputs.size} files to ${path.relative(process.cwd(), outDir) || '.'} (${SITE_URL})`
);
