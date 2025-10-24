import { motion } from "framer-motion";
import { useProfile } from "../hooks/useProfile";
import { useAuth } from "../../auth/hooks/useAuth";
import { Loader2, Mail, Phone, User, Globe, Shield, IdCard } from "lucide-react";
import { Navigate } from "react-router-dom";

export default function Profile() {
  const { profile, loading, error, refresh } = useProfile();
  const { user, logout } = useAuth();

  if (!user) return <Navigate to="/login" />;

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error("Error al cerrar sesión:", err);
      alert("Hubo un problema al cerrar sesión.");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-white">
        <Loader2 className="animate-spin text-[#FF4C29]" size={40} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-screen text-center text-gray-700">
        <p className="text-lg mb-4">❌ {error}</p>
        <button
          onClick={refresh}
          className="bg-[#FF4C29] text-white px-4 py-2 rounded-lg hover:bg-[#e63e1f] transition-all"
        >
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="flex h-screen font-[Poppins] bg-gradient-to-br from-white via-gray-50 to-[#fff2ec] overflow-hidden">
      {/* PANEL IZQUIERDO */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col justify-center items-center w-full md:w-1/2 p-12 relative"
      >
        {/* Borde animado */}
        <motion.div
          className="absolute inset-0 rounded-[3rem] pointer-events-none"
          style={{
            background:
              "conic-gradient(from 0deg, #FF4C29, #FF8849, #FFD6A5, #FF4C29)",
            maskImage: "radial-gradient(transparent 98%, black 99%)",
            WebkitMaskImage: "radial-gradient(transparent 98%, black 99%)",
          }}
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
        />

        {/* CONTENEDOR PRINCIPAL */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative z-10 w-full max-w-2xl bg-white/80 backdrop-blur-xl border border-white/60 shadow-lg rounded-3xl p-10"
        >
          {/* ENCABEZADO */}
          <div className="flex items-center gap-6 mb-8">
            <motion.img
              src={profile.avatar_url || "/avatar.svg"}
              alt="avatar"
              className="w-24 h-24 rounded-full border-4 border-[#FF4C29]/70 shadow-md"
              whileHover={{ rotate: 5, scale: 1.05 }}
            />
            <div>
              <h1 className="text-3xl font-bold text-gray-900 leading-tight">
                {profile.name || "Usuario"}
              </h1>
              <p className="text-gray-500 font-medium">@{profile.user_name}</p>
            </div>
          </div>

          {/* INFO DE USUARIO */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                icon: <IdCard className="text-[#FF4C29]" />,
                label: "ID de Usuario",
                value: profile.id,
              },
              {
                icon: <Mail className="text-[#FF4C29]" />,
                label: "Correo Electrónico",
                value: profile.email,
              },
              {
                icon: <Phone className="text-[#FF4C29]" />,
                label: "Teléfono",
                value: profile.phone,
              },
              {
                icon: <Shield className="text-[#FF4C29]" />,
                label: "Rol",
                value: profile.role?.name,
              },
              {
                icon: <Globe className="text-[#FF4C29]" />,
                label: "País",
                value: profile.country?.name,
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03, y: -2 }}
                className="flex items-start gap-3 p-4 bg-white/70 backdrop-blur-md border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-all"
              >
                <div className="p-2 bg-[#FF4C29]/10 rounded-xl">{item.icon}</div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">
                    {item.label}
                  </p>
                  <p className="text-base text-gray-800 font-semibold">
                    {item.value || "—"}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* BOTONES */}
          <div className="flex justify-end gap-4 mt-10">
            <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 0px 20px 3px rgba(255, 76, 41, 0.6)",
            }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="bg-gradient-to-r from-[#FF4C29] to-[#FF8849] text-white px-8 py-3 rounded-xl font-semibold shadow-md hover:opacity-90 transition-all"
            >
              Cerrar sesión
            </motion.button>
          </div>
        </motion.div>
      </motion.div>

      {/* PANEL DERECHO - IMAGEN */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="hidden md:flex w-1/2 bg-black relative overflow-hidden rounded-l-[3rem]"
      >
        <img
          src="/fondo.jpg"
          alt="background"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </motion.div>
    </div>
  );
}
