/**
 * Plan definitions — data only.
 *
 * Kept free of API/client imports so build-time scripts (for example
 * scripts/generate-ai-content.mjs) can read the same plans the pricing page
 * renders. Dashboard and hosting are separate products with separate prices.
 */

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  /** Short "who this is for" line used on the hosting page. */
  audience?: string;
  monthlyPrice: number;
  yearlyPrice: number; // per month when billed annually
  monthlyBillingText: string;
  yearlyBillingText: string;
  badge?: string;
  isPopular?: boolean;
  isBestValue?: boolean;
  features: string[];
  includedFromPrevious: string;
  /**
   * Hosting allowances are deliberately unset until the infrastructure can
   * enforce them. Render them only when a value is configured.
   */
  storageGb?: number | null;
  backups?: boolean;
}

const annualMonthly = (monthly: number) => Math.round(monthly * 0.8);
const annualText = (monthly: number) =>
  `R${(annualMonthly(monthly) * 12).toLocaleString('en-US')} billed annually`;

/**
 * Dashboard plans. These cover business-management tools only. Hosting is a
 * separate product and is never included in a dashboard subscription.
 */
export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free',
    tagline: 'Start today, upgrade when you grow',
    monthlyPrice: 0,
    yearlyPrice: 0,
    monthlyBillingText: 'Free forever',
    yearlyBillingText: 'Free forever',
    features: [
      'Orders',
      'Customers (CRM)',
      'Bookings & Appointments',
      'Overview Dashboard',
      'Basic Analytics',
      'AI Image Studio (10/day)',
    ],
    includedFromPrevious: '',
  },
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Small businesses & solo creators',
    monthlyPrice: 49,
    yearlyPrice: annualMonthly(49),
    monthlyBillingText: 'Billed monthly',
    yearlyBillingText: annualText(49),
    features: [
      'Unlimited products & services',
      'POS',
      'Contact forms & submissions',
      'AI Image Studio (25/day)',
    ],
    includedFromPrevious: 'Everything in Free +',
  },
  {
    id: 'business',
    name: 'Business',
    tagline: 'Established teams & multi-service brands',
    monthlyPrice: 249,
    yearlyPrice: annualMonthly(249),
    monthlyBillingText: 'Billed monthly',
    yearlyBillingText: annualText(249),
    badge: 'Most Popular',
    isPopular: true,
    features: [
      'Team members & staff access (10 seats)',
      'Invoices & PDFs',
      'Lead generation & CRM',
      'Inventory tracking',
      'Reviews & forms',
      'AI Image Studio (100/day)',
    ],
    includedFromPrevious: 'Everything in Starter +',
  },
  {
    id: 'professional',
    name: 'Professional',
    tagline: 'High-volume businesses & fulfilment teams',
    monthlyPrice: 549,
    yearlyPrice: annualMonthly(549),
    monthlyBillingText: 'Billed monthly',
    yearlyBillingText: annualText(549),
    badge: 'Best Value',
    isBestValue: true,
    features: [
      'Order shipping status & customer tracking',
      'Customer order progress notifications',
      'Advanced order management',
      '25 team seats (up from 10)',
      'Advanced analytics',
      'AI Image Studio (250/day)',
    ],
    includedFromPrevious: 'Everything in Business +',
  },
];

/**
 * Hosting plans. Standalone product — no dashboard subscription required.
 * Storage and backup allowances stay unset until they can be enforced.
 */
export const HOSTING_PLANS: PricingPlan[] = [
  {
    id: 'hosting-basic',
    name: 'Basic Hosting',
    tagline: 'Website hosting with a custom domain',
    audience: 'Landing pages, portfolios and standard business websites',
    monthlyPrice: 99,
    yearlyPrice: 99,
    monthlyBillingText: 'Billed monthly',
    yearlyBillingText: 'Billed monthly',
    storageGb: null,
    backups: false,
    features: [
      'Website hosting & publishing',
      'SSL certificate / HTTPS',
      'Custom domain connection',
      'Website pages, content & media',
      'Contact forms',
      'Form submissions in My Business OS',
    ],
    includedFromPrevious: '',
  },
  {
    id: 'hosting-pro',
    name: 'Pro Hosting',
    tagline: 'Manage your own website gallery',
    audience: 'Businesses that manage their own visual website content',
    monthlyPrice: 199,
    yearlyPrice: 199,
    monthlyBillingText: 'Billed monthly',
    yearlyBillingText: 'Billed monthly',
    badge: 'Most Popular',
    isPopular: true,
    storageGb: null,
    backups: false,
    features: [
      'Gallery management',
      'Upload & update gallery images',
      'AI image generation for gallery content',
      'Publish images directly to your website',
    ],
    includedFromPrevious: 'Everything in Basic Hosting, plus:',
  },
  {
    id: 'hosting-ecommerce',
    name: 'E-commerce',
    tagline: 'Sell products and services online',
    audience: 'Online-only stores selling products or services',
    monthlyPrice: 399,
    yearlyPrice: 399,
    monthlyBillingText: 'Billed monthly',
    yearlyBillingText: 'Billed monthly',
    storageGb: null,
    backups: false,
    features: [
      'Online store & product catalogue',
      'Products & services management',
      'Product & promotional image generation',
      'Automatic product display on your website',
      'Online order management',
      'Order invoices',
      'Automated order confirmation emails',
    ],
    includedFromPrevious: 'Everything in Pro Hosting, plus:',
  },
  {
    id: 'hosting-ecommerce-pro',
    name: 'E-commerce Pro',
    tagline: 'Online and in-store selling in one system',
    audience: 'Businesses running both an online store and a physical shop',
    monthlyPrice: 799,
    yearlyPrice: 799,
    monthlyBillingText: 'Billed monthly',
    yearlyBillingText: 'Billed monthly',
    badge: 'Best Value',
    isBestValue: true,
    storageGb: null,
    backups: false,
    features: [
      'Every My Business OS dashboard feature',
      'Inventory management',
      'POS for in-store sales',
      'Advanced order management',
      'Shipping status tracking',
      'Customer shipping notifications',
      'Customer order progress updates',
    ],
    includedFromPrevious: 'Everything in E-commerce, plus:',
  },
];
