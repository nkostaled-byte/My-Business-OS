import React from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight } from '../components/icons';
import { motion } from 'motion/react';
import { PRODUCT_FEATURES } from '../data/features';

export const FeaturesPage: React.FC = () => {
  const features = PRODUCT_FEATURES;

  return (
    <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="font-display text-[44px] sm:text-6xl font-normal text-slate-900 dark:text-white tracking-[-0.02em] leading-[0.95]">
          Everything you need to run your business{' '}
          <em className="italic text-brand-600 dark:text-brand-400">in one workspace.</em>
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
          One connected platform for bookings, point of sale, orders, inventory, invoicing and customer records.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-panel p-8 rounded-3xl hover:border-brand-400/50 transition-[color,background-color,border-color,box-shadow,transform,opacity] group"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px flex-1 bg-brand-900/10 dark:bg-white/10" />
              <span className="text-[11px] font-bold tracking-[0.18em] text-brand-600 dark:text-brand-400">
                {String(idx + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              {feat.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {feat.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <div className="rounded-3xl bg-brand-700 text-white p-10 text-center space-y-6 shadow-xl">
        <h2 className="font-display text-4xl sm:text-5xl font-normal leading-none tracking-[-0.02em]">Ready to explore My Business OS?</h2>
        <p className="text-brand-100 max-w-xl mx-auto">
          Pick a plan that fits your business and start running today. No hidden fees.
        </p>
        <NavLink
          to="/pricing"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-brand-900 font-bold hover:bg-brand-50 transition-colors shadow-md"
        >
          <span>View Plans & Pricing</span>
          <ArrowRight className="w-4 h-4" />
        </NavLink>
      </div>
    </div>
  );
};
