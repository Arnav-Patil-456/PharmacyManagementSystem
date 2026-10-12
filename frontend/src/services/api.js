import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const medicineAPI = {
  getAll: () => api.get("/medicines"),
  getById: (id) => api.get(`/medicines/${id}`),
  create: (medicine) => api.post("/medicines", medicine),
  update: (id, medicine) => api.put(`/medicines/${id}`, medicine),
  delete: (id) => api.delete(`/medicines/${id}`),
};

export const categoryAPI = {
  getAll: () => api.get("/categories"),
  create: (data) => api.post("/categories", data),
  delete: (id) => api.delete(`/categories/${id}`),
};

export const supplierAPI = {
  getAll: () => api.get("/suppliers"),
  create: (supplier) => api.post("/suppliers", supplier),
  delete: (id) => api.delete(`/categories/${id}`),
};

export const customerAPI = {
  getAll: () => api.get("/customers"),
  create: (customer) => api.post("/customers", customer),
  delete: (id) => api.delete(`/categories/${id}`),
};

export const purchaseAPI = {
  getAll: () => api.get("/purchases"),
  create: (purchase) => api.post("/purchases", purchase),
  delete: (id) => api.delete(`/categories/${id}`),
};

export const saleAPI = {
  getAll: () => api.get("/sales"),
  create: (sale) => api.post("/sales", sale),
  delete: (id) => api.delete(`/categories/${id}`),
};




export default api;