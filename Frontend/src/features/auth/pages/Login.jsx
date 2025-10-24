import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { useAuth } from "../hooks/useAuth";
import { Mail, Lock } from "lucide-react";
import { Toast } from "../../../components/toast";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const [toast, setToast] = useState({
    show: false,
    type: "",
    message: "",
  });

  const showToast = (type, message) => {
    setToast({ show: true, type, message });
    setTimeout(() => setToast({ show: false, type: "", message: "" }), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await loginUser(form);
      const token = res.data.token;

      if (!token) throw new Error("El backend no devolvió un token válido");

      login(token);
      showToast("success", "Inicio de sesión exitoso ");

      setTimeout(() => navigate("/profile"), 1500); // Delay elegante
    } catch (err) {
      console.error("Error en login:", err.response?.data || err.message);
      if (err.response?.status === 401)
        showToast("error", "Credenciales incorrectas ");
      else showToast("error", "Error al iniciar sesión ");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen font-[Poppins]">
      {/* PANEL IZQUIERDO */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="hidden md:flex w-1/2 bg-black relative overflow-hidden rounded-r-[3rem]"
      >
        <img
          src="/fondo.jpg"
          alt="background"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </motion.div>

      {/* PANEL DERECHO - FORMULARIO */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col justify-center items-center w-full md:w-1/2 bg-gradient-to-br from-white to-gray-50 relative overflow-hidden"
      >
        {/* Borde animado */}
        <motion.div
          className="absolute inset-0 rounded-[3rem] pointer-events-none"
          style={{
            background:
              "conic-gradient(from 0deg, #FF4C29, #FF8849, #FFD6A5, #FF4C29)",
            maskImage:
              "radial-gradient(transparent 98%, black 99%)",
            WebkitMaskImage:
              "radial-gradient(transparent 98%, black 99%)",
          }}
          animate={{
            rotate: 360,
          }}
          transition={{
            repeat: Infinity,
            duration: 12,
            ease: "linear",
          }}
        />

        {/* Contenido */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative z-10 w-full max-w-md p-10 bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Bienvenido</h1>
          <p className="text-gray-500 mb-8">
            Ingrese sus credenciales para acceder
          </p>

          {/* EMAIL */}
          <div className="mb-5 relative group">
            <Mail className="absolute left-3 top-3 text-gray-400 group-hover:text-[#FF4C29] transition-colors" size={20} />
            <input
              type="email"
              placeholder="Email"
              className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-white/70 
                         focus:ring-2 focus:ring-[#FF4C29] focus:outline-none 
                         hover:border-[#FF4C29] transition-all"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          {/* PASSWORD */}
          <div className="mb-5 relative group">
            <Lock className="absolute left-3 top-3 text-gray-400 group-hover:text-[#FF4C29] transition-colors" size={20} />
            <input
              type="password"
              placeholder="Password"
              className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-white/70
                         focus:ring-2 focus:ring-[#FF4C29] focus:outline-none 
                         hover:border-[#FF4C29] transition-all"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          {/* BOTÓN LOGIN */}
          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 0px 20px 3px rgba(255, 76, 41, 0.6)",
            }}
            whileTap={{ scale: 0.97 }}
            disabled={loading}
            className={`w-full py-3 rounded-lg text-white font-semibold shadow-md transition-all ${
              loading
                ? "bg-[#ff7f66] cursor-not-allowed"
                : "bg-gradient-to-r from-[#FF4C29] to-[#FF8849] hover:opacity-90"
            }`}
          >
            {loading ? "Cargando..." : "Iniciar Sesión"}
          </motion.button>

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-1 h-px bg-gray-200"></div>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* Registro */}
          <p className="text-center mt-6 text-sm text-gray-600">
            ¿No tienes cuenta?{" "}
            <Link
              to="/register"
              className="text-[#FF4C29] hover:underline font-medium"
            >
              Registrarse
            </Link>
          </p>
        </motion.form>
      </motion.div>
      <Toast show={toast.show} type={toast.type} message={toast.message} />
    </div>
  );
}
