import React, { useState } from "react";
import { useClientesContext } from "../context/ClientesContext";

const CANALES = [
  { value: "", label: "Todos" },
  { value: "Tienda", label: "Tienda" },
  { value: "Online", label: "Online" },
  { value: "Distribuidor", label: "Distribuidor" },
];

const ESTADOS = [
  { value: "", label: "Todos" },
  { value: "Activo", label: "Activo" },
  { value: "Pendiente", label: "Pendiente" },
  { value: "Inactivo", label: "Inactivo" },
];

const TIPOS = [
  { value: "", label: "Todos" },
  { value: "Minorista", label: "Minorista" },
  { value: "Mayorista", label: "Mayorista" },
  { value: "Corporativo", label: "Corporativo" },
];

const initialFiltros = {
  nombre: "",
  nit: "",
  canal: "",
  estado: "",
  tipo: "",
  ciudad: "",
  fechaInicio: "",
  fechaFin: "",
};

export default function FiltrosClientes() {
  const [filtros, setFiltros] = useState(initialFiltros);
  const { filtrarClientes } = useClientesContext();

  function handleChange(e) {
    const { name, value } = e.target;
    setFiltros((prev) => ({ ...prev, [name]: value }));
  }

  function handleBuscar(e) {
    e.preventDefault();
    filtrarClientes(filtros);
  }

  function handleLimpiar() {
    setFiltros(initialFiltros);
    filtrarClientes(initialFiltros);
  }

  return (
    <form onSubmit={handleBuscar} style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
      <input
        name="nombre"
        placeholder="Nombre"
        value={filtros.nombre}
        onChange={handleChange}
      />
      <input
        name="nit"
        placeholder="NIT"
        value={filtros.nit}
        onChange={handleChange}
      />
      <select name="canal" value={filtros.canal} onChange={handleChange}>
        {CANALES.map((c) => (
          <option key={c.value} value={c.value}>{c.label}</option>
        ))}
      </select>
      <select name="estado" value={filtros.estado} onChange={handleChange}>
        {ESTADOS.map((e) => (
          <option key={e.value} value={e.value}>{e.label}</option>
        ))}
      </select>
      <select name="tipo" value={filtros.tipo} onChange={handleChange}>
        {TIPOS.map((t) => (
          <option key={t.value} value={t.value}>{t.label}</option>
        ))}
      </select>
      <input
        name="ciudad"
        placeholder="Ciudad"
        value={filtros.ciudad}
        onChange={handleChange}
      />
      <input
        type="date"
        name="fechaInicio"
        value={filtros.fechaInicio}
        onChange={handleChange}
        title="Fecha desde"
      />
      <input
        type="date"
        name="fechaFin"
        value={filtros.fechaFin}
        onChange={handleChange}
        title="Fecha hasta"
      />
      <button type="submit">Buscar</button>
      <button type="button" onClick={handleLimpiar}>
        Limpiar
      </button>
    </form>
  );
}
