import api from "./api";

export function getProducts(){
    api.get("products/");
}

export function createProduct(data){
    api.post("products/", data);
}

export function updateProduct(id, data){
    api.put(`products/${id}/`, data);
}

export function deleteProduct(id){
    api.delete(`products/${id}/`);
}

export function getCategories(){
    api.get("categories/");
}

export function createCategory(data){
    api.post("categories/", data);
}

export function updateCategory(id, data){
    api.put(`categories/${id}/`, data);
}

export function deleteCategory(id){
    api.delete(`categories/${id}/`);
}