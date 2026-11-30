
import api from "./api";

// Get all products or filtered products
export function getProducts(params = {}) {
  return api.get("products/", { params });
}

// Create a product
export function createProduct(data) {
  return api.post("products/", data);
}

// Update a product
export function updateProduct(id, data) {
  return api.put(`products/${id}/`, data);
}

// Delete a product
export function deleteProduct(id) {
  return api.delete(`products/${id}/`);
}
