/**
 * Plan configuration — subscription tiers and feature entitlements.
 * Mirrors lib/planAccess.js on the worker.
 *
 * Dashboard subscriptions and website hosting are independent products:
 * access is granted when EITHER the dashboard plan OR the hosting plan
 * includes the feature. A hosting purchase never grants a dashboard plan.
 */

export const PLAN_TIERS: Record<string, number> = {
  free: 0,
  starter: 1,
  business: 2,
  professional: 3,
  // Legacy stored value only — no longer sold or selectable. Same tier as
  // Business so existing Growth customers keep the features they paid for.
  growth: 2,
  enterprise: 4,
};

export const PLAN_NAMES: Record<string, string> = {
  free: 'Free',
  starter: 'Starter',
  business: 'Business',
  professional: 'Professional',
  growth: 'Growth (legacy)',
  enterprise: 'Enterprise (legacy)',
};

export const HOSTING_TIERS: Record<string, number> = {
  'hosting-basic': 1,
  'hosting-pro': 2,
  'hosting-ecommerce': 3,
  'hosting-ecommerce-pro': 4,
};

export const HOSTING_NAMES: Record<string, string> = {
  'hosting-basic': 'Basic Hosting',
  'hosting-pro': 'Pro Hosting',
  'hosting-ecommerce': 'E-commerce Hosting',
  'hosting-ecommerce-pro': 'E-commerce Pro Hosting',
};

/**
 * Hosting plans that bundle every dashboard feature. E-commerce Pro is treated
 * as a Professional entitlement for feature access, seats and AI quotas without
 * changing the stored dashboard plan or billing.
 */
export const HOSTING_EQUIVALENT_PLAN: Record<string, string> = {
  'hosting-ecommerce-pro': 'professional',
};

// Includes the owner. Team access itself starts at Business.
export const SEAT_LIMITS: Record<string, number> = {
  free: 1,
  starter: 1,
  business: 10,
  professional: 25,
  growth: 1,
  enterprise: 50,
};

/**
 * Minimum dashboard plan required per route. Hosting plans that also unlock a
 * route are listed in PAGE_MIN_HOSTING; access is granted by either one.
 */
export const PAGE_MIN_PLAN: Record<string, string> = {
  '/app': 'free', // Overview
  '/app/analytics': 'free',
  '/app/orders': 'free',
  '/app/customers': 'free',
  '/app/bookings': 'free',
  '/app/pos': 'starter',
  '/app/products': 'starter',
  '/app/services': 'starter',
  '/app/forms': 'starter',
  '/app/inventory': 'business',
  '/app/staff': 'business',
  '/app/gallery': 'business',
  '/app/image-studio': 'free',
  '/app/reviews': 'business',
  '/app/website': 'business', // legacy dashboard access; hosting also unlocks it
  '/app/invoices': 'business',
  '/app/leads': 'business',
  '/app/billing': 'free',
  '/app/settings': 'free',
};

/** Minimum hosting plan that unlocks a route independently of the dashboard. */
export const PAGE_MIN_HOSTING: Record<string, string> = {
  '/app/website': 'hosting-basic',
  '/app/forms': 'hosting-basic', // form submissions for hosted sites
  '/app/gallery': 'hosting-pro',
  '/app/products': 'hosting-ecommerce',
  '/app/services': 'hosting-ecommerce',
  '/app/orders': 'hosting-ecommerce',
  '/app/invoices': 'hosting-ecommerce',
  '/app/pos': 'hosting-ecommerce-pro',
  '/app/inventory': 'hosting-ecommerce-pro',
};

// Features that live inside an otherwise available page and need their own gate.
export const FEATURE_MIN_PLAN: Record<string, string> = {
  order_shipping: 'professional',
  inventory_edits: 'business',
};

export const FEATURE_MIN_HOSTING: Record<string, string> = {
  order_shipping: 'hosting-ecommerce-pro',
  inventory_edits: 'hosting-ecommerce-pro',
};

export interface PageRequirement {
  plan: string | null;
  hosting: string | null;
}

export function getPlanTier(plan: string | null | undefined): number {
  return (plan ? PLAN_TIERS[plan] : 0) ?? 0;
}

export function getSeatLimit(plan: string | null | undefined): number {
  return SEAT_LIMITS[plan || 'free'] ?? 1;
}

export function getHostingTier(plan: string | null | undefined): number {
  return (plan ? HOSTING_TIERS[plan] : 0) ?? 0;
}

/**
 * Plan used for feature access, seats and quotas. E-commerce Pro hosting is
 * equivalent to Professional for entitlements.
 */
export function getEntitlementPlan(
  plan: string | null | undefined,
  hostingPlan: string | null | undefined
): string {
  const equivalent = hostingPlan ? HOSTING_EQUIVALENT_PLAN[hostingPlan] : null;
  return getPlanTier(equivalent) > getPlanTier(plan) ? equivalent! : plan || 'free';
}

export function getEntitlementTier(
  plan: string | null | undefined,
  hostingPlan: string | null | undefined
): number {
  return getPlanTier(getEntitlementPlan(plan, hostingPlan));
}

export function getPageRequirement(path: string): PageRequirement {
  return {
    plan: PAGE_MIN_PLAN[path] ?? null,
    hosting: PAGE_MIN_HOSTING[path] ?? null,
  };
}

/** True when the dashboard plan OR the hosting plan unlocks the route. */
export function canAccessPage(
  path: string,
  plan: string | null | undefined,
  hostingPlan: string | null | undefined
): boolean {
  const required = getPageRequirement(path);
  if (!required.plan && !required.hosting) return true;
  const planOk = required.plan ? getEntitlementTier(plan, hostingPlan) >= getPlanTier(required.plan) : false;
  const hostingOk = required.hosting
    ? getHostingTier(hostingPlan) >= getHostingTier(required.hosting)
    : false;
  return planOk || hostingOk;
}

export function isPageLocked(
  path: string,
  plan: string | null | undefined,
  hostingPlan: string | null | undefined
): boolean {
  return !canAccessPage(path, plan, hostingPlan);
}

export function hasFeature(
  feature: string,
  plan: string | null | undefined,
  hostingPlan?: string | null
): boolean {
  const requiredPlan = FEATURE_MIN_PLAN[feature];
  const requiredHosting = FEATURE_MIN_HOSTING[feature];
  if (!requiredPlan && !requiredHosting) return true;
  const planOk = requiredPlan
    ? getEntitlementTier(plan, hostingPlan) >= getPlanTier(requiredPlan)
    : false;
  const hostingOk = requiredHosting
    ? getHostingTier(hostingPlan) >= getHostingTier(requiredHosting)
    : false;
  return planOk || hostingOk;
}

/** Human-readable requirement, e.g. "Business or Pro Hosting". */
export function getRequirementLabel(required: PageRequirement): string {
  const names: string[] = [];
  if (required.plan) names.push(PLAN_NAMES[required.plan] || required.plan);
  if (required.hosting) names.push(HOSTING_NAMES[required.hosting] || required.hosting);
  return names.join(' or ');
}

export function getPageMinPlan(path: string): string {
  return PAGE_MIN_PLAN[path] || 'starter';
}
