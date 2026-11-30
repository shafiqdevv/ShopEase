
import api from "./api";

// Register a new user
export const registerUser = (data) => {
  return api.post("register/", data);
};

// Login user
export const loginUser = (data) => {
  return api.post("token/", data);
};

// Refresh access token
export const refreshToken = (refresh) => {
  return api.post("token/refresh/", { refresh });
};
