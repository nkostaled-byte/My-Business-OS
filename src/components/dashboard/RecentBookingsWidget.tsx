import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'motion/react';
import { Booking } from '../../types';
import { EmptyState } from '../common/EmptyState';
import { CalendarDays } from 'lucide-react';

interface RecentBookingsWidgetProps {
  bookings: Booking[];
}

export const RecentBookingsWidget: React.FC<RecentBookingsWidgetProps> = ({ bookings }) => {
  const recentBookings = bookings.slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="p-6 rounded-xl glass-panel h-full space-y-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Recent Bookings</h3>
        <NavLink to="/app/bookings" className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">View all</NavLink>
      </div>

      {recentBookings.length === 0 ? (
        <EmptyState
          icon={CalendarDays}
          title="No bookings yet"
          description="Recent appointments will appear here once clients book."
          className="my-auto py-8"
        />
      ) : (
        <div className="divide-y divide-slate-100 dark:divide-white/5">
          {recentBookings.map((booking) => (
            <div key={booking.id} className="py-3.5 flex items-center justify-between text-xs">
              <div>
                <p className="font-bold text-slate-900 dark:text-slate-100">{booking.clientName}</p>
                <p className="text-slate-500 text-[11px]">{booking.serviceName} - {booking.time}</p>
              </div>
              <span
                className={`text-[10px] font-extrabold uppercase ${
                  booking.status === 'completed'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : booking.status === 'upcoming' || booking.status === 'in-progress'
                      ? 'text-indigo-600 dark:text-indigo-400'
                      : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {booking.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};
