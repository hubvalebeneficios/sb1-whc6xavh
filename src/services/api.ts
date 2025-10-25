import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  login: async (username: string, password: string) => {
    const response = await api.post('/api/auth/login', { username, password });
    return response.data;
  },
  logout: async () => {
    const response = await api.post('/api/auth/logout');
    return response.data;
  },
};

export const dbService = {
  executeQuery: async (query: string) => {
    const response = await api.post('/api/db/query', { query });
    return response.data;
  },
  syncDatabase: async () => {
    const response = await api.post('/api/db/sync');
    return response.data;
  },
};

export const cmdService = {
  executeCommand: async (command: string) => {
    const response = await api.post('/api/cmd', { command });
    return response.data;
  },
};

export const uploadService = {
  uploadFile: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/api/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
  getRecentUploads: async () => {
    const response = await api.get('/api/uploads');
    return response.data;
  },
};

export default api;
