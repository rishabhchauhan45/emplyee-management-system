import React from 'react';
import { Eye, Edit, Trash2, Calendar, Phone, Mail, Building, Briefcase } from 'lucide-react';

// Generates consistent rich color pair for employee avatar in dark mode
const getAvatarColor = (name = '') => {
  const colors = [
    { bg: 'bg-indigo-950/80', text: 'text-indigo-300', border: 'border-indigo-500/40 ring-1 ring-indigo-500/20' },
    { bg: 'bg-cyan-950/80', text: 'text-cyan-300', border: 'border-cyan-500/40 ring-1 ring-cyan-500/20' },
    { bg: 'bg-emerald-950/80', text: 'text-emerald-300', border: 'border-emerald-500/40 ring-1 ring-emerald-500/20' },
    { bg: 'bg-purple-950/80', text: 'text-purple-300', border: 'border-purple-500/40 ring-1 ring-purple-500/20' },
    { bg: 'bg-amber-950/80', text: 'text-amber-300', border: 'border-amber-500/40 ring-1 ring-amber-500/20' },
    { bg: 'bg-rose-950/80', text: 'text-rose-300', border: 'border-rose-500/40 ring-1 ring-rose-500/20' },
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % colors.length;
  return colors[index];
};

const getInitials = (name = '') => {
  const parts = name.trim().split(' ');
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

export default function EmployeeTable({
  employees,
  onView,
  onEdit,
  onDelete
}) {
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  return (
    <div className="bg-slate-900/80 backdrop-blur-md rounded-xl border border-slate-800/80 shadow-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-950/60 border-b border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              <th scope="col" className="py-3.5 pl-6 pr-4">Employee</th>
              <th scope="col" className="py-3.5 px-4 hidden md:table-cell">Phone</th>
              <th scope="col" className="py-3.5 px-4">Department</th>
              <th scope="col" className="py-3.5 px-4 hidden lg:table-cell">Designation</th>
              <th scope="col" className="py-3.5 px-4 hidden sm:table-cell">Joining Date</th>
              <th scope="col" className="py-3.5 px-4">Status</th>
              <th scope="col" className="py-3.5 pl-4 pr-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-sm">
            {employees.map((emp) => {
              const avatar = getAvatarColor(emp.name);
              const isActive = emp.status === 'Active';

              return (
                <tr
                  key={emp._id}
                  className="hover:bg-slate-800/40 transition-colors duration-150 group"
                >
                  {/* Name + Email + Avatar */}
                  <td className="py-4 pl-6 pr-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs border shadow-sm ${avatar.bg} ${avatar.text} ${avatar.border} shrink-0 transition-transform group-hover:scale-105 duration-200`}
                      >
                        {getInitials(emp.name)}
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-100 group-hover:text-white truncate flex items-center gap-1.5 transition-colors">
                          {emp.name}
                        </div>
                        <div className="text-xs text-slate-400 truncate flex items-center gap-1.5 mt-0.5">
                          <Mail className="w-3.5 h-3.5 shrink-0 text-slate-500" />
                          <span className="truncate">{emp.email}</span>
                        </div>
                        {/* Mobile designation fallback */}
                        <div className="text-[11px] text-slate-400 lg:hidden mt-0.5">
                          {emp.designation}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Phone */}
                  <td className="py-4 px-4 text-slate-300 hidden md:table-cell whitespace-nowrap">
                    <div className="flex items-center gap-1.5 text-xs font-medium">
                      <Phone className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span>{emp.phone}</span>
                    </div>
                  </td>

                  {/* Department */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                      <Building className="w-3 h-3 text-indigo-400" />
                      {emp.department}
                    </span>
                  </td>

                  {/* Designation */}
                  <td className="py-4 px-4 text-slate-300 hidden lg:table-cell whitespace-nowrap font-medium text-xs">
                    <div className="flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-slate-500" />
                      <span>{emp.designation}</span>
                    </div>
                  </td>

                  {/* Joining Date */}
                  <td className="py-4 px-4 text-slate-400 hidden sm:table-cell whitespace-nowrap text-xs">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" />
                      <span>{formatDate(emp.joiningDate)}</span>
                    </div>
                  </td>

                  {/* Status Badge */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    {isActive ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shadow-xs shadow-emerald-500/10">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/30 shadow-xs shadow-rose-500/10">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                        Inactive
                      </span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="py-4 pl-4 pr-6 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1.5">
                      {/* View Button */}
                      <button
                        type="button"
                        onClick={() => onView(emp)}
                        className="p-1.5 text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500/20 border border-transparent rounded-lg transition-all duration-150 hover:scale-110 active:scale-95 cursor-pointer"
                        title="View Details"
                        aria-label="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      {/* Edit Button */}
                      <button
                        type="button"
                        onClick={() => onEdit(emp)}
                        className="p-1.5 text-slate-400 hover:text-amber-400 hover:bg-amber-500/10 hover:border-amber-500/20 border border-transparent rounded-lg transition-all duration-150 hover:scale-110 active:scale-95 cursor-pointer"
                        title="Edit Employee"
                        aria-label="Edit Employee"
                      >
                        <Edit className="w-4 h-4" />
                      </button>

                      {/* Delete Button */}
                      <button
                        type="button"
                        onClick={() => onDelete(emp)}
                        className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 hover:border-rose-500/20 border border-transparent rounded-lg transition-all duration-150 hover:scale-110 active:scale-95 cursor-pointer"
                        title="Delete Employee"
                        aria-label="Delete Employee"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      <div className="px-6 py-3.5 bg-slate-950/40 border-t border-slate-800/80 text-xs text-slate-400 flex items-center justify-between">
        <span>Showing <strong className="text-slate-200">{employees.length}</strong> employee{employees.length === 1 ? '' : 's'}</span>
        <span className="text-slate-500">Sorted by newest first</span>
      </div>
    </div>
  );
}
