/** Public FAQs shared by the pricing and contact pages and AI-readable content. */

export interface PublicFaq {
  q: string;
  a: string;
}

export const PRICING_FAQS: PublicFaq[] = [
  {
    q: 'How does billing work?',
    a: 'Billing is straightforward and transparent. Choose between flexible monthly or discounted annual subscription plans. Payments are processed securely through Paystack, and every plan includes full access to core OS capabilities with zero hidden setup fees.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes, absolutely. You can upgrade, downgrade, or cancel your subscription at any time from the Billing page in your dashboard. Cancelling stops future renewals, and you keep access until the end of your current billing period.',
  },
  {
    q: 'Can I upgrade later?',
    a: 'Yes! As your business grows, you can switch plans anytime from the Billing page. Upgrading starts your new subscription right away, and you keep access for the rest of your current billing period.',
  },
  {
    q: 'Can I have multiple businesses?',
    a: 'Each account is scoped to a single business workspace. If you run more than one business, you can create a separate account for each.',
  },
  {
    q: 'Do you offer annual billing?',
    a: 'Yes! Choosing annual billing unlocks an automatic 20% discount across all dashboard plans. Hosting plans are billed monthly. Use the billing toggle at the top of the dashboard pricing page to view annual savings.',
  },
];

export const CONTACT_FAQS: PublicFaq[] = [
  {
    q: 'How long does a website take to launch?',
    a: 'Your website is built from your dashboard content. You can customise your branding, services and products, then publish when you are ready.',
  },
  {
    q: 'Can I migrate my current website?',
    a: 'Our team can help move your domain, customer records and product catalogue. Contact us with your current setup and we will confirm what is involved.',
  },
  {
    q: 'Do you offer secure hosting?',
    a: 'Hosted sites use SSL certificates and global edge delivery. Contact us if you need details about the current hosting configuration.',
  },
  {
    q: 'Do you build custom software features?',
    a: 'Contact us to discuss custom setup, data migration or integrations for your business. We will confirm what is possible for your workflow.',
  },
];
