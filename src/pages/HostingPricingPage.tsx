import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Check, Globe2, Lock, Mail, ShieldCheck, Store, Truck } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { HOSTING_PLANS, type PricingPlan } from '../data/pricingData';
import { api, getStoredToken } from '../lib/api-client';

const essentials = [
  { icon: Globe2, label: 'Website hosting & publishing' },
  { icon: ShieldCheck, label: 'SSL certificate / HTTPS' },
  { icon: Lock, label: 'Custom domain connection' },
  { icon: Mail, label: 'Email support' },
];

export const HostingPricingPage: React.FC = () => {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [checkoutLoading, setCheckoutLoading] = useState<string | null>(null);

  const handleCheckout = async (plan: PricingPlan) => {
    if (!getStoredToken()) {
      addToast({
        title: 'Sign in required',
        message: 'Create a free account to order hosting. No dashboard subscription is needed.',
        type: 'info',
      });
      navigate('/login');
      return;
    }

    setCheckoutLoading(plan.id);
    try {
      const res = await api.createCheckout(plan.id, 'monthly', 'hosting');
      if (res.success && res.data?.authorization_url) {
        window.location.href = res.data.authorization_url;
      } else {
        addToast({
          title: 'Checkout failed',
          message: res.error || 'Could not start checkout.',
          type: 'error',
        });
      }
    } finally {
      setCheckoutLoading(null);
    }
  };

  return (
    <div className="py-12 sm:py-16 selection:bg-emerald-100 selection:text-emerald-900 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-200/40 via-teal-100/20 dark:from-emerald-900/20 dark:via-teal-900/10 to-transparent blur-3xl opacity-70 -z-10" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.1]"
          >
            Website hosting,{' '}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-500 bg-clip-text text-transparent">
              separate from your dashboard
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed"
          >
            Hosting is a standalone monthly product. You do not need a Business OS
            subscription to host a website, manage a gallery, or run an online store.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-sm text-slate-500 dark:text-slate-400"
          >
            Need business management tools too?{' '}
            <button
              type="button"
              onClick={() => navigate('/pricing')}
              className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              See dashboard pricing
            </button>
            .
          </motion.p>
        </div>

        <div className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <span className="inline-flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            Basic &amp; Pro: standard websites
          </span>
          <span className="inline-flex items-center gap-2">
            <Store className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            E-commerce: online-only selling
          </span>
          <span className="inline-flex items-center gap-2">
            <Truck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            E-commerce Pro: online + physical store
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
          {HOSTING_PLANS.map((plan) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className={`rounded-[26px] p-5 sm:p-6 border flex flex-col justify-between relative ${
                plan.isPopular
                  ? 'border-2 border-emerald-500 glass-panel shadow-2xl shadow-emerald-500/10'
                  : plan.isBestValue
                    ? 'border-2 border-sky-500/70 glass-panel shadow-xl shadow-sky-500/10'
                    : 'glass-panel'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-extrabold tracking-wider uppercase bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 shadow-sm whitespace-nowrap">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mt-1">
                  {plan.name}
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 min-h-[30px]">
                  {plan.tagline}
                </p>
                {plan.audience && (
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                    {plan.audience}
                  </p>
                )}

                <div className="my-5">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                      R{plan.monthlyPrice}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">/month</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-0.5">{plan.monthlyBillingText}</p>
                </div>

                <div className="w-full h-px bg-slate-100 dark:bg-slate-800 my-4" />

                {plan.includedFromPrevious && (
                  <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 block mb-2">
                    {plan.includedFromPrevious}
                  </span>
                )}

                <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300 font-medium mb-6">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                  {typeof plan.storageGb === 'number' && (
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{plan.storageGb} GB storage</span>
                    </li>
                  )}
                </ul>
              </div>

              <div>
                <button
                  type="button"
                  disabled={checkoutLoading !== null}
                  onClick={() => handleCheckout(plan)}
                  className={`w-full min-h-11 py-3 rounded-xl text-xs font-bold transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-wait ${
                    plan.isPopular
                      ? 'text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500'
                      : 'text-emerald-700 dark:text-emerald-300 border-2 border-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
                  }`}
                >
                  {checkoutLoading === plan.id ? 'Starting…' : `Choose ${plan.name}`}
                </button>
                <p className="text-[10px] text-slate-400 text-center mt-2">
                  Billed monthly · Cancel anytime
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
              Every hosting plan includes
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Core essentials included with every hosting plan.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {essentials.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 px-4 py-3"
              >
                <item.icon className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
