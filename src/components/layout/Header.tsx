import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Bell,
  Sun,
  Moon,
  ChevronDown,
  Menu,
  Settings2,
  LogOut,
  Globe2,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useData } from '../../context/DataContext';
import { useNotifications } from '../../context/NotificationContext';
import { signOut } from '../../lib/auth-client';

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

interface SearchResult {
  result_type:
    | 'customer'
    | 'product'
    | 'submission'
    | 'invoice'
    | 'booking'
    | 'order'
    | 'service'
    | 'staff'
    | 'gallery'
    | 'review';
  id: string;
  title: string;
  subtitle: string;
  score?: number;
}

const SEARCH_LIMIT = 12;

const NOTIFICATION_ROUTES: Record<string, string> = {
  order: '/app/orders',
  booking: '/app/bookings',
  booking_cancelled: '/app/bookings',
  invoice: '/app/invoices',
  invoice_paid: '/app/invoices',
  form: '/app/forms',
  customer: '/app/customers',
};

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu }) => {
  const { theme, toggleTheme } = useTheme();
  const { 
    profileName, 
    profileEmail, 
    profileAvatar, 
    products,
    services,
    customers,
    orders,
    bookings,
    invoices,
    forms,
    staff,
    gallery,
    reviews,
  } = useData();
  const { notifications, unreadCount, loading: notificationsLoading, markAsRead, markAllAsRead } = useNotifications();
  const navigate = useNavigate();
  const location = useLocation();

  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  
  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [searchTotal, setSearchTotal] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeResultIndex, setActiveResultIndex] = useState(-1);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const searchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close notifications on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notificationsOpen && notificationsRef.current && !notificationsRef.current.contains(e.target as Node)) {
        setNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [notificationsOpen]);

  // Close profile on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileOpen && profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [profileOpen]);

  // Global search with 300ms debounce
  const performSearch = useCallback((value: string) => {
    const query = value.trim().toLowerCase();
    if (query.length < 2) {
      setSearchResults([]);
      setSearchTotal(0);
      setSearchOpen(false);
      setActiveResultIndex(-1);
      return;
    }

    const results: SearchResult[] = [];
    const has = (field: string | null | undefined) =>
      (field || '').toLowerCase().includes(query);
    const add = (result: SearchResult) => {
      const title = (result.title || '').toLowerCase();
      result.score = title.startsWith(query) ? 3 : title.includes(query) ? 2 : 1;
      results.push(result);
    };

    products.forEach(p => {
      if (has(p.name) || has(p.sku) || has(p.category)) {
        add({
          result_type: 'product',
          id: p.id,
          title: p.name,
          subtitle: `SKU: ${p.sku} • Stock: ${p.stock}`,
        });
      }
    });

    services.forEach(s => {
      if (has(s.name) || has(s.category) || has(s.description)) {
        add({
          result_type: 'service',
          id: s.id,
          title: s.name,
          subtitle: s.category || 'Service',
        });
      }
    });

    customers.forEach(c => {
      if (has(c.name) || has(c.email) || has(c.phone)) {
        add({
          result_type: 'customer',
          id: c.id,
          title: c.name,
          subtitle: [c.email, c.phone].filter(Boolean).join(' • '),
        });
      }
    });

    orders.forEach(o => {
      if (has(o.orderNumber) || has(o.customerName) || has(o.customerEmail)) {
        add({
          result_type: 'order',
          id: o.id,
          title: o.orderNumber,
          subtitle: `${o.customerName || 'Customer'} • R${(o.totalAmount ?? 0).toLocaleString()}`,
        });
      }
    });

    bookings.forEach(b => {
      if (has(b.bookingCode) || has(b.clientName) || has(b.serviceName) || has(b.staffName)) {
        add({
          result_type: 'booking',
          id: b.id,
          title: b.bookingCode,
          subtitle: `${b.clientName || 'Client'} • ${b.serviceName || 'Booking'}`,
        });
      }
    });

    invoices.forEach(inv => {
      if (has(inv.invoiceNumber) || has(inv.clientName) || has(inv.clientEmail)) {
        add({
          result_type: 'invoice',
          id: inv.id,
          title: inv.invoiceNumber,
          subtitle: `${inv.clientName || 'Unknown'} • R${(inv.total ?? inv.amount ?? 0).toLocaleString()}`,
        });
      }
    });

    forms.forEach(f => {
      if (has(f.senderName) || has(f.formName) || has(f.senderEmail) || has(f.subject) || has(f.message)) {
        add({
          result_type: 'submission',
          id: f.id,
          title: f.senderName,
          subtitle: `${f.formName} • ${f.senderEmail}`,
        });
      }
    });

    staff.forEach(member => {
      if (has(member.name) || has(member.role) || has(member.email) || member.specialties?.some(has)) {
        add({
          result_type: 'staff',
          id: member.id,
          title: member.name,
          subtitle: member.role || 'Team member',
        });
      }
    });

    gallery.forEach(item => {
      if (has(item.title) || has(item.category)) {
        add({
          result_type: 'gallery',
          id: item.id,
          title: item.title,
          subtitle: item.category || 'Gallery image',
        });
      }
    });

    reviews.forEach(review => {
      if (has(review.customerName) || has(review.comment) || has(review.serviceOrProduct)) {
        add({
          result_type: 'review',
          id: review.id,
          title: review.customerName,
          subtitle: `${review.rating}★ ${review.serviceOrProduct || 'Review'}`.trim(),
        });
      }
    });

    results.sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
    setSearchResults(results.slice(0, SEARCH_LIMIT));
    setSearchTotal(results.length);
    setSearchOpen(true);
    setActiveResultIndex(-1);
  }, [products, services, customers, orders, bookings, invoices, forms, staff, gallery, reviews]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    if (value.trim().length < 2) {
      setSearchResults([]);
      setSearchTotal(0);
      setSearchOpen(false);
      setActiveResultIndex(-1);
    }
    searchTimeoutRef.current = setTimeout(() => {
      performSearch(value);
    }, 300);
  };

  const handleSearchResultClick = (result: SearchResult) => {
    setSearchOpen(false);
    setMobileSearchOpen(false);
    setSearchQuery('');
    setSearchResults([]);
    setSearchTotal(0);
    setActiveResultIndex(-1);
    const resourceMap: Record<string, string> = {
      customer: '/app/customers',
      product: '/app/products',
      submission: '/app/forms',
      invoice: '/app/invoices',
      booking: '/app/bookings',
      order: '/app/orders',
      service: '/app/services',
      staff: '/app/staff',
      gallery: '/app/gallery',
      review: '/app/reviews',
    };
    const path = resourceMap[result.result_type] || '/app';
    navigate(path);
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setSearchOpen(false);
      setMobileSearchOpen(false);
      e.currentTarget.blur();
      return;
    }
    if (!searchOpen || searchResults.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveResultIndex(index => (index + 1) % searchResults.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveResultIndex(index => (index <= 0 ? searchResults.length - 1 : index - 1));
    } else if (e.key === 'Enter' && activeResultIndex >= 0) {
      e.preventDefault();
      handleSearchResultClick(searchResults[activeResultIndex]);
    }
  };

  // Close search on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
        setMobileSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Clear the search overlay when navigating between dashboard pages.
  useEffect(() => {
    setSearchOpen(false);
    setMobileSearchOpen(false);
    setSearchQuery('');
    setSearchResults([]);
    setSearchTotal(0);
    setActiveResultIndex(-1);
  }, [location.pathname]);

  useEffect(() => () => {
    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
  }, []);

  const renderSearchDropdown = (idPrefix: string) => (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          id={`${idPrefix}-results`}
          role="listbox"
          aria-label="Search results"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15 }}
          className="absolute top-full left-0 right-0 mt-1 rounded-lg glass-strong py-1.5 z-50 max-h-72 overflow-y-auto shadow-lg"
        >
          {searchResults.length === 0 ? (
            <div role="status" className="px-3 py-3 text-xs text-slate-500 dark:text-slate-400 text-center">
              No results found
            </div>
          ) : (
            searchResults.map((result, index) => (
              <button
                id={`${idPrefix}-result-${result.result_type}-${result.id}`}
                key={`${result.result_type}-${result.id}`}
                role="option"
                aria-selected={index === activeResultIndex}
                onMouseEnter={() => setActiveResultIndex(index)}
                onClick={() => handleSearchResultClick(result)}
                className={`w-full text-left px-3 py-2.5 transition-colors cursor-pointer ${
                  index === activeResultIndex
                    ? 'bg-slate-100 dark:bg-slate-800'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <p className="text-xs font-medium text-slate-800 dark:text-slate-200 truncate">
                  {result.title}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                  <span className="capitalize">{result.result_type}</span> · {result.subtitle}
                </p>
              </button>
            ))
          )}
          {searchTotal > searchResults.length && (
            <div className="mt-1 border-t border-slate-100 dark:border-slate-800 px-3 py-2 text-[10px] text-slate-400">
              Showing {searchResults.length} of {searchTotal} matches
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );

  const handleLogout = async () => {
    await signOut();
    navigate('/login', { replace: true });
  };

  const handleNotificationClick = (n: { id: string; type: string }) => {
    setNotificationsOpen(false);
    markAsRead(n.id);
    const route = NOTIFICATION_ROUTES[n.type] || '/app';
    navigate(route);
  };

  return (
    <header className="fixed top-0 left-0 right-0 lg:left-64 z-30 glass-nav px-3 sm:px-6 py-2.5 sm:py-3 transition-colors border-b border-slate-200/60 dark:border-slate-800/60" style={{ paddingTop: 'max(0.625rem, env(safe-area-inset-top, 0px))' }}>
      <div className="relative max-w-7xl mx-auto" ref={searchRef}>
      <div className="flex items-center justify-between gap-4">
        {/* Left Side: Mobile Menu Button & Search */}
        <div className="flex items-center gap-2 sm:gap-3 flex-1 max-w-md">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              setSearchOpen(false);
              setMobileSearchOpen(false);
              onOpenMobileMenu();
            }}
            className="lg:hidden min-h-11 min-w-11 inline-flex items-center justify-center rounded-xl text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </motion.button>

          <div className="relative w-full hidden sm:block">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400" />
            <input
              type="text"
              placeholder="Search anything..."
              aria-label="Search anything"
              role="combobox"
              aria-expanded={searchOpen}
              aria-controls="dashboard-search-results"
              aria-autocomplete="list"
              aria-activedescendant={
                activeResultIndex >= 0 && searchResults[activeResultIndex]
                  ? `dashboard-search-result-${searchResults[activeResultIndex].result_type}-${searchResults[activeResultIndex].id}`
                  : undefined
              }
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              onFocus={() => { if (searchQuery.trim().length >= 2) setSearchOpen(true); }}
              className="w-full pl-9 pr-4 py-2 glass-subtle rounded-lg text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 transition-[color,background-color,border-color,box-shadow,transform,opacity]"
            />

            {/* Search Results Dropdown */}
            {renderSearchDropdown('dashboard-search')}
          </div>

          <button
            type="button"
            onClick={() => {
              setSearchOpen(false);
              setMobileSearchOpen((open) => !open);
            }}
            aria-expanded={mobileSearchOpen}
            aria-controls="dashboard-mobile-search"
            aria-label={mobileSearchOpen ? 'Close search' : 'Open search'}
            className="sm:hidden min-h-11 min-w-11 inline-flex items-center justify-center rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>

        {/* Right Side: Theme Toggle, Notifications, Profile */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Theme Toggle Button */}
          <button
            onClick={() => {
              setSearchOpen(false);
              setMobileSearchOpen(false);
              toggleTheme();
            }}
            role="switch"
            aria-checked={theme === 'dark'}
            aria-label="Toggle light and dark mode"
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

          {/* Notifications Bell Dropdown */}
          <div className="relative" ref={notificationsRef}>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                setSearchOpen(false);
                setMobileSearchOpen(false);
                setNotificationsOpen(!notificationsOpen);
              }}
              aria-expanded={notificationsOpen}
              aria-haspopup="menu"
              className="relative min-h-11 min-w-11 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label={unreadCount > 0 ? `Notifications, ${unreadCount} unread` : 'Notifications'}
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-600 ring-2 ring-white dark:ring-[#0a0c0f] animate-pulse" />
              )}
            </motion.button>

            <AnimatePresence>
              {notificationsOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -8 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute right-0 mt-2 w-[calc(100vw-2rem)] max-w-[20rem] sm:w-72 sm:max-w-80 rounded-lg glass-strong py-2 z-30"
                >
                    <div className="px-4 py-2 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                        Notifications
                      </h4>
                      {unreadCount > 0 && (
                        <button
                          onClick={markAllAsRead}
                          className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                        >
                          Mark all as read
                        </button>
                      )}
                    </div>
                    <div className="divide-y divide-slate-100 dark:divide-slate-800/60 max-h-64 overflow-y-auto">
                      {notificationsLoading ? (
                        <div className="px-4 py-6 text-center text-xs text-slate-400">
                          Loading notifications…
                        </div>
                      ) : notifications.length === 0 ? (
                        <div className="px-4 py-6 text-center text-xs text-slate-400">
                          No notifications yet
                        </div>
                      ) : null}
                      {!notificationsLoading && notifications.map((n) => (
                        <button
                          key={n.id}
                          onClick={() => handleNotificationClick(n)}
                          className="w-full text-left p-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors flex items-start gap-2 cursor-pointer"
                        >
                          <div className="flex items-center pt-1">
                            {!n.read_at && (
                              <span className="w-2 h-2 rounded-full bg-indigo-600 shrink-0" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-slate-800 dark:text-slate-200 leading-snug">
                              {n.title}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                              {n.message}
                            </p>
                            <span className="text-[10px] text-slate-400 mt-1 block">
                              {new Date(n.created_at).toLocaleDateString()}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="h-5 w-px bg-slate-200 dark:bg-slate-800 mx-0.5" />

          {/* User Profile Avatar & Menu */}
          <div className="relative" ref={profileRef}>
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                setSearchOpen(false);
                setMobileSearchOpen(false);
                setProfileOpen(!profileOpen);
              }}
              aria-expanded={profileOpen}
              aria-haspopup="menu"
              aria-label="Open profile menu"
              className="flex min-h-11 items-center gap-2.5 p-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
                <img
                src={profileAvatar}
                alt={profileName}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-slate-200 dark:ring-white/10"
              />
              <div className="hidden sm:block text-left">
                <span className="block text-xs font-semibold text-slate-900 dark:text-slate-100 leading-none">
                  {profileName}
                </span>
                <span className="block text-[10px] font-medium text-slate-400 dark:text-slate-500 mt-0.5">
                  Owner
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
            </motion.button>

            <AnimatePresence>
              {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -8 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 mt-2 w-52 rounded-lg glass-strong py-1.5 z-30"
                  >
                    <div className="px-3.5 py-2 border-b border-slate-100 dark:border-slate-800">
                      <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {profileName}
                      </p>
                      <p className="text-[11px] text-slate-400 truncate">{profileEmail}</p>
                    </div>

                    <div className="py-1">
                      <button
                        onClick={() => {
                          setProfileOpen(false);
                          navigate('/app/settings');
                        }}
                        className="w-full text-left px-3.5 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <Settings2 className="w-3.5 h-3.5 text-slate-400" />
                        <span>Settings</span>
                      </button>
                      <button
                        onClick={() => {
                          setProfileOpen(false);
                          navigate('/app/website');
                        }}
                        className="w-full text-left px-3.5 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <Globe2 className="w-3.5 h-3.5 text-slate-400" />
                        <span>Website Manager</span>
                      </button>
                    </div>

                    <div className="border-t border-slate-100 dark:border-slate-800 pt-1">
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-3.5 py-2 text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Log out</span>
                      </button>
                    </div>
                  </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {mobileSearchOpen && (
        <div id="dashboard-mobile-search" className="sm:hidden absolute left-0 right-0 top-full z-40 px-1 pt-2">
          <div className="relative glass-strong rounded-xl p-2 shadow-lg">
            <Search className="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400" />
            <input
              type="search"
              autoFocus
              placeholder="Search anything..."
              aria-label="Search anything"
              role="combobox"
              aria-expanded={searchOpen}
              aria-controls="dashboard-mobile-search-results"
              aria-autocomplete="list"
              aria-activedescendant={
                activeResultIndex >= 0 && searchResults[activeResultIndex]
                  ? `dashboard-mobile-search-result-${searchResults[activeResultIndex].result_type}-${searchResults[activeResultIndex].id}`
                  : undefined
              }
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              onFocus={() => { if (searchQuery.trim().length >= 2) setSearchOpen(true); }}
              className="w-full pl-10 pr-4 py-2.5 glass-subtle rounded-lg text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
            />
            {renderSearchDropdown('dashboard-mobile-search')}
          </div>
        </div>
      )}
      </div>
    </header>
  );
};
