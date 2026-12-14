import apiClient from './apiClient';

export const systemService = {
  async getInfo() {
    const { data } = await apiClient.get('/');
    return data;
  },

  async getHealth() {
    const { data } = await apiClient.get('/health');
    return data;
  },

  async getMetricsText() {
    const { data } = await apiClient.get('/metrics', {
      responseType: 'text',
      headers: { Accept: 'text/plain' },
    });
    return data;
  },
};

export const userService = {
  async getAll() {
    const { data } = await apiClient.get('/users');
    return data;
  },

  async getById(id) {
    const { data } = await apiClient.get(`/users/${encodeURIComponent(id)}`);
    return data;
  },

  async create(payload) {
    const { data } = await apiClient.post('/users', payload);
    return data;
  },

  async update(id, payload) {
    const { data } = await apiClient.put(`/users/${encodeURIComponent(id)}`, payload);
    return data;
  },

  async remove(id) {
    const { data } = await apiClient.delete(`/users/${encodeURIComponent(id)}`);
    return data;
  },
};
