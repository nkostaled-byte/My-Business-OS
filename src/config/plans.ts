/**
 * Plan configuration — subscription tier mapping for the dashboard UI.
 * Mirrors lib/planAccess.js on the worker and the pricing-page feature tiers.
 */

export const PLAN_TIERS: Record<string, number> = {
  free: 0,
  starter: 1,
  growth: 2,
  business: 3,
  professional: 4,
  // Kept for legacy stored values only — no longer sold or selectable.
  enterprise: 5,
};

export const PLAN_NAMES: Record<string, string> = {
  free: 'Free',
  starter: 'Starter',
  growth: 'Growth',
  business: 'Business',
  professional: 'Professional',
  enterprise: 'Enterprise',
};

// Includes the owner. Team access itself starts at Business.
export const SEAT_LIMITS: Record<string, number> = {
  free: 1,
  starter: 1,
  growth: 1,
  business: 10,
  professional: 25,
  enterprise: 50,
};

export function getSeatLimit(plan: string | null | undefined): number {
  return SEAT_LIMITS[plan || 'free'] ?? 1;
}

/**
 * Minimum plan required to access each dashboard route.
 * Any path not listed defaults to Free (available to everyone).
 * The Free tier includes Orders, Customers and Bookings.
 */
export const PAGE_MIN_PLAN: Record<string, string> = {
  '/app': 'free', // Overview
  '/app/analytics': 'free', // Analytics (available on Free)
  '/app/orders': 'free', // Orders
  '/app/customers': 'free', // Customers (CRM)
  '/app/bookings': 'free', // Bookings & Appointments
  '/app/pos': 'starter', // POS
  '/app/products': 'starter', // Products
  '/app/services': 'starter', // Services
  '/app/forms': 'starter', // Contact Forms
  '/app/inventory': 'business', // Inventory Tracking
  '/app/staff': 'business', // Team Members & Staff Access
  '/app/gallery': 'growth', // Gallery & Reviews
  '/app/image-studio': 'free', // AI Image Studio (10 generations/day on every plan)
  '/app/reviews': 'growth',
  '/app/website': 'growth', // Website Manager
  '/app/invoices': 'business', // Invoices & PDFs
  '/app/leads': 'business', // Lead Generation & CRM (premium)
  '/app/billing': 'free', // Billing
  '/app/settings': 'free', // Settings
};

// Features that live inside an otherwise available page (e.g. order shipping
// controls on the Orders page) and need their own plan gate.
export const FEATURE_MIN_PLAN: Record<string, string> = {
  order_shipping: 'professional',
  inventory_edits: 'business',
};

export function getPlanTier(plan: string | null | undefined): number {
  return (plan ? PLAN_TIERS[plan] : 0) ?? 0;
}

export function hasFeature(feature: string, plan: string | null | undefined): boolean {
  const required = FEATURE_MIN_PLAN[feature];
  return !required || getPlanTier(plan) >= getPlanTier(required);
}

export function getPageMinPlan(path: string): string {
  return PAGE_MIN_PLAN[path] || 'starter';
}

export function isRouteLocked(path: string, currentPlan: string | null): boolean {
  const required = getPageMinPlan(path);
  return getPlanTier(currentPlan) < getPlanTier(required);
}
