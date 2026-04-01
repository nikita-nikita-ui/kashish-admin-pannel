import api from "./axios";

// Fetch all customers
export const getCustomers = () => api.get("/api/admin/Customers");

// Fetch all sellers
export const getSellers = () => api.get("/api/admin/Sellers");

// You can add more dashboard specific calls here
export const getDashboardStats = () => api.get("/api/admin/Stats");