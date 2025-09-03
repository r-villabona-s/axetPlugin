// Contexto global para el estado de clientes.
// Útil para compartir datos y acciones entre componentes sin prop drilling.

import React, { createContext, useContext, useState, useEffect } from "react";

// Simulación de API/localStorage para persistencia temporal
const STORAGE_KEY = "clientes_data";

function loadFromStorage() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) return JSON.parse(data);
    // MOCK: Si no hay datos, inicializar con clientes de ejemplo
    const mockClientes = [
      {
        id: 1,
        nombre: "Laura Martínez",
        nit: "900123456",
        canal: "Tienda",
        estado: "Activo",
        ciudad: "Bogotá",
        tipo: "Minorista",
        fechaCreacion: new Date("2024-08-01T10:00:00").toISOString(),
      },
      {
        id: 2,
        nombre: "Carlos Pérez",
        nit: "800987654",
        canal: "Online",
        estado: "Pendiente",
        ciudad: "Medellín",
        tipo: "Mayorista",
        fechaCreacion: new Date("2024-08-05T15:30:00").toISOString(),
      },
      {
        id: 3,
        nombre: "Distribuciones XYZ",
        nit: "901234567",
        canal: "Distribuidor",
        estado: "Inactivo",
        ciudad: "Cali",
        tipo: "Distribuidor",
        fechaCreacion: new Date("2024-08-10T09:15:00").toISOString(),
      },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockClientes));
    return mockClientes;
  } catch {
    return [];
  }
}

function saveToStorage(clientes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clientes));
}

const ClientesContext = createContext();

export const ClientesProvider = ({ children }) => {
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Cargar clientes al montar
  useEffect(() => {
    setLoading(true);
    const data = loadFromStorage();
    setClientes(data);
    setLoading(false);
  }, []);

  // Fetch con filtros (nombre, nit, canal, estado, tipo, ciudad, fecha)
  function fetchClientes(filtros = {}) {
    setLoading(true);
    let data = loadFromStorage();
    // Filtros básicos
    if (filtros.nombre)
      data = data.filter((c) =>
        c.nombre.toLowerCase().includes(filtros.nombre.toLowerCase())
      );
    if (filtros.nit) data = data.filter((c) => c.nit.includes(filtros.nit));
    if (filtros.canal) data = data.filter((c) => c.canal === filtros.canal);
    if (filtros.estado) data = data.filter((c) => c.estado === filtros.estado);
    if (filtros.tipo) data = data.filter((c) => c.tipo === filtros.tipo);
    if (filtros.ciudad)
      data = data.filter((c) =>
        c.ciudad.toLowerCase().includes(filtros.ciudad.toLowerCase())
      );
    // Filtro por fecha de creación (si existe campo fechaCreacion)
    if (filtros.fechaInicio || filtros.fechaFin) {
      data = data.filter((c) => {
        if (!c.fechaCreacion) return false;
        const fecha = new Date(c.fechaCreacion);
        if (filtros.fechaInicio && fecha < new Date(filtros.fechaInicio))
          return false;
        if (filtros.fechaFin && fecha > new Date(filtros.fechaFin))
          return false;
        return true;
      });
    }
    setClientes(data);
    setLoading(false);
  }

  // Crear cliente (valida unicidad de NIT)
  function crearCliente(cliente) {
    setLoading(true);
    setError(null);
    const data = loadFromStorage();
    if (data.some((c) => c.nit === cliente.nit)) {
      setError("El NIT ya existe en el sistema.");
      setLoading(false);
      return false;
    }
    const nuevo = {
      ...cliente,
      id: Date.now(),
      fechaCreacion: new Date().toISOString(),
    };
    const updated = [nuevo, ...data];
    saveToStorage(updated);
    setClientes(updated);
    setLoading(false);
    return true;
  }

  // Editar cliente (por id)
  function editarCliente(id, cambios) {
    setLoading(true);
    setError(null);
    let data = loadFromStorage();
    const idx = data.findIndex((c) => c.id === id);
    if (idx === -1) {
      setError("Cliente no encontrado.");
      setLoading(false);
      return false;
    }
    // Validar NIT duplicado si se cambia
    if (
      cambios.nit &&
      cambios.nit !== data[idx].nit &&
      data.some((c, i) => c.nit === cambios.nit && i !== idx)
    ) {
      setError("El NIT ya existe en el sistema.");
      setLoading(false);
      return false;
    }
    data[idx] = { ...data[idx], ...cambios };
    saveToStorage(data);
    setClientes(data);
    setLoading(false);
    return true;
  }

  // Eliminar cliente (por id)
  function eliminarCliente(id) {
    setLoading(true);
    let data = loadFromStorage();
    data = data.filter((c) => c.id !== id);
    saveToStorage(data);
    setClientes(data);
    setLoading(false);
  }

  // Filtrar clientes (alias de fetchClientes)
  function filtrarClientes(filtros) {
    fetchClientes(filtros);
  }

  return (
    <ClientesContext.Provider
      value={{
        clientes,
        loading,
        error,
        fetchClientes,
        crearCliente,
        editarCliente,
        eliminarCliente,
        filtrarClientes,
        setClientes,
        setError,
      }}
    >
      {children}
    </ClientesContext.Provider>
  );
};

export const useClientesContext = () => useContext(ClientesContext);
