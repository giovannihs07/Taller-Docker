import { apiClient } from './client';

export const userService = {
  register(userData) {
    return apiClient.post('/users/register', userData);
  },

  getByEmail(email) {
    return apiClient.get(`/users/by-email?email=${encodeURIComponent(email)}`);
  },

  listAll() {
    return apiClient.get('/users');
  },
};
