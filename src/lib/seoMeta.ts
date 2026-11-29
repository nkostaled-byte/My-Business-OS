/**
 * SEO metadata — single source of truth.
 *
 * This module is intentionally free of React and browser imports so the Vite
 * build can use it to generate per-route HTML, sitemap.xml and the 404 page.
 * `usePageMeta` in seo.ts applies the same data during client-side navigation.
 */

export const SITE_URL = 'https://dashboard.mygrafixmedia.com';
export const SITE_NAME = 'My Business OS';
export const OG_IMAGE = `${SITE_URL}/brand/social/my-business-os-og.png`;
export const OG_IMAGE_ALT = 'My Business OS — One System. Every Business Function.';
export const INDEXABLE_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

export interface RouteMeta {
  title: string;
  description: string;
  /** Canonical path when it differs from the route path. */
  path?: string;
  /** Whether search engines may index this route. Defaults to true. */
  index?: boolean;
  priority?: number;
  changefreq?: 'weekly' | 'monthly' | 'yearly';
  /** Static summary for the no-JS fallback. Should match the visible page. */
  staticContent?: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  };
}

export const ROUTE_META: Record<string, RouteMeta> = {
  '/': {
    title: 'Bookings, POS, Orders & Inventory Software | My Business OS',
    description:
      'My Business OS brings bookings, point of sale, orders, inventory, invoicing, customers and analytics into one platform for growing South African businesses.',
    priority: 1.0,
    changefreq: 'weekly',
    staticContent: {
      heading: 'Run bookings, POS, orders and inventory in one business OS',
      paragraphs: [
        'My Business OS is a business management platform for service and product businesses. It replaces disconnected booking, point-of-sale, order, inventory, invoicing and customer tools with one workspace.',
        'Use it to take bookings, sell in person, manage online orders, track stock, invoice clients and see revenue analytics. Plans start free, with Starter, Business and Professional tiers for growing teams.',
      ],
      bullets: [
        'Online bookings and appointments',
        'Point of sale and order management',
        'Inventory and stock control',
        'Invoicing and customer records',
        'Revenue analytics and reports',
        'Free plan, paid plans from R49/month',
      ],
    },
  },
  '/features': {
    title: 'Features — Bookings, POS & Inventory | My Business OS',
    description:
      'Explore My Business OS features: online bookings, point of sale, order management, inventory, invoicing, customer CRM, staff access, forms and analytics.',
    priority: 0.9,
    changefreq: 'monthly',
    staticContent: {
      heading: 'Everything you need to run bookings, POS, orders and inventory',
      paragraphs: [
        'My Business OS brings the daily operating work of a service or product business into one dashboard, so teams stop re-entering the same information across separate tools.',
      ],
      bullets: [
        'E-commerce and online store',
        'Point of sale',
        'Online bookings and appointments',
        'Order management and fulfilment',
        'Inventory tracking',
        'Invoicing with PDFs',
        'Customers and CRM',
        'Staff and team access',
        'Order tracking and customer status updates',
        'Analytics and reports',
      ],
    },
  },
  '/pricing': {
    title: 'Pricing — Free to Professional Plans | My Business OS',
    description:
      'Simple, transparent pricing for My Business OS. Start free, then choose Starter, Business or Professional as you grow. Upgrade or cancel anytime.',
    priority: 0.9,
    changefreq: 'monthly',
    staticContent: {
      heading: 'Simple, transparent pricing built for your growth',
      paragraphs: [
        'Start free and upgrade as your business grows. Free, Starter, Business and Professional plans are available with monthly or annual billing; upgrade, downgrade or cancel at any time.',
        // Keep these prices in sync with src/data/pricingPlans.ts.
        'Current plans: Free, Starter R49/month, Business R249/month and Professional R549/month. Annual billing saves 20%.',
      ],
      bullets: [
        'Free plan for getting started',
        'Starter for small businesses and solo creators',
        'Business for established teams and multi-service brands',
        'Professional for high-volume businesses and fulfilment teams',
      ],
    },
  },
  '/hosting': {
    title: 'Website Hosting — Basic to E-commerce Pro | My Business OS',
    description:
      'Standalone website hosting for My Business OS: Basic, Pro, E-commerce and E-commerce Pro plans with SSL, custom domains, galleries and online stores. No dashboard subscription required.',
    priority: 0.8,
    changefreq: 'monthly',
    staticContent: {
      heading: 'Website hosting, separate from your dashboard',
      paragraphs: [
        'Hosting is a standalone monthly product. You do not need a Business OS subscription to host a website, manage a gallery, or run an online store.',
        'Choose Basic or Pro for standard websites, E-commerce for online-only selling, or E-commerce Pro for online and in-store selling.',
      ],
      bullets: [
        'Basic and Pro for standard websites',
        'E-commerce for online-only selling',
        'E-commerce Pro for online and physical stores',
        'Every plan includes SSL, custom domain connection, website publishing and email support',
      ],
    },
  },
  '/resources': {
    title: 'Resources & Guides | My Business OS',
    description:
      'Guides and tutorials to help you master your operations and grow your business with My Business OS.',
    // Thin placeholder page until real guides are published.
    index: false,
  },
  '/company': {
    title: 'About My Business OS | Built by My Grafix Media',
    description:
      'Learn about My Business OS — our mission to eliminate software fragmentation with enterprise-grade operational tools for growing businesses in South Africa.',
    priority: 0.5,
    changefreq: 'monthly',
    staticContent: {
      heading: 'Empowering modern business operations',
      paragraphs: [
        'My Business OS is built in Cape Town by My Grafix Media, a design, development and automation studio. The platform is built for service and product businesses that need enterprise-grade tools without enterprise overhead.',
        'It brings bookings, point of sale, orders, inventory, invoicing, customers and reporting into one workspace.',
      ],
      bullets: [
        'Based in Cape Town, South Africa',
        'POPIA-aligned data handling',
        'Onboarding, training and custom setup',
        'Regular releases driven by customer feedback',
      ],
    },
  },
  '/contact': {
    title: 'Contact My Business OS | Cape Town Sales & Support',
    description:
      'Contact the Cape Town-based My Business OS team with questions, partnership ideas or support requests. We reply within one business day, Monday to Friday.',
    priority: 0.6,
    changefreq: 'yearly',
    staticContent: {
      heading: 'Contact My Business OS',
      paragraphs: [
        'Contact the My Business OS team with questions, partnership ideas, or support requests. We reply within one business day.',
      ],
      bullets: [
        'Cape Town Office: 124 Long Street, Cape Town City Centre, 8001, South Africa',
        'Business hours: Monday to Friday 08:00–18:00 SAST; Saturday 09:00–14:00 SAST',
        'Email: hello@mygrafixmedia.com',
      ],
    },
  },
  '/privacy': {
    title: 'Privacy Policy & POPIA Compliance | My Business OS',
    description:
      'How My Business OS and My Grafix Media collect, use, store and protect personal information under POPIA and GDPR, and how to exercise your rights.',
    priority: 0.2,
    changefreq: 'yearly',
    staticContent: {
      heading: 'Privacy Policy',
      paragraphs: [
        'How My Business OS and My Grafix Media collect, use, and protect personal information under POPIA and GDPR.',
      ],
    },
  },
  '/terms': {
    title: 'Terms of Service & Subscription Terms | My Business OS',
    description:
      'The terms governing your use of My Business OS, including subscriptions, billing, acceptable use, data ownership, cancellation and liability.',
    priority: 0.2,
    changefreq: 'yearly',
    staticContent: {
      heading: 'Terms of Service',
      paragraphs: [
        'The terms governing use of My Business OS, including subscriptions, billing, and acceptable use.',
      ],
    },
  },
  '/security': {
    title: 'Security, POPIA & Data Protection | My Business OS',
    description:
      'Security measures, POPIA-aligned data handling, access controls and responsible disclosure practices that protect your business data on My Business OS.',
    priority: 0.4,
    changefreq: 'yearly',
    staticContent: {
      heading: 'Enterprise-grade security',
      paragraphs: [
        'My Business OS is designed with security, POPIA alignment, and reliable data handling in mind.',
      ],
      bullets: [
        'Encrypted data storage',
        'Automated backups',
        'Role-based staff access',
        'Responsible disclosure: hello@mygrafixmedia.com',
      ],
    },
  },
  '/login': {
    title: 'Sign in | My Business OS',
    description: 'Sign in to your My Business OS dashboard.',
    index: false,
  },
  '/onboarding': {
    title: 'Set Up Your Business | My Business OS',
    description: 'Create or claim your business workspace in My Business OS.',
    index: false,
  },
};

