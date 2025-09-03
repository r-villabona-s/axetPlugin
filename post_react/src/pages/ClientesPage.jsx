// Página principal de gestión de clientes.
// Incluye filtros, tabla de clientes y acciones principales.

import React from "react";
import FiltrosClientes from "../components/FiltrosClientes";
import ClientesTable from "../components/ClientesTable";
import ClienteForm from "../components/ClienteForm";

const ClientesPage = () => {
  // Handler para editar cliente
  function handleEditar(cliente) {
    // Aquí puedes abrir un modal, navegar o setear estado para edición
    alert(`Editar cliente: ${cliente.nombre || cliente.nit}`);
  }

  // Handler para crear nuevo cliente (placeholder)
  function handleCrearNuevo() {
    alert("Crear nuevo cliente (funcionalidad pendiente)");
  }

  return (
    <div>
      <div className="titulo-azul">Gestión de Clientes</div>
      <div className="card-filtros">
        <h2 style={{ marginTop: 0, marginBottom: 10 }}>Gestión de Clientes</h2>
        <div style={{ marginBottom: 8, fontSize: "1.08rem", color: "#444" }}>
          Andadar a filtros
        </div>
        <FiltrosClientes />
        <button className="crear-btn" onClick={handleCrearNuevo}>
          Crear nuevo cliente
        </button>
      </div>
      <ClientesTable onEditar={handleEditar} />
    </div>
  );
};

export default ClientesPage;
