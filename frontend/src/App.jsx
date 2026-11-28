import React, { useState, useEffect, useMemo, useCallback } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import SearchFilterBar from './components/SearchFilterBar';
import EmployeeTable from './components/EmployeeTable';
import EmployeeModal from './components/EmployeeModal';
import ViewEmployeeModal from './components/ViewEmployeeModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import SkeletonLoader from './components/SkeletonLoader';
import EmptyState from './components/EmptyState';
import { employeeService } from './services/api';

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Modal States
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [formApiError, setFormApiError] = useState('');

  const [viewingEmployee, setViewingEmployee] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  const [deletingEmployee, setDeletingEmployee] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Fetch employees from API
  const loadEmployees = useCallback(async (searchQuery = search, status = statusFilter) => {
    try {
      setLoading(true);
      const res = await employeeService.getEmployees({
        search: searchQuery,
        status: status === 'All' ? '' : status
      });
      if (res && res.data) {
        setEmployees(res.data);
      }
    } catch (err) {
      toast.error(err.message || 'Failed to load employees');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  // Fetch all employees initially or when filters change
  useEffect(() => {
    const timer = setTimeout(() => {
      loadEmployees(search, statusFilter);
    }, 250);

    return () => clearTimeout(timer);
  }, [search, statusFilter, loadEmployees]);

  // Dynamic summary stats from full directory
  const [fullList, setFullList] = useState([]);
  const refreshFullDirectoryCounts = useCallback(async () => {
    try {
      const res = await employeeService.getEmployees();
      if (res && res.data) {
        setFullList(res.data);
      }
    } catch {
      // Silently ignore secondary count failure
    }
  }, []);

  useEffect(() => {
    refreshFullDirectoryCounts();
  }, [refreshFullDirectoryCounts]);

  const { totalCount, activeCount, inactiveCount } = useMemo(() => {
    const source = fullList.length > 0 ? fullList : employees;
    const total = source.length;
    const active = source.filter((e) => e.status === 'Active').length;
    const inactive = source.filter((e) => e.status === 'Inactive').length;
    return { totalCount: total, activeCount: active, inactiveCount: inactive };
  }, [fullList, employees]);

  // Handlers for Add/Edit
  const handleOpenAdd = () => {
    setEditingEmployee(null);
    setFormApiError('');
    setIsFormModalOpen(true);
  };

  const handleOpenEdit = (employee) => {
    setEditingEmployee(employee);
    setFormApiError('');
    setIsFormModalOpen(true);
  };

  const handleFormSubmit = async (formData) => {
    setFormLoading(true);
    setFormApiError('');
    try {
      if (editingEmployee) {
        await employeeService.updateEmployee(editingEmployee._id, formData);
        toast.success('Employee updated successfully!');
      } else {
        await employeeService.createEmployee(formData);
        toast.success('Employee added successfully!');
      }
      setIsFormModalOpen(false);
      loadEmployees(search, statusFilter);
      refreshFullDirectoryCounts();
    } catch (err) {
      setFormApiError(err.message || 'Operation failed. Please check the inputs.');
      toast.error(err.message || 'Failed to save employee details');
    } finally {
      setFormLoading(false);
    }
  };

  // Handlers for View Details
  const handleOpenView = (employee) => {
    setViewingEmployee(employee);
    setIsViewModalOpen(true);
  };

  // Handlers for Delete
  const handleOpenDelete = (employee) => {
    setDeletingEmployee(employee);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deletingEmployee) return;
    setDeleteLoading(true);
    try {
      await employeeService.deleteEmployee(deletingEmployee._id);
      toast.success(`${deletingEmployee.name} deleted successfully!`);
      setIsDeleteModalOpen(false);
      setDeletingEmployee(null);
      loadEmployees(search, statusFilter);
      refreshFullDirectoryCounts();
    } catch (err) {
      toast.error(err.message || 'Failed to delete employee');
    } finally {
      setDeleteLoading(false);
    }
  };

  // Reset all filters
  const handleResetFilters = () => {
    setSearch('');
    setStatusFilter('All');
  };

  const hasActiveFilters = Boolean(search.trim()) || statusFilter !== 'All';

  return (
    <div className="min-h-screen bg-[#090D16] text-slate-100 flex flex-col relative selection:bg-indigo-500 selection:text-white">
      {/* Background radial gradient mesh glow */}
      <div className="pointer-events-none absolute -top-40 left-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[128px]" />
      <div className="pointer-events-none absolute -top-20 right-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[128px]" />

      {/* Dark Theme Toast Notifications Container */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            background: '#0F172A',
            color: '#F8FAFC',
            borderRadius: '12px',
            border: '1px solid #1E293B',
            fontSize: '13px',
            fontWeight: 500,
            padding: '12px 18px',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.5)'
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#0F172A'
            }
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#0F172A'
            }
          }
        }}
      />

      {/* Top Navbar Header */}
      <Header onAddClick={handleOpenAdd} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 relative z-10">
        {/* Summary Stat Strip (with interactive click-to-filter support) */}
        <section aria-label="Workforce Statistics">
          <SummaryCards
            total={totalCount}
            active={activeCount}
            inactive={inactiveCount}
            activeFilter={statusFilter}
            onSelectStatus={setStatusFilter}
            loading={loading && employees.length === 0}
          />
        </section>

        {/* Search & Filter Bar */}
        <section aria-label="Search and Filter">
          <SearchFilterBar
            search={search}
            onSearchChange={setSearch}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            totalResults={employees.length}
            onReset={handleResetFilters}
          />
        </section>

        {/* Directory Content Table or Empty/Loading State */}
        <section aria-label="Employees Directory">
          {loading && employees.length === 0 ? (
            <SkeletonLoader rows={6} />
          ) : employees.length === 0 ? (
            <EmptyState
              hasFilters={hasActiveFilters}
              onReset={handleResetFilters}
              onAddClick={handleOpenAdd}
            />
          ) : (
            <EmployeeTable
              employees={employees}
              onView={handleOpenView}
              onEdit={handleOpenEdit}
              onDelete={handleOpenDelete}
            />
          )}
        </section>
      </main>

      {/* Modals */}
      <EmployeeModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        onSubmit={handleFormSubmit}
        employee={editingEmployee}
        loading={formLoading}
        apiError={formApiError}
      />

      <ViewEmployeeModal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        employee={viewingEmployee}
        onEdit={handleOpenEdit}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        employee={deletingEmployee}
        loading={deleteLoading}
      />
    </div>
  );
}