/**
 * Authenticated dashboard routes. They are generated as static shells so hard
 * refreshes work with the 404-page asset handler, but every one is noindex.
 * Keep this list in sync with the routes in src/App.tsx.
 */
export const DASHBOARD_ROUTES: { path: string; label: string }[] = [
  { path: '/app', label: 'Dashboard' },
  { path: '/app/analytics', label: 'Analytics' },
  { path: '/app/orders', label: 'Orders' },
  { path: '/app/pos', label: 'Point of Sale' },
  { path: '/app/products', label: 'Products' },
  { path: '/app/services', label: 'Services' },
  { path: '/app/bookings', label: 'Bookings' },
  { path: '/app/customers', label: 'Customers' },
  { path: '/app/leads', label: 'Leads' },
  { path: '/app/inventory', label: 'Inventory' },
  { path: '/app/staff', label: 'Staff' },
  { path: '/app/gallery', label: 'Gallery' },
  { path: '/app/image-studio', label: 'Image Studio' },
  { path: '/app/reviews', label: 'Reviews' },
  { path: '/app/forms', label: 'Forms' },
  { path: '/app/website', label: 'Website Manager' },
  { path: '/app/invoices', label: 'Invoices' },
  { path: '/app/billing', label: 'Billing' },
  { path: '/app/settings', label: 'Settings' },
  { path: '/app/paystack/callback', label: 'Payment Confirmation' },
];

export const DASHBOARD_FALLBACK_META: RouteMeta = {
  title: 'Dashboard | My Business OS',
  description: 'My Business OS business dashboard.',
  index: false,
};

export const NOT_FOUND_META: RouteMeta = {
  title: 'Page not found | My Business OS',
  description: 'The page you are looking for could not be found.',
  index: false,
};

export function resolveRouteMeta(pathname: string): RouteMeta {
  const direct = ROUTE_META[pathname];
  if (direct) return direct;

  const dashboard = DASHBOARD_ROUTES.find((route) => route.path === pathname);
  if (dashboard) {
    return {
      title: `${dashboard.label} | My Business OS`,
      description: `Manage ${dashboard.label.toLowerCase()} in your My Business OS dashboard.`,
      index: false,
    };
  }

  if (pathname === '/app' || pathname.startsWith('/app/')) return DASHBOARD_FALLBACK_META;
  return NOT_FOUND_META;
}

export function canonicalUrlFor(pathname: string): string {
  const clean =
    pathname === '/'
      ? '/'
      : `/${pathname.replace(/^\/+/, '').replace(/\/+$/, '')}`;
  return `${SITE_URL}${clean}`;
}
