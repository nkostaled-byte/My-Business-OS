import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'motion/react';
export const ResourcesPage: React.FC = () => {
  return (
    <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="font-display text-[44px] sm:text-6xl font-normal text-slate-900 dark:text-white tracking-[-0.02em] leading-[0.95]">
          Resources &amp; Guides
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
          Practical walkthroughs for running your business on My Business OS.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="glass-panel max-w-3xl mx-auto rounded-3xl p-8 sm:p-10 text-center space-y-5"
      >
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Guides are in preparation
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          We are preparing walkthroughs for bookings, point of sale, inventory, invoicing and your
          website. Until they are published, our team can answer any of these questions directly.
        </p>
        <NavLink
          to="/contact"
          className="inline-flex items-center rounded-xl bg-brand-700 px-5 py-3 text-xs font-bold text-white shadow-md transition-colors hover:bg-brand-600"
        >
          Talk to us
        </NavLink>
      </motion.div>
    </div>
  );
};
