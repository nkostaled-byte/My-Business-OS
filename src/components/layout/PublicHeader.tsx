import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { MY_BUSINESS_OS_ICON } from '../../constants';
import { Sun, Moon, Menu, X } from 'lucide-react';

const PLATFORM_NAME = 'My Business OS';

export const PublicHeader: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { name: 'Features', path: '/features' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Hosting', path: '/hosting' },
    { name: 'Resources', path: '/resources' },
    { name: 'Company', path: '/company' },
  ];

  return (
    <header className="sticky top-0 z-50 glass-nav transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2">
        {/* Logo */}
        <NavLink to="/" className="flex min-w-0 items-center gap-2 sm:gap-3 group">
          <div className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center shrink-0">
            <img src={MY_BUSINESS_OS_ICON} alt={PLATFORM_NAME} className="w-full h-full object-contain" />
          </div>
          <div className="min-w-0">
            <span className="text-base sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 block leading-none truncate">
              My Business <span className="text-[#0077B5] dark:text-[#00ADF8]">OS</span>
            </span>
            <span className="hidden sm:block text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 tracking-wider uppercase">
              Enterprise Suite
            </span>
          </div>
        </NavLink>

        {/* Center Nav Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `relative py-1 transition-colors hover:text-indigo-600 dark:hover:text-indigo-400 font-semibold ${
                  isActive
                    ? 'text-indigo-600 dark:text-indigo-400 font-bold'
                    : 'text-slate-600 dark:text-slate-300'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.name}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400 shadow-xs shadow-indigo-500" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-4">
          <button
            onClick={toggleTheme}
            role="switch"
            aria-checked={theme === 'dark'}
            aria-label="Toggle dark mode"
            className="relative h-11 w-16 shrink-0 cursor-pointer rounded-full focus:outline-hidden focus-visible:ring-2 focus-visible:ring-indigo-500/50 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-1/2 h-8 -translate-y-1/2 rounded-full bg-slate-200 transition-colors duration-200 dark:bg-slate-700"
            />
            <span
              className={`absolute left-1 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm transition-transform duration-200 ${
                theme === 'dark' ? 'translate-x-8' : 'translate-x-0'
              }`}
            >
              {theme === 'dark' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            </span>
          </button>

          <NavLink
            to="/login"
            className="inline-flex min-h-11 items-center text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-indigo-600 transition-colors px-1 sm:px-2 whitespace-nowrap"
          >
            Sign in
          </NavLink>

          <NavLink
            to="/login"
            className="hidden sm:inline-flex items-center px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-500/20 active:scale-[0.98] transition-[color,background-color,border-color,box-shadow,transform,opacity] cursor-pointer"
          >
            Get Started
          </NavLink>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="public-mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="public-mobile-nav"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-slate-200/60 dark:border-slate-800 glass-strong px-4 py-3"
        >
          <div className="space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
            <NavLink
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-11 items-center justify-center rounded-xl bg-indigo-600 px-4 text-sm font-bold text-white hover:bg-indigo-500"
            >
              Get Started
            </NavLink>
          </div>
        </nav>
      )}
    </header>
  );
};
