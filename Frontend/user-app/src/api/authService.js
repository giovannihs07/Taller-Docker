import { apiClient } from './client';

export const authService = {
  login(credentials) {
    return apiClient.post('/auth/login', credentials);
  },
};
