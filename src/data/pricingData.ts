import { api } from '../lib/api-client';
import { PRICING_PLANS, type PricingPlan } from './pricingPlans';

export { PRICING_PLANS, HOSTING_PLANS } from './pricingPlans';
export type { PricingPlan } from './pricingPlans';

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
