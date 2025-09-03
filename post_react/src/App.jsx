// Componente raíz de la aplicación React.
// Aquí se define la estructura general y se integran rutas y contextos globales.

import React from "react";
import AppRoutes from "./routes";
import { ClientesProvider } from "./context/ClientesContext";
import "./App.css";

const App = () => {
  return (
    <ClientesProvider>
      <header className="app-header">
        POSTOBÓN
      </header>
      <div className="main-container">
        <AppRoutes />
      </div>
    </ClientesProvider>
  );
};

export default App;
