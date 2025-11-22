import axios from 'axios';

const API_URL = 'http://localhost:5000/api/tasks';
const LOGS_URL = 'http://localhost:5000/api/logs';

// Auth helper
const getAuthToken = () => {
  return localStorage.getItem("authToken");
};

// EXPORT these auth functions
export const isAuthenticated = () => {
  return !!getAuthToken();
};

export const login = async (username, password) => {
  const token = btoa(`${username}:${password}`);
  localStorage.setItem("authToken", token);
  return true;
};


// export const logout = () => {
//   localStorage.removeItem('authToken');
// };

export const logout = () => {
  localStorage.removeItem("authToken");
  window.location.replace("/login"); // forced redirect
};


// Create axios instance
const apiClient = axios.create();

// Add auth interceptor
apiClient.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers['Authorization'] = `Basic ${token}`;
      config.headers['Content-Type'] = 'application/json';
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle 401 errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Your existing exports
export const getTasks = async (query = '', page = 1, limit = 5) => {
  const response = await apiClient.get(API_URL, {
    params: { q: query, page, limit }
  });
  return response.data;
};

export const createTask = async (taskData) => {
  const response = await apiClient.post(API_URL, taskData);
  return response.data;
};

export const updateTask = async (id, taskData) => {
  const response = await apiClient.put(`${API_URL}/${id}`, taskData);
  return response.data;
};

export const deleteTask = async (id) => {
  const response = await apiClient.delete(`${API_URL}/${id}`);
  return response.data;
};

export const getLogs = async () => {
  const response = await apiClient.get(LOGS_URL);
  return response.data;
};