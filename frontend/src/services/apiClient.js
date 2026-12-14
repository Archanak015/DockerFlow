import axios from 'axios';
import { ENV } from './env';

const apiClient = axios.create({
  baseURL: ENV.apiBaseUrl,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const requestId =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `req-${Date.now()}`;
    config.headers['X-Request-Id'] = requestId;
    return config;
  },
  (error) => Promise.reject(error),
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const normalized = {
      status: error.response?.status || 0,
      message:
        error.response?.data?.message ||
        (error.code === 'ECONNABORTED'
          ? 'Request timed out. Please check if the backend server is running.'
          : error.message || 'An unexpected network error occurred.'),
      errors: error.response?.data?.errors || [],
      requestId: error.response?.data?.requestId || null,
    };
    return Promise.reject(normalized);
  },
);

export default apiClient;
