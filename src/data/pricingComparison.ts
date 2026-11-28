export interface PricingComparisonRow {
  feature: string;
  free: boolean;
  starter: boolean;
  growth: boolean;
  business: boolean;
  professional: boolean;
}

export const PRICING_COMPARISON_ROWS: PricingComparisonRow[] = [
  { feature: 'Orders', free: true, starter: true, growth: true, business: true, professional: true },
  { feature: 'Customers (CRM)', free: true, starter: true, growth: true, business: true, professional: true },
  { feature: 'Bookings & Appointments', free: true, starter: true, growth: true, business: true, professional: true },
  { feature: 'Overview Dashboard', free: true, starter: true, growth: true, business: true, professional: true },
  { feature: 'Basic Analytics', free: true, starter: true, growth: true, business: true, professional: true },
  { feature: 'AI Image Studio (tier-based daily quota)', free: true, starter: true, growth: true, business: true, professional: true },
  { feature: 'Products & Services Catalog', free: false, starter: true, growth: true, business: true, professional: true },
  { feature: 'POS', free: false, starter: true, growth: true, business: true, professional: true },
  { feature: 'Contact Forms', free: false, starter: true, growth: true, business: true, professional: true },
  { feature: 'Online Bookings & E-Commerce', free: false, starter: false, growth: true, business: true, professional: true },
  { feature: 'Website Manager & Custom Branding', free: false, starter: false, growth: true, business: true, professional: true },
  { feature: 'Gallery & Reviews', free: false, starter: false, growth: true, business: true, professional: true },
  { feature: 'Reports & Exports', free: false, starter: false, growth: true, business: true, professional: true },
  { feature: 'Automated Order & Booking Emails', free: false, starter: false, growth: true, business: true, professional: true },
  { feature: 'Team Members & Staff Access', free: false, starter: false, growth: false, business: true, professional: true },
  { feature: 'Invoices & PDFs', free: false, starter: false, growth: false, business: true, professional: true },
  { feature: 'Lead Generation & CRM', free: false, starter: false, growth: false, business: true, professional: true },
  { feature: 'Inventory Tracking', free: false, starter: false, growth: false, business: true, professional: true },
  { feature: 'Order Shipping Status & Customer Tracking', free: false, starter: false, growth: false, business: false, professional: true },
  { feature: 'Advanced Analytics', free: false, starter: false, growth: false, business: false, professional: true },
  { feature: 'Priority Support', free: false, starter: false, growth: false, business: false, professional: true },
  { feature: 'Dedicated Onboarding', free: false, starter: false, growth: false, business: false, professional: true },
];
