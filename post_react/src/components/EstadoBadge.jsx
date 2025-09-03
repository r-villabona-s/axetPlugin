// Componente visual para mostrar el estado del cliente (Activo, Pendiente, Inactivo).
// Utiliza estilos o chips de MUI para resaltar el estado.

import React from "react";

const EstadoBadge = ({ estado }) => {
  return (
    <span>
      {/* Renderizar chip o badge según el estado */}
      {estado}
    </span>
  );
};

export default EstadoBadge;
