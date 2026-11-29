import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  ShoppingBag,
  CalendarDays,
  CreditCard,
  Package,
  Boxes,
  UsersRound,
  ReceiptText,
  UserRoundCog,
  ChartNoAxesCombined,
  ArrowRight,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PRODUCT_FEATURES, type FeatureIcon } from '../data/features';

const FEATURE_ICONS: Record<FeatureIcon, typeof ShoppingBag> = {
  'shopping-bag': ShoppingBag,
  'credit-card': CreditCard,
  calendar: CalendarDays,
  package: Package,
  boxes: Boxes,
  receipt: ReceiptText,
  users: UsersRound,
  'user-cog': UserRoundCog,
  chart: ChartNoAxesCombined,
};

export const FeaturesPage: React.FC = () => {
  const features = PRODUCT_FEATURES;

  return (
    <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Everything you need to run bookings, POS, orders and inventory
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
          A single unified platform replacing 5+ separate software subscriptions with automated efficiency.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feat, idx) => {
          const Icon = FEATURE_ICONS[feat.icon];
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-8 rounded-3xl hover:border-indigo-400/50 transition-[color,background-color,border-color,box-shadow,transform,opacity] group"
            >
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {feat.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {feat.description}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* CTA */}
      <div className="rounded-3xl bg-indigo-600 text-white p-10 text-center space-y-6 shadow-xl">
        <h2 className="text-3xl font-extrabold">Ready to explore My Business OS?</h2>
        <p className="text-indigo-100 max-w-xl mx-auto">
          Pick a plan that fits your business and start running today. No hidden fees.
        </p>
        <NavLink
          to="/pricing"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-indigo-900 font-bold hover:bg-indigo-50 transition-colors shadow-md"
        >
          <span>View Plans & Pricing</span>
          <ArrowRight className="w-4 h-4" />
        </NavLink>
      </div>
    </div>
  );
};
