import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight, ArrowUpRight, Bell, CalendarDays, Check, CheckCircle2, ChartNoAxesCombined, CircleDollarSign, Clock3, Layers, Plus, ReceiptText, Search, ShoppingBag, Sparkles, Target, UsersRound, Boxes, CreditCard } from '../components/icons';
import { BillingCycleToggle } from '../components/common/BillingCycleToggle';
import { PRICING_PLANS } from '../data/pricingData';
import { MY_BUSINESS_OS_ICON } from '../constants';

const Reveal: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({
  children,
  className = '',
  delay = 0,
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 22 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-70px' }}
    transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

const WEEK_DAYS = [
  { day: 'Mon', date: '16' },
  { day: 'Tue', date: '17' },
  { day: 'Wed', date: '18', active: true },
  { day: 'Thu', date: '19' },
  { day: 'Fri', date: '20' },
];

const FLOW_ITEMS = [
  {
    icon: CalendarDays,
    title: 'Online booking confirmed',
    meta: 'Calendar and staff schedule updated',
  },
  {
    icon: ShoppingBag,
    title: 'Order paid online',
    meta: 'Stock reduced · receipt sent',
  },
  {
    icon: ReceiptText,
    title: 'Invoice marked paid',
    meta: 'Customer history updated',
  },
];

const MODULES = [
  { icon: CalendarDays, label: 'Bookings' },
  { icon: CreditCard, label: 'Point of Sale' },
  { icon: ShoppingBag, label: 'Orders' },
  { icon: Boxes, label: 'Inventory' },
  { icon: ReceiptText, label: 'Invoicing' },
  { icon: UsersRound, label: 'Customers' },
  { icon: Target, label: 'Lead generation' },
  { icon: ChartNoAxesCombined, label: 'Reports' },
  { icon: Sparkles, label: 'Image Studio' },
];

export const MarketingPage: React.FC = () => {
  const [isYearly, setIsYearly] = useState(false);
  const now = new Date();
  const hour = now.getHours();
  const heroGreeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const heroDate = now.toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="relative selection:bg-brand-100 selection:text-brand-900 dark:selection:bg-brand-500/30 dark:selection:text-brand-100">
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="relative -mt-16 overflow-hidden bg-[#f2e5d7] pt-16 dark:bg-[#0b0908] sm:-mt-[72px] sm:pt-[72px]">
        {/* Golden-hour landscape generated for the hero */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/images/hero-landscape.webp"
            alt=""
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[center_58%] dark:brightness-[0.4] dark:saturate-[0.82]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(252,246,238,0.52)_0%,rgba(252,246,238,0.14)_24%,rgba(255,255,255,0)_46%,rgba(255,244,232,0.08)_100%)] dark:hidden" />
          <div className="absolute inset-0 hidden bg-[linear-gradient(180deg,rgba(8,7,6,0.74)_0%,rgba(8,7,6,0.28)_26%,rgba(8,7,6,0.1)_50%,rgba(8,7,6,0.35)_100%)] dark:block" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 pt-12 text-center sm:px-6 sm:pt-16 lg:pt-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="mx-auto max-w-5xl font-hero text-[40px] font-normal leading-[0.92] tracking-[-0.03em] text-[#15110e] dark:text-slate-100 sm:text-[68px] lg:text-[104px]">
              Your entire business.
              <span className="block">One workspace.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-[13px] leading-relaxed text-[#4f463e] dark:text-slate-300 sm:text-[15px]">
              Manage bookings, customers, products, orders and business performance — all from one beautifully
              connected platform.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
              <NavLink
                to="/login"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#111111] px-5 py-3 text-[13px] font-semibold text-white shadow-[0_18px_34px_-18px_rgba(17,17,17,0.8)] transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-[#1d1a17] active:scale-[0.98] dark:bg-white dark:text-[#111111] dark:hover:bg-slate-100"
              >
                Start for free
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </NavLink>
              <NavLink
                to="/features"
                className="inline-flex items-center rounded-xl bg-white/85 px-5 py-3 text-[13px] font-semibold text-[#111111] shadow-[0_16px_30px_-20px_rgba(68,38,12,0.45)] ring-1 ring-black/[0.04] backdrop-blur transition-[background-color,transform] hover:bg-white active:scale-[0.98] dark:bg-white/10 dark:text-white dark:ring-white/10 dark:hover:bg-white/15"
              >
                Explore the platform
              </NavLink>
            </div>
          </motion.div>
        </div>

        {/* Dashboard preview rising from the landscape */}
        <div className="relative z-10 mx-auto mt-10 max-w-5xl px-3 sm:mt-12 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative rounded-[26px] border border-white/80 bg-white/80 p-1.5 shadow-[0_50px_110px_-42px_rgba(120,58,16,0.5)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.08] sm:p-2">
              <div
                role="img"
                aria-label="Preview of the My Business OS workspace showing revenue, bookings, orders and today's schedule"
                className="overflow-hidden rounded-[22px] border border-black/[0.06] bg-[#f5f0e8] text-[#111111]"
              >
                {/* Browser / app top bar */}
                <div className="flex items-center gap-2 border-b border-[#e8e1d7] bg-white/85 px-3 py-2.5 sm:px-4">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#f08a7c]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#f2bf63]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#84c79b]" />
                  </span>
                  <span className="mx-auto flex min-w-0 items-center gap-1.5 rounded-md border border-[#e8e1d7] bg-[#faf7f2] px-3 py-1 text-[9px] font-medium text-[#7b7168] sm:text-[10px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                    <span className="truncate">dashboard.mygrafixmedia.com · Overview</span>
                  </span>
                  <span className="hidden items-center gap-1 sm:flex" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-[#e8e1d7]" />
                    <span className="h-2 w-2 rounded-full bg-[#e8e1d7]" />
                  </span>
                </div>

                {/* App shell */}
                <div className="grid grid-cols-1 md:grid-cols-[188px_minmax(0,1fr)]">
                  {/* Sidebar */}
                  <aside className="hidden flex-col border-r border-[#e8e1d7] bg-[#faf7f2] p-3.5 md:flex lg:p-4">
                    <div className="flex items-center gap-2 px-1 pb-4">
                      <img src={MY_BUSINESS_OS_ICON} alt="" className="h-8 w-8 object-contain" />
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-extrabold leading-none text-[#111111]">Legacy Barber</p>
                        <p className="mt-1 truncate text-[9px] text-[#8a8178]">My Business OS</p>
                      </div>
                    </div>
                    <div className="space-y-0.5">
                      {[
                        { icon: Layers, label: 'Overview', active: true },
                        { icon: CalendarDays, label: 'Bookings' },
                        { icon: CreditCard, label: 'Point of Sale' },
                        { icon: ShoppingBag, label: 'Orders' },
                        { icon: Boxes, label: 'Inventory' },
                        { icon: UsersRound, label: 'Customers' },
                        { icon: ReceiptText, label: 'Invoices' },
                        { icon: ChartNoAxesCombined, label: 'Reports' },
                      ].map((item) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.label}
                            className={`flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[11px] font-semibold ${
                              item.active ? 'bg-[#fff0e5] text-[#c2410c]' : 'text-[#68645f]'
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5 shrink-0" />
                            <span>{item.label}</span>
                          </div>
                        );
                      })}
                    </div>
                    <div className="mt-auto rounded-2xl border border-[#e8e1d7] bg-white p-3">
                      <p className="text-[10px] font-extrabold text-[#111111]">Free plan</p>
                      <p className="mt-0.5 text-[9px] leading-relaxed text-[#8a8178]">Upgrade when the team grows.</p>
                      <span className="mt-2 flex items-center justify-center rounded-md bg-[#111111] px-2.5 py-1.5 text-[9px] font-bold text-white">
                        View plans
                      </span>
                    </div>
                  </aside>

                  {/* Main dashboard */}
                  <div className="min-w-0 p-3 sm:p-5 lg:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="flex items-center gap-1 text-[9px] font-medium text-[#8a8178] sm:text-[10px]">
                          <CalendarDays className="h-2.5 w-2.5" />
                          {heroDate}
                        </p>
                        <p className="mt-1 truncate text-sm font-extrabold tracking-tight text-[#111111] sm:text-base">
                          {heroGreeting}, Nkosinathi
                        </p>
                        <p className="truncate text-[9px] text-[#8a8178] sm:text-[10px]">
                          Here's what's happening with your business today.
                        </p>
                      </div>
                      <div className="hidden shrink-0 items-center gap-1.5 sm:flex">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#e8e1d7] bg-white text-[#68645f]">
                          <Bell className="h-3 w-3" />
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-md bg-gradient-to-r from-[#ea580c] to-[#ff7a1a] px-2.5 py-1.5 text-[9px] font-bold text-white shadow-[0_8px_16px_-8px_rgba(234,88,12,0.8)]">
                          <Plus className="h-2.5 w-2.5" />
                          New booking
                        </span>
                      </div>
                    </div>

                    {/* Stat cards */}
                    <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-2.5 lg:grid-cols-4">
                      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#ea580c] to-[#ff7a1a] p-3 text-white shadow-[0_16px_30px_-18px_rgba(234,88,12,0.75)] sm:p-3.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[8px] font-bold uppercase tracking-[0.12em] text-white/80 sm:text-[9px]">
                            Revenue
                          </span>
                          <CircleDollarSign className="h-3.5 w-3.5 text-white/80" />
                        </div>
                        <p className="mt-2 text-lg font-extrabold leading-none tracking-tight sm:text-xl">R24,850</p>
                        <p className="mt-1.5 text-[8px] font-semibold text-white/85 sm:text-[9px]">+12.4% this month</p>
                      </div>
                      {[
                        { label: 'Bookings', value: '38', meta: '8 today', icon: CalendarDays },
                        { label: 'Orders', value: '64', meta: 'Online & in-store', icon: ShoppingBag },
                        { label: 'Customers', value: '1,284', meta: '+9.2% this month', icon: UsersRound },
                      ].map((card) => {
                        const Icon = card.icon;
                        return (
                          <div key={card.label} className="rounded-2xl border border-[#e8e1d7] bg-white p-3 sm:p-3.5">
                            <div className="flex items-center justify-between">
                              <span className="text-[8px] font-bold uppercase tracking-[0.12em] text-[#8a8178] sm:text-[9px]">
                                {card.label}
                              </span>
                              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#fff0e5] text-[#c2410c]">
                                <Icon className="h-3 w-3" />
                              </span>
                            </div>
                            <p className="mt-2 text-lg font-extrabold leading-none tracking-tight text-[#111111] sm:text-xl">
                              {card.value}
                            </p>
                            <p className="mt-1.5 text-[8px] font-medium text-[#7b7168] sm:text-[9px]">{card.meta}</p>
                          </div>
                        );
                      })}
                    </div>

                    {/* Chart + schedule */}
                    <div className="mt-2.5 grid grid-cols-1 gap-2.5 lg:grid-cols-12">
                      <div className="rounded-2xl border border-[#e8e1d7] bg-white p-3.5 sm:p-4 lg:col-span-7">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[11px] font-extrabold text-[#111111] sm:text-xs">Revenue overview</p>
                            <p className="mt-0.5 text-[9px] text-[#8a8178]">Track business earnings over time</p>
                          </div>
                        </div>
                        <svg viewBox="0 0 400 150" className="mt-3 h-28 w-full sm:h-32" preserveAspectRatio="none" aria-hidden="true">
                          <defs>
                            <linearGradient id="heroRevenueGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#FF7A1A" stopOpacity="0.26" />
                              <stop offset="100%" stopColor="#FFC08A" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          <line x1="0" x2="400" y1="30" y2="30" stroke="#111111" strokeOpacity="0.07" strokeDasharray="3 4" />
                          <line x1="0" x2="400" y1="65" y2="65" stroke="#111111" strokeOpacity="0.07" strokeDasharray="3 4" />
                          <line x1="0" x2="400" y1="100" y2="100" stroke="#111111" strokeOpacity="0.07" strokeDasharray="3 4" />
                          <path
                            d="M0 112 C 40 104, 70 78, 110 84 S 180 54, 220 64 S 320 26, 400 34 L 400 150 L 0 150 Z"
                            fill="url(#heroRevenueGradient)"
                          />
                          <path
                            d="M0 112 C 40 104, 70 78, 110 84 S 180 54, 220 64 S 320 26, 400 34"
                            fill="none"
                            stroke="#FF7A1A"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                          <circle cx="400" cy="34" r="3.5" fill="#FF7A1A" stroke="#ffffff" strokeWidth="2" />
                        </svg>
                        <div className="mt-1 flex justify-between px-0.5 text-[8px] text-[#8a8178]">
                          <span>Week 1</span>
                          <span>Week 2</span>
                          <span>Week 3</span>
                          <span>Week 4</span>
                        </div>
                      </div>

                      <div className="hidden rounded-2xl border border-[#e8e1d7] bg-white p-3.5 sm:block sm:p-4 lg:col-span-5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[11px] font-extrabold text-[#111111] sm:text-xs">Today</p>
                            <p className="mt-0.5 text-[9px] text-[#8a8178]">Next appointments</p>
                          </div>
                        </div>
                        <div className="mt-3 space-y-2">
                          {[
                            { time: '09:00', name: 'Thabo Mokoena', service: 'Precision haircut', tone: 'emerald', status: 'Confirmed' },
                            { time: '10:30', name: 'Sipho Dlamini', service: 'Beard sculpt', tone: 'brand', status: 'Upcoming' },
                            { time: '12:00', name: 'Nathi Khumalo', service: 'Hot towel shave', tone: 'brand', status: 'Upcoming' },
                            { time: '14:30', name: 'Lungile Mthembu', service: 'Haircut & style', tone: 'emerald', status: 'Confirmed' },
                          ].map((appt) => (
                            <div
                              key={appt.time}
                              className="flex items-center gap-2.5 rounded-xl border border-[#eee7dd] bg-[#faf7f2] px-2.5 py-2"
                            >
                              <span className="w-8 shrink-0 text-[10px] font-extrabold text-[#111111]">{appt.time}</span>
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-[10px] font-bold text-[#111111]">{appt.name}</span>
                                <span className="block truncate text-[8px] text-[#8a8178]">{appt.service}</span>
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Foreground meadow from the same image sits in front of the preview base */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
          <img
            src="/images/hero-landscape.webp"
            alt=""
            draggable={false}
            className="h-full w-full object-cover object-[center_58%] dark:brightness-[0.4] dark:saturate-[0.82]"
            style={{
              WebkitMaskImage: 'linear-gradient(to top, black 0%, black 17%, transparent 30%)',
              maskImage: 'linear-gradient(to top, black 0%, black 17%, transparent 30%)',
            }}
          />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-20 bg-gradient-to-b from-transparent to-canvas" />
      </section>

      {/* ───────────────────────── Modules strip ───────────────────────── */}
      <section className="border-y border-brand-900/10 bg-canvas py-8 dark:border-white/10 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            Every function, under one login
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:gap-x-9">
            {MODULES.map((item) => {
              const Icon = item.icon;
              return (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-2 text-[12px] font-semibold text-slate-600 dark:text-slate-300 sm:text-[13px]"
                >
                  <Icon className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                  {item.label}
                </span>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Editorial split ───────────────────────── */}
      <section id="platform" className="relative overflow-hidden bg-canvas py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <Reveal className="lg:col-span-5">
            <h2 className="mt-5 font-display text-[42px] leading-[0.96] tracking-[-0.02em] text-slate-900 dark:text-slate-100 sm:text-5xl lg:text-[58px]">
              Stop stitching together tools that{' '}
              <em className="italic text-brand-600 dark:text-brand-400">never speak to each other.</em>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              When bookings live in one app, orders in another and stock on a spreadsheet, the same job gets typed in
              three times. My Business OS keeps one customer record, one product catalogue and one source of truth.
            </p>
            <ul className="mt-7 space-y-3">
              {[
                'One shared record for every customer',
                'Stock and invoices update as you sell',
                'One dashboard for the whole team',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <NavLink
                to="/features"
                className="group inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-bold text-white shadow-[0_18px_36px_-16px_rgba(17,17,17,0.65)] transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-slate-800 active:scale-[0.98] dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
              >
                Explore the platform
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </NavLink>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Built for service and product businesses.
              </span>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.08}>
            <div className="relative min-h-[430px] overflow-hidden rounded-[36px] border border-white/60 bg-[linear-gradient(140deg,#f9e6d0_0%,#f2c9a1_50%,#e9a874_100%)] p-5 shadow-[0_40px_90px_-46px_rgba(120,58,16,0.5)] dark:border-white/10 dark:bg-[linear-gradient(140deg,#2a170c_0%,#1b110b_55%,#120d0a_100%)] sm:p-7">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(rgba(17,17,17,0.16)_1px,transparent_1px)] opacity-40 [background-size:18px_18px] dark:bg-[radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)] [mask-image:linear-gradient(140deg,black,transparent_75%)]"
              />

              {/* Connected flow card */}
              <div className="relative mt-5 max-w-[330px] rounded-[24px] border border-white/80 bg-white/85 p-4 shadow-[0_20px_44px_-26px_rgba(68,38,12,0.45)] backdrop-blur-md dark:border-white/10 dark:bg-[#17120e]/90 sm:ml-2">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-xs font-extrabold text-slate-900 dark:text-white">Today's flow</p>
                </div>
                <div>
                  {FLOW_ITEMS.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="relative flex gap-3 pb-4 last:pb-0">
                        {index < FLOW_ITEMS.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="absolute left-[18px] top-10 h-[calc(100%-24px)] w-px bg-brand-200 dark:bg-white/10"
                          />
                        )}
                        <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 pt-0.5">
                          <span className="block text-xs font-bold text-slate-900 dark:text-white">{item.title}</span>
                          <span className="mt-0.5 block text-[10px] leading-relaxed text-slate-500 dark:text-slate-400">
                            {item.meta}
                          </span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="relative mt-4 w-full max-w-[280px] sm:absolute sm:bottom-5 sm:right-5 sm:mt-0 sm:w-[250px] sm:max-w-none lg:w-[272px]">
                <div className="rounded-[24px] bg-gradient-to-br from-brand-600 to-brand-500 p-5 text-white shadow-[0_24px_50px_-24px_rgba(234,88,12,0.8)]">
                  <p className="font-display text-[38px] leading-none">One record.</p>
                  <p className="mt-2 text-xs leading-relaxed text-white/90">
                    Bookings, orders, stock and invoices stay in step, so nobody re-enters the same job.
                  </p>
                </div>
              </div>

              <div className="absolute right-6 top-16 hidden items-center gap-2 rounded-2xl border border-white/80 bg-white/85 px-3.5 py-2.5 text-[11px] font-semibold text-slate-800 shadow-[0_16px_36px_-22px_rgba(68,38,12,0.45)] backdrop-blur dark:border-white/10 dark:bg-[#17120e]/85 dark:text-slate-100 xl:flex">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-brand-100 text-[9px] font-extrabold text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                  TM
                </span>
                Thabo M. · 12 visits
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────────────────── Bento features ───────────────────────── */}
      <section
        id="features"
        className="border-y border-brand-900/10 bg-[#faf7f2] py-20 dark:border-white/10 dark:bg-[#0f0e0d] sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="mt-5 font-display text-[42px] leading-[0.96] tracking-[-0.02em] text-slate-900 dark:text-slate-100 sm:text-5xl lg:text-[58px]">
              Every part of the day, in{' '}
              <em className="italic text-brand-600 dark:text-brand-400">one connected place.</em>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              The same customer, stock item and order move through the whole business, so the team sees the truth
              without reconciling separate tools.
            </p>
          </Reveal>

          <Reveal className="mt-12" delay={0.06}>
            <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-6">
              {/* Bookings */}
              <div className="group overflow-hidden rounded-[30px] border border-brand-900/[0.08] bg-[linear-gradient(150deg,#fff3e8_0%,#ffe1c8_100%)] p-5 shadow-[0_22px_50px_-38px_rgba(120,58,16,0.5)] transition-transform duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-[linear-gradient(150deg,#25160d_0%,#17100b_100%)] sm:p-7 md:col-span-3">
                <h3 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  Online bookings
                </h3>
                <p className="mt-1.5 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Let clients book from your website. Assign staff, track statuses and keep the calendar current without
                  a phone call.
                </p>
                <div className="mt-6 rounded-2xl border border-white/80 bg-white/85 p-3.5 shadow-sm dark:border-white/10 dark:bg-[#0f0d0b]/80 sm:p-4">
                  <div className="grid grid-cols-5 gap-1.5">
                    {WEEK_DAYS.map((d) => (
                      <div
                        key={d.day}
                        className={`rounded-xl px-1 py-2 text-center ${
                          d.active
                            ? 'bg-brand-600 text-white shadow-[0_10px_20px_-12px_rgba(234,88,12,0.8)]'
                            : 'bg-white text-slate-500 dark:bg-white/[0.05] dark:text-slate-400'
                        }`}
                      >
                        <span className="block text-[8px] font-bold uppercase tracking-wider">{d.day}</span>
                        <span className="mt-0.5 block text-xs font-extrabold">{d.date}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 space-y-2">
                    {[
                      { time: '09:00', name: 'Thabo Mokoena', service: 'Precision haircut · John', status: 'Confirmed', tone: 'emerald' },
                      { time: '10:30', name: 'Sipho Dlamini', service: 'Beard sculpt · Ayanda', status: 'Upcoming', tone: 'brand' },
                    ].map((row) => (
                      <div
                        key={row.time}
                        className="flex items-center gap-3 rounded-xl border border-[#eee7dd] bg-white px-3 py-2.5 dark:border-white/10 dark:bg-white/[0.04]"
                      >
                        <span className="text-[11px] font-extrabold text-slate-900 dark:text-white">{row.time}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[11px] font-bold text-slate-900 dark:text-white">
                            {row.name}
                          </span>
                          <span className="block truncate text-[9px] text-slate-500 dark:text-slate-400">
                            {row.service}
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* POS */}
              <div className="group overflow-hidden rounded-[30px] border border-brand-900/[0.08] bg-white/80 p-5 shadow-[0_22px_50px_-38px_rgba(68,38,12,0.35)] backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.04] sm:p-7 md:col-span-3">
                <h3 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  Point of sale
                </h3>
                <p className="mt-1.5 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Ring up walk-ins in seconds, take payment and send a receipt. Sales update stock and reports
                  automatically.
                </p>
                <div className="mt-6 rounded-2xl border border-[#e8e1d7] bg-[#faf7f2] p-3.5 dark:border-white/10 dark:bg-white/[0.04] sm:p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                      Current sale
                    </span>
                  </div>
                  <div className="mt-3 space-y-2">
                    {[
                      { name: 'Precision haircut', price: 'R180' },
                      { name: 'Beard oil', price: 'R120' },
                    ].map((item) => (
                      <div key={item.name} className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-slate-700 dark:text-slate-200">{item.name}</span>
                        <span className="font-bold text-slate-900 dark:text-white">{item.price}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-dashed border-brand-900/15 pt-3 dark:border-white/10">
                    <div>
                      <span className="block text-[9px] font-bold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                        Total
                      </span>
                      <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">R300</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-brand-600 to-brand-500 px-4 py-2 text-[11px] font-bold text-white shadow-[0_10px_20px_-12px_rgba(234,88,12,0.8)]">
                      Charge R300
                    </span>
                  </div>
                </div>
              </div>

              {/* Orders */}
              <div className="rounded-[30px] border border-brand-900/[0.08] bg-white/80 p-5 shadow-[0_22px_50px_-38px_rgba(68,38,12,0.35)] backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.04] sm:p-6 md:col-span-2">
                <h3 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">Orders</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
                  Online and in-store orders share one status pipeline, from payment to collection or delivery.
                </p>
                <div className="mt-5 space-y-2">
                  {[
                    { id: 'ORD-1048', total: 'R350', status: 'Paid', tone: 'brand' },
                    { id: 'ORD-1049', total: 'R180', status: 'Ready', tone: 'emerald' },
                    { id: 'ORD-1050', total: 'R620', status: 'Delivered', tone: 'emerald' },
                  ].map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#eee7dd] bg-white px-3 py-2.5 dark:border-white/10 dark:bg-white/[0.04]"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-[10px] font-extrabold text-slate-900 dark:text-white">
                          {order.id}
                        </span>
                        <span className="block text-[9px] text-slate-500 dark:text-slate-400">{order.total}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inventory */}
              <div className="rounded-[30px] border border-brand-900/[0.08] bg-white/80 p-5 shadow-[0_22px_50px_-38px_rgba(68,38,12,0.35)] backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.04] sm:p-6 md:col-span-2">
                <h3 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">Inventory</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
                  See stock levels at a glance and get a nudge before best sellers run out.
                </p>
                <div className="mt-5 space-y-3 rounded-2xl border border-[#e8e1d7] bg-[#faf7f2] p-3.5 dark:border-white/10 dark:bg-white/[0.04]">
                  <div>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-bold text-slate-800 dark:text-slate-100">Beard Oil</span>
                      <span className="font-bold text-amber-700 dark:text-amber-400">1 left</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-brand-900/10 dark:bg-white/10">
                      <div className="h-full w-[18%] rounded-full bg-amber-500" />
                    </div>
                    <p className="mt-1 text-[9px] text-slate-500 dark:text-slate-400">Reorder threshold: 4</p>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-bold text-slate-800 dark:text-slate-100">Styling Clay</span>
                      <span className="font-bold text-emerald-700 dark:text-emerald-400">24 in stock</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-brand-900/10 dark:bg-white/10">
                      <div className="h-full w-[72%] rounded-full bg-emerald-500" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Invoices (dark accent card) */}
              <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[#16120f] p-5 text-white shadow-[0_26px_60px_-34px_rgba(0,0,0,0.8)] transition-transform duration-300 hover:-translate-y-1 sm:p-6 md:col-span-2">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-brand-500/25 blur-3xl"
                />
                <h3 className="relative text-lg font-extrabold tracking-tight">Invoices</h3>
                <p className="relative mt-1.5 text-[13px] leading-relaxed text-white/70">
                  Branded PDF invoices with tax, due dates and paid, sent or overdue status.
                </p>
                <div className="relative mt-5 rounded-2xl bg-[#faf7f2] p-3.5 text-[#111111] shadow-lg">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="block text-[8px] font-bold uppercase tracking-[0.14em] text-[#8a8178]">
                        Invoice
                      </span>
                      <span className="mt-0.5 block text-xs font-extrabold">INV-204</span>
                    </div>
                  </div>
                  <div className="mt-3 flex items-end justify-between border-t border-dashed border-[#e2d8ca] pt-2.5">
                    <span className="text-[9px] text-[#7b7168]">Legacy Barber · Due 20 Dec</span>
                    <span className="text-sm font-extrabold tracking-tight">R1,240</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 text-center">
            <NavLink
              to="/features"
              className="inline-flex items-center gap-2 rounded-xl border border-brand-900/10 bg-white/70 px-5 py-3 text-xs font-bold text-slate-900 transition-colors hover:border-brand-400/60 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:hover:border-brand-400/50"
            >
              See every feature
              <ArrowRight className="h-3.5 w-3.5" />
            </NavLink>
          </div>
        </div>
      </section>

      {/* ───────────────────────── AI Image Studio ───────────────────────── */}
      <section id="image-studio" className="bg-canvas py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#14110f] px-6 py-7 text-white shadow-[0_28px_70px_-44px_rgba(0,0,0,0.8)] sm:px-9 sm:py-8 lg:px-11">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-brand-700/15 blur-3xl"
              />
              <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
                <div className="max-w-2xl">
                  <h2 className="font-display text-[30px] leading-none tracking-[-0.02em] sm:text-[38px]">
                    Campaign visuals{' '}
                    <em className="italic text-brand-400">without the photoshoot.</em>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">
                    Describe the shot you need and Image Studio turns it into polished product imagery and mockups in
                    seconds. 10 free generations every day, multiple styles and instant downloads.
                  </p>
                </div>
                <div className="shrink-0 lg:text-right">
                  <NavLink
                    to="/login"
                    className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 px-5 py-3 text-sm font-bold text-white shadow-[0_16px_32px_-16px_rgba(234,88,12,0.7)] transition-[filter,transform] hover:brightness-105 active:scale-[0.98]"
                  >
                    Generate Image
                  </NavLink>
                  <p className="mt-2 text-[11px] text-white/50">Sign in or claim your account to start.</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────────────────── Pricing preview ───────────────────────── */}
      <section id="pricing" className="bg-canvas pb-20 pt-4 sm:pb-24 lg:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="mt-5 font-display text-[42px] leading-[0.96] tracking-[-0.02em] text-slate-900 dark:text-slate-100 sm:text-5xl lg:text-[58px]">
              Simple pricing for every{' '}
              <em className="italic text-brand-600 dark:text-brand-400">stage.</em>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              Start free, then move up as your team and order volume grow. Cancel or change plans anytime.
            </p>
            <div className="mt-6 flex justify-center">
              <BillingCycleToggle yearly={isYearly} onChange={setIsYearly} />
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {PRICING_PLANS.map((plan) => {
              const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
              const featured = Boolean(plan.isPopular);
              return (
                <div
                  key={plan.id}
                  className={`relative flex flex-col rounded-[28px] p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6 ${
                    featured
                      ? 'border border-brand-500 bg-gradient-to-b from-brand-600 to-brand-700 text-white shadow-[0_32px_66px_-30px_rgba(194,65,12,0.7)]'
                      : 'border border-brand-900/10 bg-white/80 text-slate-900 shadow-[0_20px_44px_-34px_rgba(68,38,12,0.4)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] dark:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-extrabold tracking-tight sm:text-lg">{plan.name}</h3>                  </div>
                  <p className={`mt-1 text-[11px] ${featured ? 'text-white/75' : 'text-slate-500 dark:text-slate-400'}`}>
                    {plan.tagline}
                  </p>

                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="font-display text-[44px] leading-none">
                      {plan.monthlyPrice === 0 ? 'R0' : `R${price}`}
                    </span>
                    {plan.monthlyPrice > 0 && (
                      <span className={`text-xs font-medium ${featured ? 'text-white/70' : 'text-slate-500 dark:text-slate-400'}`}>
                        /month
                      </span>
                    )}
                  </div>
                  <p className={`mt-1.5 text-[10px] ${featured ? 'text-white/65' : 'text-slate-500 dark:text-slate-400'}`}>
                    {plan.monthlyPrice === 0
                      ? 'Free forever'
                      : isYearly
                        ? plan.yearlyBillingText
                        : plan.monthlyBillingText}
                  </p>

                  <div className={`my-5 h-px w-full ${featured ? 'bg-white/15' : 'bg-brand-900/10 dark:bg-white/10'}`} />

                  <ul className="mb-6 space-y-2.5 text-xs font-medium">
                    {plan.features.slice(0, 4).map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${featured ? 'text-white' : 'text-brand-600 dark:text-brand-400'}`}
                        />
                        <span className={featured ? 'text-white/90' : 'text-slate-700 dark:text-slate-300'}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <NavLink
                    to={plan.monthlyPrice === 0 ? '/login' : '/pricing'}
                    className={`mt-auto inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-xs font-bold transition-colors ${
                      featured
                        ? 'bg-white text-brand-800 hover:bg-brand-50'
                        : 'border border-brand-900/10 text-slate-900 hover:bg-slate-50 dark:border-white/15 dark:text-white dark:hover:bg-white/[0.06]'
                    }`}
                  >
                    {plan.monthlyPrice === 0 ? 'Start free' : `Choose ${plan.name}`}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </NavLink>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-center text-xs text-slate-500 dark:text-slate-400">
            Need website hosting too?{' '}
            <NavLink to="/hosting" className="font-bold text-brand-600 underline-offset-4 hover:underline dark:text-brand-400">
              See hosting plans
            </NavLink>
            .
          </p>
        </div>
      </section>

      {/* ───────────────────────── Closing CTA ───────────────────────── */}
      <section className="bg-canvas pb-20 sm:pb-24 lg:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-brand-600 via-brand-600 to-brand-700 px-6 py-14 text-center text-white shadow-[0_36px_80px_-40px_rgba(194,65,12,0.75)] sm:px-12 sm:py-20">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full border-[36px] border-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full border-[48px] border-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.16),transparent_55%)]"
              />
              <div className="relative">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/75">
                  One workspace · Every business function
                </p>
                <h2 className="mx-auto mt-4 max-w-3xl font-display text-[42px] leading-[0.95] tracking-[-0.02em] sm:text-5xl lg:text-[62px]">
                  Ready to run your whole day from{' '}
                  <em className="italic text-brand-200">one place?</em>
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                  Start on the free plan, invite the team when you are ready and move up as your order volume grows.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <NavLink
                    to="/login"
                    className="group inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-brand-800 shadow-xl transition-[background-color,transform] hover:bg-brand-50 active:scale-[0.98]"
                  >
                    Start for free
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </NavLink>
                  <NavLink
                    to="/pricing"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition-colors hover:bg-white/15"
                  >
                    See pricing
                  </NavLink>
                </div>
                <p className="mt-4 text-xs text-white/70">Free plan available · No card required · Cancel anytime</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
