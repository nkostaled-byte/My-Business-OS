import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'motion/react';
import { BookOpen, ArrowRight } from 'lucide-react';

export const ResourcesPage: React.FC = () => {
  return (
    <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Resources & Guides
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
        <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto">
          <BookOpen className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Guides are in preparation
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          We are preparing walkthroughs for bookings, point of sale, inventory, invoicing and your
          website. Until they are published, our team can answer any of these questions directly.
        </p>
        <NavLink
          to="/contact"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-xs font-bold text-white shadow-md transition-colors hover:bg-indigo-500"
        >
          Talk to us
          <ArrowRight className="w-4 h-4" />
        </NavLink>
      </motion.div>
    </div>
  );
};
