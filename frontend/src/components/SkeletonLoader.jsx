import React from 'react';

export default function SkeletonLoader({ rows = 5 }) {
  return (
    <div className="bg-slate-900/80 backdrop-blur-md rounded-xl border border-slate-800/80 overflow-hidden shadow-2xl divide-y divide-slate-800/60">
      <div className="bg-slate-950/60 px-6 py-3.5 flex gap-4">
        <div className="h-4 bg-slate-800 rounded w-1/4 animate-pulse" />
        <div className="h-4 bg-slate-800 rounded w-1/6 animate-pulse hidden md:block" />
        <div className="h-4 bg-slate-800 rounded w-1/6 animate-pulse hidden lg:block" />
        <div className="h-4 bg-slate-800 rounded w-1/6 animate-pulse hidden sm:block" />
        <div className="h-4 bg-slate-800 rounded w-1/8 animate-pulse" />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 w-1/3">
            <div className="w-10 h-10 rounded-xl bg-slate-800 animate-pulse shrink-0" />
            <div className="space-y-2 w-full">
              <div className="h-4 bg-slate-800 rounded w-3/4 animate-pulse" />
              <div className="h-3 bg-slate-800/50 rounded w-1/2 animate-pulse" />
            </div>
          </div>
          <div className="h-4 bg-slate-800 rounded w-1/6 animate-pulse hidden md:block" />
          <div className="h-4 bg-slate-800 rounded w-1/6 animate-pulse hidden lg:block" />
          <div className="h-4 bg-slate-800 rounded w-1/8 animate-pulse hidden sm:block" />
          <div className="h-6 bg-slate-800 rounded-full w-20 animate-pulse" />
          <div className="flex gap-2">
            <div className="w-8 h-8 rounded-lg bg-slate-800 animate-pulse" />
            <div className="w-8 h-8 rounded-lg bg-slate-800 animate-pulse" />
            <div className="w-8 h-8 rounded-lg bg-slate-800 animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
}
