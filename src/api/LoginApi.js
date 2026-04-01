import api from "./axios"; // This is your axiosInstance file

/**
 * Admin Login Request
 * @param {Object} credentials - { email, password }
 */
export const adminLogin = (credentials) => api.post("/api/admin/login", credentials);

// Example of other auth-related calls
export const forgetPassword = (email) => api.post("/api/admin/forget-password", { email });