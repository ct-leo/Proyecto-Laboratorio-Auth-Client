import api from "../../auth/services/api";

export const getUserProfile = async () => {
  try {
    const res = await api.get("/profile");
    return res; 
  } catch (error) {
    console.error("Error obteniendo perfil:", error);
    throw error;
  }
};