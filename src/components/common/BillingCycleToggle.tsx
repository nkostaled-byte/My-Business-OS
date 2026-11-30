import React, { useId } from 'react';
import { motion } from 'motion/react';

interface BillingCycleToggleProps {
  yearly: boolean;
  onChange: (yearly: boolean) => void;
  className?: string;
}

/** Shared Monthly / Yearly control so every plan surface matches. */
export const BillingCycleToggle: React.FC<BillingCycleToggleProps> = ({
  yearly,
  onChange,
  className = '',
}) => {
  const pillId = `billing-cycle-${useId().replace(/:/g, '')}`;

  const optionClass = (active: boolean) =>
    `relative px-4 sm:px-5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
      active
        ? 'text-slate-900 dark:text-white'
        : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
    }`;

  return (
    <div
      role="group"
      aria-label="Billing cycle"
      className={`inline-flex items-center gap-1 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-inner ${className}`}
    >
      <button
        type="button"
        aria-pressed={!yearly}
        onClick={() => onChange(false)}
        className={optionClass(!yearly)}
      >
        {!yearly && (
          <motion.span
            layoutId={pillId}
            aria-hidden="true"
            className="absolute inset-0 rounded-xl bg-white dark:bg-slate-600 shadow-sm"
            transition={{ type: 'spring', stiffness: 500, damping: 35 }}
          />
        )}
        <span className="relative z-10">Monthly</span>
      </button>

      <button
        type="button"
        aria-pressed={yearly}
        onClick={() => onChange(true)}
        className={optionClass(yearly)}
      >
        {yearly && (
          <motion.span
            layoutId={pillId}
            aria-hidden="true"
            className="absolute inset-0 rounded-xl bg-white dark:bg-slate-600 shadow-sm"
            transition={{ type: 'spring', stiffness: 500, damping: 35 }}
          />
        )}
        <span className="relative z-10">Yearly</span>
        <span
          className={`relative z-10 ml-1.5 text-[10px] font-extrabold uppercase tracking-wide ${
            yearly ? 'text-indigo-600 dark:text-indigo-300' : 'text-indigo-600/70 dark:text-indigo-400'
          }`}
        >
          Save 20%
        </span>
      </button>
    </div>
  );
};
