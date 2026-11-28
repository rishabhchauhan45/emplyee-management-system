import React from 'react';
import { UserPlus, SearchX, Users } from 'lucide-react';

export default function EmptyState({ hasFilters, onReset, onAddClick }) {
  return (
    <div className="bg-slate-900/80 backdrop-blur-md rounded-xl border border-slate-800/80 p-12 text-center shadow-2xl">
      <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center text-indigo-400 shadow-inner">
        {hasFilters ? <SearchX className="w-8 h-8" /> : <Users className="w-8 h-8" />}
      </div>

      <h3 className="text-base font-bold text-white mb-1.5">
        {hasFilters ? 'No matching employees found' : 'No employees in directory'}
      </h3>

      <p className="text-sm text-slate-400 max-w-sm mx-auto mb-6">
        {hasFilters
          ? "We couldn't find any employees matching your current search or filter criteria. Try adjusting them."
          : 'Your organization directory is currently empty. Get started by adding your first team member.'}
      </p>

      {hasFilters ? (
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 rounded-xl transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
        >
          Clear all filters
        </button>
      ) : (
        <button
          type="button"
          onClick={onAddClick}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 hover:from-indigo-400 hover:via-purple-400 hover:to-indigo-500 rounded-xl transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          <span>Add First Employee</span>
        </button>
      )}
    </div>
  );
}
