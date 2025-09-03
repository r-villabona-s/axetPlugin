// Página de detalle y edición de un cliente específico.
// Permite ver y actualizar información del cliente.

import React from "react";
import ClienteForm from "../components/ClienteForm";

const ClienteDetalle = () => {
  return (
    <div>
      <h2>Detalle de Cliente</h2>
      <ClienteForm />
      {/* Mostrar historial de cambios, auditoría, etc. */}
    </div>
  );
};

export default ClienteDetalle;
