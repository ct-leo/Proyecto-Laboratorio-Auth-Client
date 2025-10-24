import { useEffect, useState, useCallback } from "react";
import { getUserProfile } from "../service/profileService";

export const useProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProfile = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getUserProfile();
      const data = res.data?.data ?? res.data;
      setProfile(data);
    } catch (err) {
      console.error("Error al obtener el perfil:", err);
      setError(err.response?.data?.message || "Error al cargar el perfil.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  return {
    profile,
    loading,
    error,
    refresh: fetchProfile,
  };
};
