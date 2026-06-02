import apiClient, { setAccessToken } from './api';

export const authService = {
  /**
   * Register a new user
   */
  register: async (name, username, email, password) => {
    try {
      const response = await apiClient.post('/auth/register', { name, username, email, password });
      if (response.data?.accessToken) {
        setAccessToken(response.data.accessToken);
      }
      return response.data;
    } catch (error) {
      handleAuthError(error);
    }
  },

  /**
   * Log in user
   */
  login: async (email, password) => {
    try {
      const response = await apiClient.post('/auth/login', { email, password });
      if (response.data?.accessToken) {
        setAccessToken(response.data.accessToken);
      }
      return response.data;
    } catch (error) {
      handleAuthError(error);
    }
  },

  /**
   * Refresh access token (Silent refresh)
   */
  refresh: async () => {
    try {
      const response = await apiClient.post('/auth/refresh');
      if (response.data?.accessToken) {
        setAccessToken(response.data.accessToken);
      }
      return response.data;
    } catch (error) {
      // Clear token store on refresh failure
      setAccessToken('');
      handleAuthError(error);
    }
  },

  /**
   * Request password reset
   */
  forgotPassword: async (email) => {
    try {
      const response = await apiClient.post('/auth/forgot-password', { email });
      return response.data;
    } catch (error) {
      handleAuthError(error);
    }
  },

  /**
   * Log out user
   */
  logout: async () => {
    try {
      const response = await apiClient.post('/auth/logout');
      setAccessToken('');
      return response.data;
    } catch (error) {
      setAccessToken('');
      handleAuthError(error);
    }
  }
};

function handleAuthError(error) {
  console.error('Auth request failed:', error);
  const message = error.response?.data?.message || error.message || 'Authentication error occurred';
  throw new Error(message);
}
