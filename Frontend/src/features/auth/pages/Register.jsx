import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";
import { Toast } from "../../../components/toast";
import { User, Mail, Phone, Lock, FileText } from "lucide-react";

export default function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, type: "", message: "" });

  const [form, setForm] = useState({
    document_number: "",
    name: "",
    paternal_lastname: "",
    maternal_lastname: "",
    email: "",
    phone: "",
    user_name: "",
    password: "",
    last_session: new Date().toISOString().split("T")[0],
    account_statement: true,
    document_type_id: 1,
    country_id: 179,
  });

  const showToast = (type, message) => {
    setToast({ show: true, type, message });
    setTimeout(() => setToast({ show: false, type: "", message: "" }), 2500);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await registerUser(form);
      showToast("success", "¡Registro exitoso!");
      setTimeout(() => navigate("/login"), 1500);
    } catch (error) {
      console.error("Error en registro:", error.response?.data || error);
      showToast("error", "Error al registrar usuario");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen font-[Poppins]">
      {/* PANEL IZQUIERDO - IMAGEN */}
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
            maskImage: "radial-gradient(transparent 98%, black 99%)",
            WebkitMaskImage: "radial-gradient(transparent 98%, black 99%)",
          }}
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
        />

        {/* FORMULARIO */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative z-10 w-full max-w-md p-10 bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Crear Cuenta</h1>
          <p className="text-gray-500 mb-8">
            Completa los campos para registrarte
          </p>

          {/* CAMPOS */}
          <div className="grid grid-cols-2 gap-4">
            {/* Nombre */}
            <div className="relative group">
              <User className="absolute left-3 top-3 text-gray-400 group-hover:text-[#FF4C29] transition-colors" size={20} />
              <input
                name="name"
                placeholder="Nombre"
                onChange={handleChange}
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-white/70 
                           focus:ring-2 focus:ring-[#FF4C29] focus:outline-none 
                           hover:border-[#FF4C29] transition-all"
                required
              />
            </div>

            {/* Apellido Paterno */}
            <div className="relative group">
              <User className="absolute left-3 top-3 text-gray-400 group-hover:text-[#FF4C29] transition-colors" size={20} />
              <input
                name="paternal_lastname"
                placeholder="Apellido Paterno"
                onChange={handleChange}
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-white/70 
                           focus:ring-2 focus:ring-[#FF4C29] focus:outline-none 
                           hover:border-[#FF4C29] transition-all"
                required
              />
            </div>

            {/* Apellido Materno */}
            <div className="relative group">
              <User className="absolute left-3 top-3 text-gray-400 group-hover:text-[#FF4C29] transition-colors" size={20} />
              <input
                name="maternal_lastname"
                placeholder="Apellido Materno"
                onChange={handleChange}
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-white/70 
                           focus:ring-2 focus:ring-[#FF4C29] focus:outline-none 
                           hover:border-[#FF4C29] transition-all"
                required
              />
            </div>

            {/* Documento */}
            <div className="relative group">
              <FileText className="absolute left-3 top-3 text-gray-400 group-hover:text-[#FF4C29] transition-colors" size={20} />
              <input
                name="document_number"
                placeholder="N° Documento"
                onChange={handleChange}
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-white/70 
                           focus:ring-2 focus:ring-[#FF4C29] focus:outline-none 
                           hover:border-[#FF4C29] transition-all"
                required
              />
            </div>

            {/* Email */}
            <div className="relative group col-span-2">
              <Mail className="absolute left-3 top-3 text-gray-400 group-hover:text-[#FF4C29] transition-colors" size={20} />
              <input
                name="email"
                type="email"
                placeholder="Correo Electrónico"
                onChange={handleChange}
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-white/70 
                           focus:ring-2 focus:ring-[#FF4C29] focus:outline-none 
                           hover:border-[#FF4C29] transition-all"
                required
              />
            </div>

            {/* Teléfono */}
            <div className="relative group">
              <Phone className="absolute left-3 top-3 text-gray-400 group-hover:text-[#FF4C29] transition-colors" size={20} />
              <input
                name="phone"
                placeholder="Teléfono"
                onChange={handleChange}
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-white/70 
                           focus:ring-2 focus:ring-[#FF4C29] focus:outline-none 
                           hover:border-[#FF4C29] transition-all"
                required
              />
            </div>

            {/* Usuario */}
            <div className="relative group">
              <User className="absolute left-3 top-3 text-gray-400 group-hover:text-[#FF4C29] transition-colors" size={20} />
              <input
                name="user_name"
                placeholder="Usuario"
                onChange={handleChange}
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-white/70 
                           focus:ring-2 focus:ring-[#FF4C29] focus:outline-none 
                           hover:border-[#FF4C29] transition-all"
                required
              />
            </div>

            {/* Contraseña */}
            <div className="relative group col-span-2">
              <Lock className="absolute left-3 top-3 text-gray-400 group-hover:text-[#FF4C29] transition-colors" size={20} />
              <input
                name="password"
                type="password"
                placeholder="Contraseña"
                onChange={handleChange}
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-white/70 
                           focus:ring-2 focus:ring-[#FF4C29] focus:outline-none 
                           hover:border-[#FF4C29] transition-all"
                required
              />
            </div>
          </div>

          {/* BOTÓN REGISTRAR */}
          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 0px 20px 3px rgba(255, 76, 41, 0.6)",
            }}
            whileTap={{ scale: 0.97 }}
            disabled={loading}
            className={`w-full py-3 rounded-lg text-white font-semibold shadow-md transition-all mt-6 ${
              loading
                ? "bg-[#ff7f66] cursor-not-allowed"
                : "bg-gradient-to-r from-[#FF4C29] to-[#FF8849] hover:opacity-90"
            }`}
          >
            {loading ? "Registrando..." : "Registrarme"}
          </motion.button>
            
          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-1 h-px bg-gray-200"></div>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>
          {/* Link al login */}
          <p className="text-center mt-6 text-sm text-gray-600">
            ¿Ya tienes cuenta?{" "}
            <Link to="/login" className="text-[#FF4C29] hover:underline font-medium">
              Inicia sesión
            </Link>
          </p>
        </motion.form>

        <Toast show={toast.show} type={toast.type} message={toast.message} />
      </motion.div>
    </div>
  );
}
