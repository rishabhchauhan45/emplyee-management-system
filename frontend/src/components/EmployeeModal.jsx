import React, { useState, useEffect } from 'react';
import { X, Loader2, AlertCircle } from 'lucide-react';

const COMMON_DEPARTMENTS = [
  'Engineering',
  'Product',
  'Design',
  'Marketing',
  'Sales',
  'Customer Support',
  'Human Resources',
  'Finance',
  'Operations',
  'Legal'
];

export default function EmployeeModal({
  isOpen,
  onClose,
  onSubmit,
  employee = null,
  loading = false,
  apiError = ''
}) {
  const isEdit = Boolean(employee);

  const initialForm = {
    name: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    joiningDate: '',
    status: 'Active'
  };

  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (employee) {
      let formattedDate = '';
      if (employee.joiningDate) {
        try {
          formattedDate = new Date(employee.joiningDate).toISOString().split('T')[0];
        } catch {
          formattedDate = employee.joiningDate;
        }
      }

      setFormData({
        name: employee.name || '',
        email: employee.email || '',
        phone: employee.phone || '',
        department: employee.department || '',
        designation: employee.designation || '',
        joiningDate: formattedDate,
        status: employee.status || 'Active'
      });
    } else {
      setFormData(initialForm);
    }
    setErrors({});
  }, [employee, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.department.trim()) {
      newErrors.department = 'Department is required';
    }

    if (!formData.designation.trim()) {
      newErrors.designation = 'Designation is required';
    }

    if (!formData.joiningDate) {
      newErrors.joiningDate = 'Joining date is required';
    }

    if (!formData.status) {
      newErrors.status = 'Status is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(formData);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-800 shadow-2xl shadow-black/80 rounded-2xl overflow-hidden animate-modal-in transform transition-all">
        {/* Header */}
        <div className="px-6 py-4.5 border-b border-slate-800/80 flex items-center justify-between bg-slate-950/50">
          <div>
            <h2 className="text-lg font-bold text-white">
              {isEdit ? 'Edit Employee Details' : 'Add New Employee'}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {isEdit
                ? 'Update workforce records for this employee.'
                : 'Fill in the information to add a team member to the system.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Global API error notification */}
        {apiError && (
          <div className="mx-6 mt-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-2.5 text-rose-300 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
            <span className="font-medium">{apiError}</span>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Name */}
            <div className="sm:col-span-2">
              <label htmlFor="name" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Full Name <span className="text-rose-400">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Alex Johnson"
                className={`w-full px-3.5 py-2.5 text-sm bg-slate-950/70 text-slate-100 placeholder-slate-500 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                  errors.name
                    ? 'border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-800 focus:border-indigo-500 focus:ring-indigo-500/20'
                }`}
              />
              {errors.name && <p className="text-xs text-rose-400 mt-1 font-medium">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Email Address <span className="text-rose-400">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="alex@company.com"
                className={`w-full px-3.5 py-2.5 text-sm bg-slate-950/70 text-slate-100 placeholder-slate-500 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                  errors.email
                    ? 'border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-800 focus:border-indigo-500 focus:ring-indigo-500/20'
                }`}
              />
              {errors.email && <p className="text-xs text-rose-400 mt-1 font-medium">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Phone Number <span className="text-rose-400">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
                className={`w-full px-3.5 py-2.5 text-sm bg-slate-950/70 text-slate-100 placeholder-slate-500 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                  errors.phone
                    ? 'border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-800 focus:border-indigo-500 focus:ring-indigo-500/20'
                }`}
              />
              {errors.phone && <p className="text-xs text-rose-400 mt-1 font-medium">{errors.phone}</p>}
            </div>

            {/* Department */}
            <div>
              <label htmlFor="department" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Department <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <input
                  id="department"
                  name="department"
                  type="text"
                  list="departments-list"
                  value={formData.department}
                  onChange={handleChange}
                  placeholder="Select or enter department"
                  className={`w-full px-3.5 py-2.5 text-sm bg-slate-950/70 text-slate-100 placeholder-slate-500 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                    errors.department
                      ? 'border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20'
                      : 'border-slate-800 focus:border-indigo-500 focus:ring-indigo-500/20'
                  }`}
                />
                <datalist id="departments-list">
                  {COMMON_DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept} />
                  ))}
                </datalist>
              </div>
              {errors.department && (
                <p className="text-xs text-rose-400 mt-1 font-medium">{errors.department}</p>
              )}
            </div>

            {/* Designation */}
            <div>
              <label htmlFor="designation" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Designation <span className="text-rose-400">*</span>
              </label>
              <input
                id="designation"
                name="designation"
                type="text"
                value={formData.designation}
                onChange={handleChange}
                placeholder="e.g. Senior Software Engineer"
                className={`w-full px-3.5 py-2.5 text-sm bg-slate-950/70 text-slate-100 placeholder-slate-500 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                  errors.designation
                    ? 'border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-800 focus:border-indigo-500 focus:ring-indigo-500/20'
                }`}
              />
              {errors.designation && (
                <p className="text-xs text-rose-400 mt-1 font-medium">{errors.designation}</p>
              )}
            </div>

            {/* Joining Date */}
            <div>
              <label htmlFor="joiningDate" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Joining Date <span className="text-rose-400">*</span>
              </label>
              <input
                id="joiningDate"
                name="joiningDate"
                type="date"
                value={formData.joiningDate}
                onChange={handleChange}
                className={`w-full px-3.5 py-2.5 text-sm bg-slate-950/70 text-slate-100 border rounded-xl focus:outline-none focus:ring-2 transition-all scheme-dark ${
                  errors.joiningDate
                    ? 'border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-800 focus:border-indigo-500 focus:ring-indigo-500/20'
                }`}
              />
              {errors.joiningDate && (
                <p className="text-xs text-rose-400 mt-1 font-medium">{errors.joiningDate}</p>
              )}
            </div>

            {/* Status */}
            <div>
              <label htmlFor="status" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Employment Status <span className="text-rose-400">*</span>
              </label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-950/70 text-slate-100 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
              >
                <option value="Active" className="bg-slate-900 text-slate-100">Active</option>
                <option value="Inactive" className="bg-slate-900 text-slate-100">Inactive</option>
              </select>
              {errors.status && <p className="text-xs text-rose-400 mt-1 font-medium">{errors.status}</p>}
            </div>
          </div>

          {/* Form Actions Footer */}
          <div className="pt-4 border-t border-slate-800/80 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2.5 text-sm font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 rounded-xl transition-all cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 hover:from-indigo-400 hover:via-purple-400 hover:to-indigo-500 active:scale-[0.98] hover:scale-[1.02] rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all cursor-pointer disabled:opacity-70"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{isEdit ? 'Save Changes' : 'Add Employee'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
