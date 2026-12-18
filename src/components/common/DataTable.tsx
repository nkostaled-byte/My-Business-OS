import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Search, IconComponent, Inbox } from '../icons';
import { EmptyState } from './EmptyState';
import { TableSkeleton } from './Skeleton';
import { ExportDropdown } from './ExportDropdown';

export interface Column<T> {
  header: string;
  accessorKey?: keyof T;
  cell?: (row: T) => React.ReactNode;
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  searchKey?: keyof T;
  searchPlaceholder?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIcon?: IconComponent;
  onAddClick?: () => void;
  addButtonLabel?: string;
  isLoading?: boolean;
  exportFilename?: string;
  exportTable?: string;
}

const PAGE_SIZE = 25;

export function DataTable<T extends { id: string }>({
  columns,
  data,
  searchKey,
  searchPlaceholder = 'Search records...',
  emptyTitle = 'No data available',
  emptyDescription = 'There are no records to display right now.',
  emptyIcon = Inbox,
  onAddClick,
  addButtonLabel = 'Add New',
  isLoading = false,
  exportFilename = 'records',
  exportTable,
}: DataTableProps<T>) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);

  const filteredData = React.useMemo(() => {
    if (!searchKey || !search.trim()) return data;
    const lower = search.toLowerCase();
    return data.filter((item) => {
      const val = item[searchKey];
      return val ? String(val).toLowerCase().includes(lower) : false;
    });
  }, [data, searchKey, search]);

  useEffect(() => {
    setPage(0);
  }, [search, data.length]);

  const pageCount = Math.max(1, Math.ceil(filteredData.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount - 1);
  const start = currentPage * PAGE_SIZE;
  const pageRows = filteredData.slice(start, start + PAGE_SIZE);
  const end = Math.min(start + PAGE_SIZE, filteredData.length);

  const renderCell = (row: T, col: Column<T>) =>
    col.cell
      ? col.cell(row)
      : col.accessorKey
      ? String(row[col.accessorKey] ?? '—')
      : '—';

  return (
    <div className="glass-panel rounded-2xl overflow-hidden">
      {/* Table Action Bar */}
      <div className="p-3 sm:p-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-b border-slate-200/50 dark:border-white/5">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400" />
          <input
            id="data-table-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="w-full pl-9 pr-4 py-2 glass-subtle rounded-xl text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-brand-500/30 transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          <ExportDropdown filename={exportFilename} table={exportTable} />
          {onAddClick && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onAddClick}
              className="inline-flex min-h-11 items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold text-white bg-brand-700 hover:bg-brand-600 shadow-md shadow-brand-500/20 cursor-pointer"
            >
              <span aria-hidden="true">+</span>
              <span>{addButtonLabel}</span>
            </motion.button>
          )}
        </div>
      </div>

      {/* Content */}
      {isLoading ? (
        <TableSkeleton rows={5} />
      ) : filteredData.length === 0 ? (
        <div className="p-6">
          <EmptyState
            icon={emptyIcon}
            title={emptyTitle}
            description={
              search
                ? `No records matching "${search}". Try searching for something else.`
                : emptyDescription
            }
            actionLabel={onAddClick ? addButtonLabel : undefined}
            onAction={onAddClick}
          />
        </div>
      ) : (
        <>
          {/* Mobile cards: avoids horizontal panning on phones. */}
          <div className="md:hidden divide-y divide-slate-200/50 dark:divide-white/5">
            {pageRows.map((row) => (
              <div key={row.id} className="p-4 space-y-1.5">
                {columns.map((col, idx) => {
                  const content = renderCell(row, col);
                  if (!col.header || /^actions?$/i.test(col.header.trim())) {
                    return (
                      <div
                        key={idx}
                        className="flex flex-wrap items-center gap-2 pt-3 mt-1 border-t border-slate-200/50 dark:border-white/5"
                      >
                        {content}
                      </div>
                    );
                  }
                  return (
                    <div key={idx} className="flex items-start justify-between gap-3 py-0.5">
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        {col.header}
                      </span>
                      <div className="text-right text-xs text-slate-800 dark:text-slate-200 min-w-0">
                        {content}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto -webkit-overflow-scrolling-touch">
            <table className="w-full text-left text-xs sm:text-sm min-w-[500px]">
              <thead>
                <tr className="bg-slate-50/60 dark:bg-white/5 border-b border-slate-200/50 dark:border-white/5 text-slate-600 dark:text-slate-300 font-medium">
                  {columns.map((col, idx) => (
                    <th
                      key={idx}
                      scope="col"
                      className={`py-3 px-3 sm:px-6 whitespace-nowrap ${col.className || ''}`}
                    >
                      {col.header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/50 dark:divide-white/5">
                {pageRows.map((row, index) => (
                  <motion.tr
                    key={row.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, delay: Math.min(index, 8) * 0.03 }}
                    className="hover:bg-white/50 dark:hover:bg-white/5 transition-colors"
                  >
                    {columns.map((col, idx) => (
                      <td key={idx} className={`py-3.5 px-3 sm:px-6 ${col.className || ''}`}>
                        {renderCell(row, col)}
                      </td>
                    ))}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 border-t border-slate-200/50 dark:border-white/5">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Showing {filteredData.length ? start + 1 : 0}–{end} of {filteredData.length}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage((value) => Math.max(0, value - 1))}
                disabled={currentPage === 0}
                className="min-h-11 rounded-lg px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Previous
              </button>
              <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                Page {currentPage + 1} of {pageCount}
              </span>
              <button
                type="button"
                onClick={() => setPage((value) => Math.min(pageCount - 1, value + 1))}
                disabled={currentPage >= pageCount - 1}
                className="min-h-11 rounded-lg px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
