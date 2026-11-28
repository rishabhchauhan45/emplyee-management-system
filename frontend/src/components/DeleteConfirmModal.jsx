import React from 'react';
import { AlertTriangle, Loader2 } from 'lucide-react';

export default function DeleteConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  employee,
  loading = false
}) {
  if (!isOpen || !employee) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 shadow-2xl shadow-black/90 rounded-2xl overflow-hidden animate-modal-in transform transition-all p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>

          <div className="space-y-2 flex-1">
            <h3 className="text-base font-bold text-white">
              Delete Employee Record
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Are you sure you want to delete <span className="font-semibold text-white">{employee.name}</span>? This action cannot be undone and will permanently remove their records from the system.
            </p>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 rounded-xl transition-colors cursor-pointer disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4.5 py-2 text-sm font-semibold text-white bg-rose-600 hover:bg-rose-500 active:scale-[0.98] hover:scale-[1.02] rounded-xl shadow-lg shadow-rose-600/30 transition-all cursor-pointer disabled:opacity-70"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>Delete Employee</span>
          </button>
        </div>
      </div>
    </div>
  );
}
