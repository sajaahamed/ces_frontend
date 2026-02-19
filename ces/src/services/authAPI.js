import apiClient from './apiClient';

const authAPI = {
  // Register a new user
  register: (firstName, lastName, email, password, role) =>
    apiClient.post('/auth/register', {
      firstName,
      lastName,
      email,
      password,
      role,
    }),

  // Login user
  login: (email, password) =>
    apiClient.post('/auth/login', {
      email,
      password,
    }),

  // Verify OTP
  verifyOtp: (email, otp) =>
    apiClient.post('/auth/verify-otp', {
      email,
      otp,
    }),

  // Send password reset OTP
  forgotPassword: (email) =>
    apiClient.post('/auth/forgot-password', {
      email,
    }),

  // Reset password
  resetPassword: (email, otp, newPassword) =>
    apiClient.post('/auth/reset-password', {
      email,
      otp,
      newPassword,
    }),

  // Logout
  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  },

  // Store token
  setToken: (token) => {
    localStorage.setItem('authToken', token);
  },

  // Get stored token
  getToken: () => localStorage.getItem('authToken'),

  // Check if user is authenticated
  isAuthenticated: () => !!localStorage.getItem('authToken'),
};

export default authAPI;
