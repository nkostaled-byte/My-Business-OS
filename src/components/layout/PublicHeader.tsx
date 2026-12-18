import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { MY_BUSINESS_OS_ICON } from '../../constants';
import { Sun, Moon, Monitor, Menu, X, ArrowRight } from '../icons';

export const PublicHeader: React.FC = () => {
  const { theme, cycleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navItems = [
    { name: 'Features', path: '/features' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Hosting', path: '/hosting' },
    { name: 'Resources', path: '/resources' },
    { name: 'Company', path: '/company' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#fbf5ec]/80 shadow-[0_10px_28px_-24px_rgba(68,38,12,0.45)] backdrop-blur-xl dark:bg-[#0b0908]/75'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        {/* Logo */}
        <NavLink to="/" className="flex min-w-0 items-center gap-2.5">
          <img src={MY_BUSINESS_OS_ICON} alt="" className="h-8 w-8 shrink-0 object-contain sm:h-9 sm:w-9" />
          <span className="truncate text-[16px] font-extrabold leading-none tracking-tight text-slate-900 dark:text-slate-100 sm:text-[17px]">
            My Business <span className="text-brand-500">OS</span>
          </span>
        </NavLink>

        {/* Center Nav Links */}
        <nav
          aria-label="Main"
          className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-slate-600 dark:text-slate-300"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `relative py-1.5 transition-colors ${
                  isActive
                    ? 'font-semibold text-slate-900 dark:text-white'
                    : 'hover:text-slate-900 dark:hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.name}</span>
                  {isActive && (
                    <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-brand-500" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={cycleTheme}
            aria-label={`Theme: ${theme}. Switch theme`}
            title={`Theme: ${theme}`}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-brand-900/10 bg-white/60 text-slate-700 backdrop-blur transition-[background-color,transform] hover:bg-white active:scale-[0.94] dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:bg-white/10"
          >
            {theme === 'dark' ? (
              <Moon className="h-4 w-4" />
            ) : theme === 'system' ? (
              <Monitor className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>

          <NavLink
            to="/login"
            className="hidden md:inline-flex min-h-9 items-center rounded-lg px-2.5 text-xs sm:text-[13px] font-semibold text-slate-700 transition-colors hover:text-brand-600 dark:text-slate-200 dark:hover:text-brand-400"
          >
            Sign in
          </NavLink>

          <NavLink
            to="/login"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-white/85 px-4 py-2.5 text-xs font-bold text-slate-900 shadow-[0_10px_24px_-16px_rgba(68,38,12,0.45)] ring-1 ring-brand-900/10 backdrop-blur transition-[background-color,transform] hover:bg-white active:scale-[0.97] dark:bg-white/10 dark:text-white dark:ring-white/10 dark:hover:bg-white/15 sm:text-[13px]"
          >
            Get started
            <ArrowRight className="h-3.5 w-3.5" />
          </NavLink>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="public-mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-white/60 dark:text-slate-300 dark:hover:bg-white/10 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mx-auto max-w-6xl px-4 pb-4 sm:px-6 lg:px-8">
          <nav
            id="public-mobile-nav"
            aria-label="Mobile navigation"
            className="lg:hidden rounded-[28px] glass-strong p-3 shadow-[0_24px_48px_-24px_rgba(68,38,12,0.4)]"
          >
            <div className="space-y-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-11 items-center rounded-2xl px-4 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300'
                        : 'text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/5'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-200/60 dark:border-white/10 pt-3">
                <NavLink
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 items-center justify-center rounded-xl border border-slate-300/70 dark:border-white/15 px-4 text-sm font-bold text-slate-900 dark:text-white"
                >
                  Sign in
                </NavLink>
                <NavLink
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 text-sm font-bold text-white dark:bg-white dark:text-slate-900"
                >
                  Start free
                  <ArrowRight className="h-4 w-4" />
                </NavLink>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
