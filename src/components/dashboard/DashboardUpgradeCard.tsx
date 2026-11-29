import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PRICING_PLANS } from '../../data/pricingData';
import { Zap, ArrowRight } from 'lucide-react';
import { UpgradeModal } from '../modals/UpgradeModal';
import { useData } from '../../context/DataContext';
import { PLAN_NAMES, getPlanTier, getEntitlementTier } from '../../config/plans';

export const DashboardUpgradeCard: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { plan, hostingPlan } = useData();
  const entitlementTier = getEntitlementTier(plan, hostingPlan);

  const currentPlan = PRICING_PLANS.find((p) => p.id === plan) || PRICING_PLANS[0];
  const currentName = PLAN_NAMES[plan] || currentPlan.name;
  const nextPlan = PRICING_PLANS.find((p) => getPlanTier(p.id) > entitlementTier);

  if (!nextPlan) return null;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-500 text-white p-6 sm:p-8 shadow-panel relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 border border-white/10"
      >
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-white/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-1.5 text-indigo-100 text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>Upgrade recommendation</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
            Unlock {nextPlan.name} capabilities
          </h3>
          <p className="text-xs sm:text-sm text-indigo-100 max-w-xl leading-relaxed">
            You are currently on the <strong className="text-white">{currentName}</strong> plan.
            Upgrade to <strong className="text-white">{nextPlan.name}</strong> (R
            {nextPlan.monthlyPrice}/mo) to unlock {nextPlan.features.slice(0, 3).join(', ')}, and
            more.
          </p>
        </div>

        <div className="flex items-center gap-3 relative z-10 shrink-0">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-xs sm:text-sm font-semibold text-indigo-700 bg-white hover:bg-indigo-50 transition-colors cursor-pointer"
          >
            <span>Upgrade (R{nextPlan.monthlyPrice}/mo)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>

      <UpgradeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        currentPlanName={currentName}
      />
    </>
  );
};
