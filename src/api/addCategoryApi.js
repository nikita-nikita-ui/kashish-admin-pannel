import api from "./axios"; // Adjust path to where your axiosInstance is defined

// --- GET ALL ---
export const getCategories = () => api.get("/api/admin/categories");
export const getColors = () => api.get("/api/admin/colors");
export const getSizes = () => api.get("/api/admin/sizes");
export const getSpecifications = () => api.get("/api/admin/specifications");

// --- ADD NEW ---
export const addCategory = (name) => api.post("/api/admin/add-category", { categories: [name] });
export const addColor = (name) => api.post("/api/admin/add-color", { colors: [name] });
export const addSize = (name) => api.post("/api/admin/add-size", { sizes: [name] });
export const addSpecification = (name) => api.post("/api/admin/add-specification", { specifications: [name] });

// --- DELETE ---
export const deleteCategory = (id) => api.delete(`/api/admin/delete-category/${id}`);
export const deleteColor = (id) => api.delete(`/api/admin/delete-color/${id}`);
export const deleteSize = (id) => api.delete(`/api/admin/delete-size/${id}`);
export const deleteSpecification = (id) => api.delete(`/api/admin/delete-specification/${id}`);

// --- UPDATE ---
// Note: Keeping the key 'cetegory' as per your original fetch logic
export const updateCategory = (id, value) => api.post(`/api/admin/update-category/${id}`, { cetegory: value });
export const updateColor = (id, value) => api.post(`/api/admin/update-color/${id}`, { color: value });
export const updateSize = (id, value) => api.post(`/api/admin/update-size/${id}`, { size: value });
export const updateSpecification = (id, value) => api.post(`/api/admin/update-specification/${id}`, { specification: value });