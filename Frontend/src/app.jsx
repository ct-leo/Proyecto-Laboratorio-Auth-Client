import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./features/auth/context/AuthContext";
import Router from "./router";

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Importante: todas las rutas vienen definidas en router.jsx */}
        <Route path="/*" element={<Router />} />
        {/* ruta por defecto por si acaso */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}
