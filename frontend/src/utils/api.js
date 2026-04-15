import axios from 'axios';

const api = axios.create({ baseURL: '/api' });
const auth = axios.create({ baseURL: '/auth' });

// Attach JWT to every request
const addAuth = (config) => {
  const token = localStorage.getItem('sb_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
};
api.interceptors.request.use(addAuth);
auth.interceptors.request.use(addAuth);

// Auto-logout on 401
const handle401 = (error) => {
  if (error.response?.status === 401) {
    localStorage.removeItem('sb_token');
    window.location.href = '/login';
  }
  return Promise.reject(error);
};
api.interceptors.response.use(r => r, handle401);

export const authAPI = {
  register: (data) => auth.post('/register', data),
  login:    (data) => auth.post('/login', data),
  me:       ()     => auth.get('/me'),
  update:   (data) => auth.put('/update-profile', data),
};

export const mainAPI = {
  analyze:         (data) => api.post('/analyze', data),
  recommendations: (data) => api.post('/recommendations', data),
  dashboard:       ()     => api.get('/dashboard'),
  roadmap:         ()     => api.get('/roadmap'),
  updateRoadmap:   (id,data) => api.put(`/roadmap/${id}/status`, data),
  progress:        ()     => api.get('/progress'),
  upsertProgress:  (data) => api.post('/progress', data),
  getQuiz:         (skill) => api.get(`/quiz/${encodeURIComponent(skill)}`),
  submitQuiz:      (data)  => api.post('/quiz/submit', data),
  quizHistory:     ()      => api.get('/quiz/history'),
};

export default api;
