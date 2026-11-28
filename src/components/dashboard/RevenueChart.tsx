import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { RevenueDataPoint } from '../../types';
import { EmptyState } from '../common/EmptyState';
import { ChartNoAxesCombined } from 'lucide-react';

interface RevenueChartProps {
  data: RevenueDataPoint[];
  currencyPrefix?: string;
}

export const RevenueChart: React.FC<RevenueChartProps> = ({
  data,
  currencyPrefix = 'R',
}) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="p-4 sm:p-6 rounded-xl glass-panel flex flex-col justify-between h-full"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
            Revenue Overview
          </h3>
          <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Track business earnings over time
          </p>
        </div>
        <span className="rounded-lg px-3 py-1.5 text-[11px] sm:text-xs font-medium glass-subtle text-slate-600 dark:text-slate-300">
          Recent period
        </span>
      </div>

      {data.length === 0 ? (
        <EmptyState
          icon={ChartNoAxesCombined}
          title="No revenue data"
          description="Revenue analytics will appear here once orders or sales are processed."
          className="my-auto py-12"
        />
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="w-full h-48 sm:h-64 mt-2"
          role="img"
          aria-label="Revenue overview chart"
        >
          <p className="sr-only">
            {data
              .map((point) => `${point.date}: ${currencyPrefix}${point.revenue.toLocaleString()}`)
              .join('; ')}
          </p>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 5, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="#4F46E5" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" opacity={0.4} />
              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'var(--color-chart-tick)' }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'var(--color-chart-tick)' }}
                tickFormatter={(val) => `${currencyPrefix}${val / 1000}k`}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const item = payload[0].payload as RevenueDataPoint;
                    return (
                      <div className="bg-slate-900 text-white dark:bg-[#12161c] p-3 rounded-lg shadow-popover text-xs space-y-1">
                        <p className="font-bold border-b border-slate-700 dark:border-white/10 pb-1">{item.date}</p>
                        <p className="text-indigo-300 font-semibold">
                          Revenue: {currencyPrefix}
                          {item.revenue.toLocaleString()}
                        </p>
                        {item.orders && (
                          <p className="text-slate-300">Orders: {item.orders}</p>
                        )}
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#4F46E5"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#revenueGradient)"
                activeDot={{ r: 6, fill: '#4F46E5', stroke: '#FFF', strokeWidth: 2 }}
                isAnimationActive={!reduceMotion}
                animationDuration={1200}
                animationEasing="ease-in-out"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      )}
    </motion.div>
  );
};

