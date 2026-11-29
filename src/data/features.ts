/** Public feature catalogue shared by the features page and AI-readable content. */

export type FeatureIcon =
  | 'shopping-bag'
  | 'credit-card'
  | 'calendar'
  | 'package'
  | 'boxes'
  | 'receipt'
  | 'users'
  | 'user-cog'
  | 'chart';

export interface ProductFeature {
  icon: FeatureIcon;
  title: string;
  description: string;
}

export const PRODUCT_FEATURES: ProductFeature[] = [
  {
    icon: 'shopping-bag',
    title: 'E-Commerce & Online Store',
    description:
      'Sell your products online through a website built and linked to your dashboard, with orders flowing straight into your business workspace.',
  },
  {
    icon: 'credit-card',
    title: 'Point of Sale (POS)',
    description:
      'Run in-person sales at the register with products and services, apply discounts, print thermal receipts, and keep a complete order and payment history.',
  },
  {
    icon: 'calendar',
    title: 'Online Bookings & Appointments',
    description:
      'Let clients book services through your website, then manage appointments in calendar and list views, assign staff, and track every status.',
  },
  {
    icon: 'package',
    title: 'Order Management & Fulfillment',
    description:
      'Track orders from your online store and register, update status workflows, and manage fulfillment and payment history from one dashboard.',
  },
  {
    icon: 'boxes',
    title: 'Inventory Tracking',
    description:
      'Monitor stock levels, set reorder thresholds and unit costs, and get low-stock alerts, with quantities kept in sync as orders come in.',
  },
  {
    icon: 'receipt',
    title: 'Invoicing with PDFs',
    description:
      'Create invoices with line items, tax, and due dates, then download branded PDFs and email them straight to clients.',
  },
  {
    icon: 'users',
    title: 'Customers & CRM',
    description:
      'Keep a central customer list with contact details, last visit, and notes so you can stay on top of repeat business.',
  },
  {
    icon: 'user-cog',
    title: 'Staff & Team Access',
    description:
      'Manage team members with roles and specialties, and invite staff with role-based dashboard access and clear permission limits.',
  },
  {
    icon: 'chart',
    title: 'Analytics & Reports',
    description:
      'Track revenue, orders, bookings, and customers at a glance, with trend charts, top products, and exportable reports.',
  },
];
