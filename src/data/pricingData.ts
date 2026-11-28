import { api } from '../lib/api-client';

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number; // per month when billed annually
  monthlyBillingText: string;
  yearlyBillingText: string;
  badge?: string;
  isPopular?: boolean;
  isBestValue?: boolean;
  features: string[];
  includedFromPrevious: string;
}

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
    yearlyPrice: 39,
    monthlyBillingText: 'Billed monthly',
    yearlyBillingText: 'R468 billed annually',
    features: [
      'Website Dashboard',
      'Unlimited products & services',
      'POS',
      'Contact Forms',
      'AI Image Studio (25/day)',
    ],
    includedFromPrevious: 'Everything in Free +',
  },
  {
    id: 'growth',
    name: 'Growth',
    tagline: 'Growing shops, studios & salons',
    monthlyPrice: 249,
    yearlyPrice: 199,
    monthlyBillingText: 'Billed monthly',
    yearlyBillingText: 'R2,388 billed annually',
    badge: 'Most Popular',
    isPopular: true,
    features: [
      'Online Bookings & E-Commerce',
      'Website Manager',
      'Gallery & Reviews',
      'Reports & Exports',
      'Custom Branding',
      'Automated order & booking emails',
      'AI Image Studio (50/day)',
    ],
    includedFromPrevious: 'Everything in Starter +',
  },
  {
    id: 'business',
    name: 'Business',
    tagline: 'Established teams & multi-service brands',
    monthlyPrice: 399,
    yearlyPrice: 319,
    monthlyBillingText: 'Billed monthly',
    yearlyBillingText: 'R3,828 billed annually',
    features: [
      'Team Members & Staff Access (10 seats)',
      'Invoices & PDFs',
      'Lead Generation & CRM',
      'Inventory Tracking',
      'AI Image Studio (100/day)',
    ],
    includedFromPrevious: 'Everything in Growth +',
  },
  {
    id: 'professional',
    name: 'Professional',
    tagline: 'High-volume businesses & fulfilment teams',
    monthlyPrice: 749,
    yearlyPrice: 599,
    monthlyBillingText: 'Billed monthly',
    yearlyBillingText: 'R7,188 billed annually',
    badge: 'Best Value',
    isBestValue: true,
    features: [
      'Order Shipping Status & Customer Tracking',
      '25 team seats (up from 10)',
      'AI Image Studio (250/day)',
      'Advanced Analytics',
      'Priority Support',
      'Dedicated onboarding',
    ],
    includedFromPrevious: 'Everything in Business +',
  },
];

export const HOSTING_PLANS: PricingPlan[] = [
  {
    id: 'hosting-basic',
    name: 'Basic Hosting',
    tagline: 'For single websites & personal sites',
    monthlyPrice: 99,
    yearlyPrice: 79,
    monthlyBillingText: 'Billed monthly',
    yearlyBillingText: 'R948 billed annually',
    features: ['1 Website', 'Unlimited file storage', 'Free SSL Certificate', 'Business Email', 'Basic Support'],
    includedFromPrevious: '',
  },
  {
    id: 'hosting-pro',
    name: 'Pro Hosting',
    tagline: 'For growing sites with higher traffic',
    monthlyPrice: 199,
    yearlyPrice: 159,
    monthlyBillingText: 'Billed monthly',
    yearlyBillingText: 'R1,908 billed annually',
    badge: 'Most Popular',
    isPopular: true,
    features: [
      'Unlimited Websites',
      'Unlimited file storage',
      'Free SSL Certificates',
      'Business Email',
      'Daily Backups',
      'Priority Support',
    ],
    includedFromPrevious: 'Everything in Basic +',
  },
];

export async function fetchPricingPlans(): Promise<PricingPlan[]> {
  try {
    const res = await api.getPlans();
    if (res.success && Array.isArray(res.data) && res.data.length > 0) {
      return res.data as PricingPlan[];
    }
  } catch {
    // Fallback to static configuration if the worker endpoint is unconfigured
  }
  return PRICING_PLANS;
}
