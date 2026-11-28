import React from 'react';
import { motion } from 'framer-motion';
import { Search, X, Filter } from 'lucide-react';

export default function SearchFilterBar({
  search,
  onSearchChange,
  statusFilter,
  onStatusChange,
  totalResults,
  onReset
}) {
  const statusOptions = ['All', 'Active', 'Inactive'];
  const hasActiveFilters = Boolean(search.trim()) || statusFilter !== 'All';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 }}
      className="bg-white dark:bg-slate-900/80 backdrop-blur-md rounded-2xl border border-slate-200/80 dark:border-slate-800/80 p-4 shadow-xs dark:shadow-xl transition-colors duration-200"
    >
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 group">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 group-focus-within:text-indigo-500 transition-colors">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by name, email, or department..."
            className="w-full pl-10 pr-9 py-2.5 text-sm bg-slate-50/80 hover:bg-slate-100/80 dark:bg-slate-950/60 dark:hover:bg-slate-950/80 focus:bg-white dark:focus:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
          />
          {search && (
            <motion.button
              type="button"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onSearchChange('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 transition-colors cursor-pointer"
              title="Clear search"
            >
              <X className="w-4 h-4" />
            </motion.button>
          )}
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-2.5 self-start md:self-auto w-full md:w-auto">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 mr-0.5 hidden sm:flex">
            <Filter className="w-3.5 h-3.5 text-indigo-500" />
            <span>Status:</span>
          </div>

          <div className="flex items-center bg-slate-100 dark:bg-slate-950/80 p-1 rounded-xl border border-slate-200/80 dark:border-slate-800/80 w-full sm:w-auto shadow-inner">
            {statusOptions.map((opt) => {
              const isSelected = statusFilter === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => onStatusChange(opt)}
                  className={`relative flex-1 sm:flex-initial px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="activeFilterTab"
                      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                      className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-500 dark:to-purple-600 rounded-lg shadow-sm shadow-indigo-500/25 border border-indigo-500/30"
                    />
                  )}
                  <span className="relative z-10">{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Clear Filters Reset */}
          {hasActiveFilters && (
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onReset}
              className="text-xs font-medium text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 px-2 py-1 transition-colors underline underline-offset-2 whitespace-nowrap cursor-pointer"
            >
              Reset
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
