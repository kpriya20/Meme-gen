import axios from 'axios';

// Get base URL from environment or fallback to localhost
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

let accessToken = '';

export const setAccessToken = (token) => {
  accessToken = token;
};

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  withCredentials: true, // Send refresh cookies automatically
  headers: {
    'Content-Type': 'application/json',
  }
});

apiClient.interceptors.request.use(
  (config) => {
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const memeApi = {
  /**
   * Fetch random pool of memes from default subreddits
   * @param {number} count 
   */
  getDefaultMemes: async (count = 12) => {
    try {
      const response = await apiClient.get(`/memes?count=${count}`);
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  },

  /**
   * Fetch memes from a specific subreddit
   * @param {string} subreddit 
   * @param {number} count 
   */
  getSubredditMemes: async (subreddit, count = 12) => {
    try {
      const response = await apiClient.get(`/memes/${subreddit}?count=${count}`);
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  },

  /**
   * Fetch a list of random memes
   * @param {number} count 
   */
  getRandomMemes: async (count = 12) => {
    try {
      const response = await apiClient.get(`/memes/random/${count}`);
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  }
};

function handleApiError(error) {
  console.error('API Call failed:', error);
  const message = error.response?.data?.message || error.message || 'Network error occurred';
  throw new Error(message);
}
export default apiClient;
