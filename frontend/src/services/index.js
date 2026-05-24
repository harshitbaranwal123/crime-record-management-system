import api from './api';

export const authService = {
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  register: async (firstName, lastName, email, password, role = 'public') => {
    const response = await api.post('/auth/register', {
      firstName,
      lastName,
      email,
      password,
      role,
    });
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },
};

export const firService = {
  getFIRs: async (page = 1, limit = 10) => {
    const response = await api.get(`/firs?page=${page}&limit=${limit}`);
    return response.data;
  },

  getFIRById: async (id) => {
    const response = await api.get(`/firs/${id}`);
    return response.data;
  },

  createFIR: async (data) => {
    const response = await api.post('/firs', data);
    return response.data;
  },

  updateFIR: async (id, data) => {
    const response = await api.put(`/firs/${id}`, data);
    return response.data;
  },

  deleteFIR: async (id) => {
    const response = await api.delete(`/firs/${id}`);
    return response.data;
  },
};

export const criminalService = {
  getCriminals: async (page = 1, limit = 10) => {
    const response = await api.get(`/criminals?page=${page}&limit=${limit}`);
    return response.data;
  },

  getCriminalById: async (id) => {
    const response = await api.get(`/criminals/${id}`);
    return response.data;
  },

  createCriminal: async (data) => {
    const response = await api.post('/criminals', data);
    return response.data;
  },

  updateCriminal: async (id, data) => {
    const response = await api.put(`/criminals/${id}`, data);
    return response.data;
  },

  deleteCriminal: async (id) => {
    const response = await api.delete(`/criminals/${id}`);
    return response.data;
  },
};

export const complaintService = {
  getComplaints: async (page = 1, limit = 10) => {
    const response = await api.get(`/complaints?page=${page}&limit=${limit}`);
    return response.data;
  },

  createComplaint: async (data) => {
    const response = await api.post('/complaints', data);
    return response.data;
  },
};

export const analyticsService = {
  getAnalytics: async () => {
    const response = await api.get('/analytics');
    return response.data;
  },
};
