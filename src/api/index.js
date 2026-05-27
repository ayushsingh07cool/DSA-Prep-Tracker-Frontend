import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || error.message || 'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

// Problem API calls
export const problemsApi = {
  getAll: (params = {}) => api.get('/problems', { params }),
  getById: (id) => api.get(`/problems/${id}`),
  create: (data) => api.post('/problems', data),
  update: (id, data) => api.put(`/problems/${id}`, data),
  delete: (id) => api.delete(`/problems/${id}`),
  updateStatus: (id, status) => api.patch(`/problems/${id}/status`, { status }),
  markRevised: (id) => api.patch(`/problems/${id}/revise`),
  toggleFavorite: (id) => api.patch(`/problems/${id}/favorite`),
  getRevisionDue: () => api.get('/problems/revision/due'),
  getDashboardStats: () => api.get('/problems/stats/dashboard'),
};

export default api;
