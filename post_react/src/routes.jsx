// Definición de rutas principales de la aplicación usando React Router.

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ClientesPage from "./pages/ClientesPage";
import ClienteDetalle from "./pages/ClienteDetalle";

const AppRoutes = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<ClientesPage />} />
      <Route path="/cliente/:id" element={<ClienteDetalle />} />
      {/* Agregar más rutas según sea necesario */}
    </Routes>
  </BrowserRouter>
);

export default AppRoutes;
