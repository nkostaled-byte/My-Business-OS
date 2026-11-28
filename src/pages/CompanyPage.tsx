import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'motion/react';
import { Building2, ShieldCheck, Heart, Award, ArrowRight } from 'lucide-react';

export const CompanyPage: React.FC = () => {
  return (
    <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Empowering modern business operations
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          My Business OS was built with a simple mission: eliminate software fragmentation and equip growing businesses with enterprise-grade operational tools at an affordable price.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel p-8 rounded-3xl"
        >
          <ShieldCheck className="w-10 h-10 text-indigo-600 mb-4" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Security & Reliability</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Encrypted data storage, 99.9% uptime SLA, and automated daily backups for peace of mind.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel p-8 rounded-3xl"
        >
          <Heart className="w-10 h-10 text-indigo-600 mb-4" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Customer First</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Dedicated customer support team ready to assist with onboardings, training, and custom setups.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel p-8 rounded-3xl"
        >
          <Award className="w-10 h-10 text-indigo-600 mb-4" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Constant Innovation</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Bi-weekly feature updates driven by user feedback and business requirements.
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="glass-panel rounded-3xl p-8 sm:p-10">
          <div className="flex items-center gap-3">
            <Building2 className="w-6 h-6 text-indigo-600" />
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Built by My Grafix Media
            </h2>
          </div>
          <div className="mt-4 space-y-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            <p>
              My Business OS is built in Cape Town by My Grafix Media, a design, development and
              automation studio. We built it after seeing growing businesses run bookings, sales,
              stock and customer records across disconnected tools.
            </p>
            <p>
              The platform brings the daily operating work — bookings, point of sale, orders,
              inventory, invoicing, customers and reporting — into one workspace, so teams stop
              re-entering the same information and can see what is happening in the business.
            </p>
            <p>
              It is built for service and product businesses of every size, from solo operators to
              growing teams that need enterprise-grade tools without enterprise overhead.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-sm font-bold">
            <NavLink
              to="/features"
              className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
            >
              Explore features <ArrowRight className="w-3.5 h-3.5" />
            </NavLink>
            <NavLink
              to="/pricing"
              className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
            >
              See pricing <ArrowRight className="w-3.5 h-3.5" />
            </NavLink>
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-8 sm:p-10">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Where we work</h2>
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Our studio is at 124 Long Street, Cape Town City Centre, South Africa. We support
            businesses across South Africa and work with teams remotely.
          </p>
          <ul className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            <li>
              <span className="font-semibold text-slate-900 dark:text-slate-200">
                Data protection:
              </span>{' '}
              POPIA-aligned handling of business and customer information. Read our{' '}
              <NavLink
                to="/security"
                className="font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
              >
                security page
              </NavLink>
              .
            </li>
            <li>
              <span className="font-semibold text-slate-900 dark:text-slate-200">Support:</span>{' '}
              onboarding, training and custom setup for your team.{' '}
              <NavLink
                to="/contact"
                className="font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
              >
                Contact us
              </NavLink>
              .
            </li>
            <li>
              <span className="font-semibold text-slate-900 dark:text-slate-200">
                Product updates:
              </span>{' '}
              regular releases driven by customer feedback and business requirements.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
