
import api from "./api";

export const registerUser = async (userData) => {
  try {
    const response = await api.post("/register", userData);
    return response.data;
  } catch (error) {
    if (error.response?.status === 422) {
      console.error("Errores de validación:", error.response.data.errors);
    }
    throw error;
  }
};

export const loginUser = async (credentials) => {
  const response = await api.post("/login", credentials);
  return response;
};

export const logoutUser = async () => {
  const response = await api.delete("/logout");
  return response.data;
};
