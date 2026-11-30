/**
 * Structured public content for llms.txt, llms-full.txt and the Markdown
 * mirrors. Kept data-only and free of React so scripts/generate-ai-content.mjs
 * can import it directly.
 *
 * Only public marketing content belongs here. Never add dashboard data,
 * customer records, credentials or internal implementation details.
 */

import { PRODUCT_FEATURES } from './features.ts';
import { CONTACT_FAQS, PRICING_FAQS, type PublicFaq } from './faqs.ts';

export interface AiSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  faqs?: PublicFaq[];
}

export interface AiPage {
  /** Existing public route whose content this mirror represents. */
  route: string;
  /** Root-level Markdown mirror path. */
  mirror: string;
  sections: AiSection[];
}

export const PRODUCT = {
  name: 'My Business OS',
  operator: 'My Grafix Media',
  tagline: 'One System. Every Business Function.',
  summary:
    'My Business OS is a business management platform that brings bookings, point of sale, orders, inventory, invoicing, customers and analytics into one workspace for growing South African businesses.',
  purpose:
    'Replace disconnected booking, sales, stock and customer tools with a single operating system for daily business work.',
  audience: [
    'Service businesses that take bookings and appointments, such as salons, studios, clinics and consultancies.',
    'Product businesses that sell in person and online and need orders, stock and customer records in one place.',
    'Growing teams that need staff access, invoicing and reporting without enterprise overhead.',
    'Solo operators and small teams in South Africa that want to start free and upgrade as they grow.',
    'Businesses that need standalone website hosting, a gallery or an online store; hosting is sold separately from the dashboard.',
  ],
  gettingStarted: [
    'Create an account or sign in, then create your business workspace during onboarding.',
    'Choose a plan: start on the Free plan or pick a paid plan from the pricing page.',
    'Add your products or services, customers and team members to the dashboard.',
    'Start taking bookings, running point-of-sale sales and managing orders and stock.',
    'Upgrade only when you need more staff seats, inventory, invoicing or advanced reporting.',
  ],
  support: {
    email: 'hello@mygrafixmedia.com',
    address: '124 Long Street, Cape Town City Centre, 8001, South Africa',
    hours: 'Monday to Friday 08:00–18:00 SAST; Saturday 09:00–14:00 SAST',
    response: 'The team replies within one business day, Monday to Friday.',
  },
};

