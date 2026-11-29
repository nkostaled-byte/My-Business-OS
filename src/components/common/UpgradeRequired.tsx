import React from 'react';
import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { HOSTING_NAMES, PLAN_NAMES } from '../../config/plans';

interface UpgradeRequiredProps {
  requiredPlan?: string | null;
  requiredHosting?: string | null;
}

export const UpgradeRequired: React.FC<UpgradeRequiredProps> = ({
  requiredPlan,
  requiredHosting,
}) => {
  const { plan, hostingPlanName } = useData();
  const requiredName =
    [requiredPlan ? PLAN_NAMES[requiredPlan] || requiredPlan : null,
     requiredHosting ? HOSTING_NAMES[requiredHosting] || requiredHosting : null]
      .filter(Boolean)
      .join(' or ') || 'a higher plan';

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="max-w-md w-full text-center px-4">
        <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center">
          <Lock className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
        </div>
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
          This feature requires {requiredName}
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          You're currently on the{' '}
          <span className="font-semibold text-slate-700 dark:text-slate-200">
            {PLAN_NAMES[plan] || 'Free'}
          </span>{' '}
          plan
          {hostingPlanName ? (
            <>
              {' '}
              with{' '}
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                {hostingPlanName}
              </span>
            </>
          ) : null}
          . Add {requiredName} to unlock it.
        </p>
        <Link
          to="/app/billing"
          className="mt-6 inline-block px-6 py-3 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-500/20 transition-[color,background-color,border-color,box-shadow,transform,opacity] cursor-pointer"
        >
          View Plans &amp; Upgrade
        </Link>
      </div>
    </div>
  );
};
