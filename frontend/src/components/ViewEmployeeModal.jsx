import React from 'react';
import { X, Mail, Phone, Building, Briefcase, Calendar, Clock, Edit2 } from 'lucide-react';

export default function ViewEmployeeModal({
  isOpen,
  onClose,
  employee,
  onEdit
}) {
  if (!isOpen || !employee) return null;

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  const formatTimestamp = (dateString) => {
    if (!dateString) return '-';
    try {
      return new Date(dateString).toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return dateString;
    }
  };

  const isActive = employee.status === 'Active';

  const getInitials = (name = '') => {
    const parts = name.trim().split(' ');
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 shadow-2xl shadow-black/80 rounded-2xl overflow-hidden animate-modal-in transform transition-all">
        {/* Banner with Profile Hero */}
        <div className="relative bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 border-b border-slate-800/80 p-6 text-white overflow-hidden">
          {/* Subtle glow accent in banner */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />

          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white hover:bg-slate-800/60 rounded-lg transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-4 relative">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-indigo-500 text-white flex items-center justify-center font-bold text-xl shadow-lg shadow-indigo-500/30 ring-2 ring-white/20">
              {getInitials(employee.name)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-white">{employee.name}</h3>
                {isActive ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Active
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                    Inactive
                  </span>
                )}
              </div>
              <p className="text-indigo-200/90 text-sm font-medium mt-0.5">
                {employee.designation} &bull; {employee.department}
              </p>
            </div>
          </div>
        </div>

        {/* Content Details Grid */}
        <div className="p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Email */}
            <div className="bg-slate-950/60 rounded-xl p-3.5 border border-slate-800/80">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Email Address
              </span>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-200 break-all">
                <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                <a href={`mailto:${employee.email}`} className="hover:text-indigo-300 transition-colors">
                  {employee.email}
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-slate-950/60 rounded-xl p-3.5 border border-slate-800/80">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Phone Number
              </span>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                <Phone className="w-4 h-4 text-indigo-400 shrink-0" />
                <a href={`tel:${employee.phone}`} className="hover:text-indigo-300 transition-colors">
                  {employee.phone}
                </a>
              </div>
            </div>

            {/* Department */}
            <div className="bg-slate-950/60 rounded-xl p-3.5 border border-slate-800/80">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Department
              </span>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                <Building className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>{employee.department}</span>
              </div>
            </div>

            {/* Designation */}
            <div className="bg-slate-950/60 rounded-xl p-3.5 border border-slate-800/80">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Designation
              </span>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                <Briefcase className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>{employee.designation}</span>
              </div>
            </div>

            {/* Joining Date */}
            <div className="bg-slate-950/60 rounded-xl p-3.5 border border-slate-800/80">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Joining Date
              </span>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                <Calendar className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>{formatDate(employee.joiningDate)}</span>
              </div>
            </div>

            {/* Record Created */}
            <div className="bg-slate-950/60 rounded-xl p-3.5 border border-slate-800/80">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Record Added
              </span>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <Clock className="w-4 h-4 text-slate-500 shrink-0" />
                <span>{formatTimestamp(employee.createdAt)}</span>
              </div>
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 rounded-xl transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onEdit(employee);
              }}
              className="inline-flex items-center gap-2 px-4.5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 rounded-xl shadow-md shadow-indigo-500/25 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Edit2 className="w-4 h-4" />
              <span>Edit Employee</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