export const AI_PAGES: AiPage[] = [
  {
    route: '/',
    mirror: '/index.md',
    sections: [
      {
        heading: 'What My Business OS is',
        paragraphs: [
          PRODUCT.summary,
          'It replaces disconnected booking, point-of-sale, order, inventory, invoicing and customer tools with one workspace. Use it to take bookings, sell in person, manage online orders, track stock, invoice clients and see revenue analytics.',
          'My Business OS is built in Cape Town by My Grafix Media, a design, development and automation studio. It is made for service and product businesses that need enterprise-grade tools without enterprise overhead.',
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
      {
        heading: 'Who it is for',
        bullets: PRODUCT.audience,
      },
      {
        heading: 'Plans and pricing',
        paragraphs: [
          'Dashboard plans include a Free tier and paid Starter, Business and Professional tiers, with monthly or annual billing. Annual billing saves 20%; upgrade, downgrade or cancel at any time.',
          'Website hosting is a separate monthly product and does not require a dashboard subscription. Current prices and the full plan comparison are on the pricing and hosting pages.',
        ],
      },
      {
        heading: 'Getting started',
        bullets: PRODUCT.gettingStarted,
      },
    ],
  },
  {
    route: '/features',
    mirror: '/features.md',
    sections: [
      {
        heading: 'Unified business management',
        paragraphs: [
          'My Business OS brings the daily operating work of a service or product business into one dashboard, so teams stop re-entering the same information across separate tools.',
          'The platform is designed to replace several separate subscriptions with one workspace for bookings, sales, orders, stock, invoicing, customers and reporting.',
        ],
      },
      ...PRODUCT_FEATURES.map((feature) => ({
        heading: feature.title,
        paragraphs: [feature.description],
      })),
      {
        heading: 'Feature availability',
        paragraphs: [
          'The Free plan includes orders, customers, bookings, the overview dashboard, basic analytics and a daily AI Image Studio quota. Paid plans unlock additional tools and higher usage limits.',
          'E-commerce, website and gallery features are provided through standalone hosting plans. See the pricing and hosting pages for the current plan comparison.',
        ],
      },
    ],
  },
  {
    route: '/pricing',
    mirror: '/pricing.md',
    sections: [
      {
        heading: 'Billing',
        paragraphs: [
          'Start free and upgrade as your business grows. Choose monthly or annual billing, and upgrade, downgrade or cancel at any time from the Billing page in your dashboard.',
          'Annual billing saves 20%. Payments are processed securely through Paystack, with no setup fees.',
          'Each account is scoped to a single business workspace. If you run more than one business, create a separate account for each.',
        ],
      },
      {
        heading: 'Frequently asked questions',
        faqs: PRICING_FAQS,
      },
    ],
  },
  {
    route: '/hosting',
    mirror: '/hosting.md',
    sections: [
      {
        heading: 'Included with every hosting plan',
        bullets: [
          'Website hosting and publishing',
          'SSL certificate / HTTPS',
          'Custom domain connection',
          'Website pages, content and media',
          'Email support',
        ],
      },
    ],
  },
  {
    route: '/company',
    mirror: '/company.md',
    sections: [
      {
        heading: 'Our mission',
        paragraphs: [
          'My Business OS was built with a simple mission: eliminate software fragmentation and equip growing businesses with enterprise-grade operational tools at an affordable price.',
          'My Business OS is built in Cape Town by My Grafix Media, a design, development and automation studio. We built it after seeing growing businesses run bookings, sales, stock and customer records across disconnected tools.',
          'The platform brings the daily operating work — bookings, point of sale, orders, inventory, invoicing, customers and reporting — into one workspace, so teams stop re-entering the same information and can see what is happening in the business.',
        ],
      },
      {
        heading: 'What we value',
        bullets: [
          'Security and reliability: encrypted data storage and managed cloud infrastructure.',
          'Customer first: support for onboarding, training and setup questions.',
          'Constant innovation: regular feature updates driven by user feedback and business requirements.',
        ],
      },
      {
        heading: 'Where we work',
        paragraphs: [
          'Our studio is at 124 Long Street, Cape Town City Centre, South Africa. We support businesses across South Africa and work with teams remotely.',
          'Data protection: POPIA-aligned handling of business and customer information. Read the security page for details.',
        ],
      },
    ],
  },
  {
    route: '/contact',
    mirror: '/contact.md',
    sections: [
      {
        heading: 'Contact details',
        paragraphs: [
          'Reach the My Business OS team with questions, partnership ideas or support requests. We reply within one business day, Monday to Friday.',
        ],
        bullets: [
          `Email: ${PRODUCT.support.email}`,
          `Office: ${PRODUCT.support.address}`,
          `Business hours: ${PRODUCT.support.hours}`,
          'Sales, customer support, partnerships and general enquiries all use the same email address.',
        ],
      },
      {
        heading: 'Frequently asked questions',
        faqs: CONTACT_FAQS,
      },
    ],
  },
  {
    route: '/security',
    mirror: '/security.md',
    sections: [
      {
        heading: 'Core security measures',
        paragraphs: [
          'My Business OS is designed with security, POPIA alignment and reliable data handling in mind. Traffic, authentication, access control and stored data are protected across the platform.',
        ],
        bullets: [
          'SSL/TLS encryption between customers and the website.',
          'Edge threat protection, including a web application firewall that blocks malicious bots, DDoS attacks and unauthorised access attempts.',
          'Encrypted authentication with secure password hashing and token-based session management.',
          'Role-based permissions so staff only see authorised dashboard modules.',
          'Distributed cloud infrastructure designed for resilience.',
        ],
      },
      {
        heading: 'Compliance and standards',
        bullets: [
          'POPIA-aligned data handling for South Africa’s Protection of Personal Information Act.',
          'GDPR-aware data handling designed with European privacy and consent requirements in mind.',
          'Database records and media uploads are encrypted at rest.',
          'Global edge delivery optimised for low latency across Africa and Europe.',
        ],
      },
      {
        heading: 'Security practices',
        bullets: [
          'Enforced strong password requirements with complexity checks.',
          'Token-based sessions with secure expiry and revocation.',
          'Dependency audits and security patches.',
          'Continuous security updates and dependency audits.',
        ],
      },
      {
        heading: 'Responsible disclosure',
        paragraphs: [
          `Report a security concern to ${PRODUCT.support.email}. Please include enough detail to reproduce the issue.`,
        ],
      },
    ],
  },
];

/** Routes linked from llms.txt outside the mirror set. */
export const SECONDARY_PAGES = ['/privacy', '/terms'] as const;
