import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

export const CookiesBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem('grafix_cookies_dismissed');
    if (!dismissed) {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('grafix_cookies_dismissed', 'true');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-6 sm:max-w-md z-50 animate-in slide-in-from-bottom-4 duration-300"
    >
      <div className="glass-strong max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-2xl p-4 sm:p-5 shadow-2xl border border-slate-200 dark:border-slate-700">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1.5">
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">Cookies & Privacy</h4>
            <p className="hidden sm:block text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              We use cookies to enhance your experience, analyze site traffic, and personalize content. By continuing to use this site, you consent to our use of cookies.
            </p>
          </div>
          <button
            type="button"
            onClick={handleAccept}
            aria-label="Dismiss cookie notice"
            className="min-h-11 min-w-11 rounded-lg text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="mx-auto w-4 h-4" />
          </button>
        </div>
        <div className="flex items-center gap-2 mt-4">
          <button
            type="button"
            onClick={handleAccept}
            className="min-h-11 flex-1 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors cursor-pointer"
          >
            Accept All
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="min-h-11 flex-1 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
          >
            Necessary Only
          </button>
        </div>
      </div>
    </div>
  );
};
