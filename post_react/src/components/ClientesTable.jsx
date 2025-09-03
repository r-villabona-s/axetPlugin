import React from "react";
import { useClientesContext } from "../context/ClientesContext";
import { MdVisibility, MdEdit, MdDelete } from "react-icons/md";

const COLUMNAS = [
  { key: "nombre", label: "Nombre" },
  { key: "nit", label: "NIT" },
  { key: "canal", label: "Canal" },
  { key: "estado", label: "Estado" },
  { key: "ciudad", label: "Ciudad" },
  { key: "tipo", label: "Tipo de cliente" },
  // { key: "fechaCreacion", label: "Fecha de creación" }, // Oculto para igualar la imagen
];

export default function ClientesTable({ onEditar }) {
  const { clientes, eliminarCliente, loading, error } = useClientesContext();

  return (
    <div>
      {loading && <div>Cargando...</div>}
      {error && <div className="error">{error}</div>}
      {clientes.length === 0 && !loading && <div>No se encontraron clientes.</div>}
      {clientes.length > 0 && (
        <table className="clientes-table">
          <thead>
            <tr>
              {COLUMNAS.map((col) => (
                <th key={col.key}>{col.label}</th>
              ))}
<th>
  Acciones
</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map((cliente) => (
              <tr key={cliente.id}>
                {COLUMNAS.map((col) => (
                  <td key={col.key}>
                    {col.key === "fechaCreacion"
                      ? new Date(cliente[col.key]).toLocaleString()
                      : cliente[col.key]}
                  </td>
                ))}
                <td>
                  <button
                    className="icon-btn"
                    title="Ver"
                    onClick={() => alert(`Ver cliente: ${cliente.nombre || cliente.nit}`)}
                  >
                    <MdVisibility size={20} />
                  </button>
                  <button
                    className="icon-btn"
                    title="Editar"
                    onClick={() => onEditar(cliente)}
                  >
                    <MdEdit size={20} />
                  </button>
                  <button
                    className="icon-btn"
                    title="Eliminar"
                    onClick={() => {
                      if (
                        window.confirm(
                          `¿Seguro que desea eliminar el cliente ${cliente.nombre}?`
                        )
                      ) {
                        eliminarCliente(cliente.id);
                      }
                    }}
                  >
                    <MdDelete size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div style={{ marginTop: 12 }}>
        <small>
          Mostrando {clientes.length} cliente{clientes.length !== 1 ? "s" : ""}
        </small>
      </div>
    </div>
  );
}
