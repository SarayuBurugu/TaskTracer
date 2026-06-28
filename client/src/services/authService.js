import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const authApi = axios.create({
  baseURL: `${API_URL}/auth`,
  headers: { 'Content-Type': 'application/json' },
});

const authService = {
  register: (data) => authApi.post('/register', data),
  login: (data) => authApi.post('/login', data),
  getMe: (token) =>
    authApi.get('/me', { headers: { Authorization: `Bearer ${token}` } }),
};

export default authService;
