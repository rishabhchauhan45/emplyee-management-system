import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000
});

// Response interceptor for consistent error messaging
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    let errorMessage = 'An unexpected error occurred. Please try again.';
    if (error.response && error.response.data && error.response.data.message) {
      errorMessage = error.response.data.message;
    } else if (error.message) {
      errorMessage = error.message;
    }
    return Promise.reject(new Error(errorMessage));
  }
);

export const employeeService = {
  // Get all employees with optional search & status filter
  getEmployees: async ({ search = '', status = '' } = {}) => {
    const params = {};
    if (search && search.trim()) params.search = search.trim();
    if (status && status !== 'All') params.status = status;
    const response = await apiClient.get('/employees', { params });
    return response.data;
  },

  // Get single employee
  getEmployeeById: async (id) => {
    const response = await apiClient.get(`/employees/${id}`);
    return response.data;
  },

  // Create new employee
  createEmployee: async (data) => {
    const response = await apiClient.post('/employees', data);
    return response.data;
  },

  // Update employee
  updateEmployee: async (id, data) => {
    const response = await apiClient.put(`/employees/${id}`, data);
    return response.data;
  },

  // Delete employee
  deleteEmployee: async (id) => {
    const response = await apiClient.delete(`/employees/${id}`);
    return response.data;
  }
};

export default apiClient;
