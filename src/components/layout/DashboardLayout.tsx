import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sidebar, STAFF_RESTRICTED_PATHS } from './Sidebar';
import { Header } from './Header';
import { ToastProvider } from '../../context/ToastContext';
import { FloatingActionButton } from '../common/FloatingActionButton';
import { UpgradeRequired } from '../common/UpgradeRequired';
import { ErrorBoundary } from '../common/ErrorBoundary';
import { AppBackdrop } from '../common/AppBackdrop';
import { AIChat } from '../common/AIChat';
import { useData } from '../../context/DataContext';
import { canAccessPage, getPageRequirement } from '../../config/plans';

export const DashboardLayout: React.FC<{ role?: 'owner' | 'admin' | 'staff' | null }> = ({ role }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { plan, hostingPlan } = useData();

  // Lock background scroll and allow Escape to dismiss the mobile drawer.
  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  // Staff cannot access admin/settings areas — bounce them back to Overview
  if (role === 'staff' && STAFF_RESTRICTED_PATHS.includes(location.pathname)) {
    return <Navigate to="/app" replace />;
  }

  // Pages that must ALWAYS be accessible (so users can always reach Billing
  // to subscribe, Settings to manage the account, and the Overview dashboard).
  const ALWAYS_OPEN = ['/app', '/app/billing', '/app/settings'];

  // Feature locked by subscription or hosting plan — show upgrade prompt instead
  const required = getPageRequirement(location.pathname);
  const locked =
    !ALWAYS_OPEN.includes(location.pathname) &&
    !canAccessPage(location.pathname, plan, hostingPlan);
  const content = locked ? (
    <UpgradeRequired requiredPlan={required.plan} requiredHosting={required.hosting} />
  ) : (
    <Outlet />
  );

  return (
    <ToastProvider>
      <div className="relative min-h-screen min-h-dvh bg-[#f7f8fa] dark:bg-[#0a0c0f] text-slate-900 dark:text-slate-100 transition-colors font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-900 focus:shadow-lg dark:focus:bg-slate-900 dark:focus:text-white"
        >
          Skip to content
        </a>
        <AppBackdrop />
        <Sidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} role={role} />
        
        <div className="relative z-10 lg:pl-64 flex flex-col min-h-screen min-h-dvh">
          <Header onOpenMobileMenu={() => setMobileOpen(true)} />
          
          <main
            id="main-content"
            tabIndex={-1}
            className="flex-1 pt-[max(5rem,calc(env(safe-area-inset-top,0px)+4rem))] sm:pt-16 lg:pt-24 px-3 sm:px-6 lg:px-8 pb-24 sm:pb-8 max-w-7xl w-full mx-auto overflow-x-hidden"
          >
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.12 }}
            >
              <ErrorBoundary key={location.pathname}>{content}</ErrorBoundary>
            </motion.div>
          </main>

          {/* FAB + AI launcher live in the same stacking context as page
              content so open modals (z-50) correctly cover them (z-40). */}
          {!locked && <FloatingActionButton />}
          {!locked && <AIChat />}
        </div>
      </div>
    </ToastProvider>
  );
};

