import React from 'react';
import { motion } from 'framer-motion';
import { Users, UserCheck, UserX } from 'lucide-react';

export default function SummaryCards({ total, active, inactive, loading, activeFilter = 'All', onSelectStatus }) {
  const cards = [
    {
      id: 'All',
      title: 'Total Employees',
      value: total,
      subtext: 'Registered workforce',
      icon: Users,
      iconContainer: 'bg-indigo-50 text-indigo-600 border-indigo-200/70 dark:bg-indigo-500/10 dark:text-indigo-400 dark:border-indigo-500/20 group-hover:bg-indigo-100 dark:group-hover:bg-indigo-500/20',
      valueColor: 'text-slate-900 dark:text-white',
      accentGlow: 'hover:border-indigo-400 dark:hover:border-indigo-500/50 hover:shadow-indigo-500/10',
      activeRing: activeFilter === 'All' ? 'ring-2 ring-indigo-500 border-indigo-500/50 bg-indigo-50/20 dark:bg-slate-900/90' : '',
      hasPulse: false
    },
    {
      id: 'Active',
      title: 'Active Employees',
      value: active,
      subtext: 'Currently on duty',
      icon: UserCheck,
      iconContainer: 'bg-emerald-50 text-emerald-600 border-emerald-200/70 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20 group-hover:bg-emerald-100 dark:group-hover:bg-emerald-500/20',
      valueColor: 'text-emerald-700 dark:text-emerald-400',
      accentGlow: 'hover:border-emerald-400 dark:hover:border-emerald-500/50 hover:shadow-emerald-500/10',
      activeRing: activeFilter === 'Active' ? 'ring-2 ring-emerald-500 border-emerald-500/50 bg-emerald-50/20 dark:bg-slate-900/90' : '',
      hasPulse: true
    },
    {
      id: 'Inactive',
      title: 'Inactive Employees',
      value: inactive,
      subtext: 'On leave or departed',
      icon: UserX,
      iconContainer: 'bg-rose-50 text-rose-600 border-rose-200/70 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20 group-hover:bg-rose-100 dark:group-hover:bg-rose-500/20',
      valueColor: 'text-rose-700 dark:text-rose-400',
      accentGlow: 'hover:border-rose-400 dark:hover:border-rose-500/50 hover:shadow-rose-500/10',
      activeRing: activeFilter === 'Inactive' ? 'ring-2 ring-rose-500 border-rose-500/50 bg-rose-50/20 dark:bg-slate-900/90' : '',
      hasPulse: false
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.08 }}
            whileHover={{ y: -4, transition: { duration: 0.15 } }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectStatus && onSelectStatus(card.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectStatus && onSelectStatus(card.id);
              }
            }}
            title={`Filter by ${card.title}`}
            className={`group relative rounded-2xl bg-white dark:bg-slate-900/80 backdrop-blur-md p-5 border border-slate-200/80 dark:border-slate-800/80 shadow-xs dark:shadow-xl hover:shadow-md transition-all duration-200 flex items-center justify-between cursor-pointer ${card.activeRing} ${card.accentGlow}`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {card.title}
                </p>
                {card.hasPulse && (
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                )}
              </div>

              {loading ? (
                <div className="h-8 w-16 bg-slate-200 dark:bg-slate-800 rounded-md animate-pulse my-1" />
              ) : (
                <div className="flex items-baseline gap-2">
                  <span className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${card.valueColor}`}>
                    {card.value}
                  </span>
                  <span className="text-xs text-slate-400 dark:text-slate-500 font-normal">
                    members
                  </span>
                </div>
              )}
              <p className="text-xs text-slate-500 dark:text-slate-400">{card.subtext}</p>
            </div>

            <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-200 shadow-xs ${card.iconContainer}`}>
              <Icon className="w-6 h-6 transition-transform group-hover:scale-110 duration-200" />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
