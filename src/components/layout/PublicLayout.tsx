import React from 'react';
import { Outlet } from 'react-router-dom';
import { PublicHeader } from './PublicHeader';
import { PublicFooter } from './PublicFooter';
import { CookiesBanner } from './CookiesBanner';

export const PublicLayout: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-canvas text-ink font-sans transition-colors overflow-x-hidden flex flex-col justify-between">
      <a
        href="#public-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-900 focus:shadow-lg dark:focus:bg-slate-900 dark:focus:text-white"
      >
        Skip to content
      </a>
      <div aria-hidden="true" className="public-grain pointer-events-none fixed inset-0 z-[45]" />
      <div className="relative z-10">
        <PublicHeader />
        <main id="public-main" tabIndex={-1}>
          <Outlet />
        </main>
      </div>
      <PublicFooter />
      <CookiesBanner />
    </div>
  );
};
