import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import ClientesTable from "./ClientesTable";

// Mock del contexto
jest.mock("../context/ClientesContext", () => ({
  useClientesContext: jest.fn(),
}));

const mockClientes = [
  {
    id: 1,
    nombre: "Juan",
    nit: "123",
    canal: "Tienda",
    estado: "Activo",
    ciudad: "Bogotá",
    tipo: "Minorista",
  },
];

describe("ClientesTable", () => {
  const { useClientesContext } = require("../context/ClientesContext");

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("muestra mensaje si no hay clientes", () => {
    useClientesContext.mockReturnValue({
      clientes: [],
      eliminarCliente: jest.fn(),
      loading: false,
      error: null,
    });
    render(<ClientesTable onEditar={jest.fn()} />);
    expect(screen.getByText(/No se encontraron clientes/i)).toBeInTheDocument();
  });

  it("renderiza la tabla con clientes", () => {
    useClientesContext.mockReturnValue({
      clientes: mockClientes,
      eliminarCliente: jest.fn(),
      loading: false,
      error: null,
    });
    render(<ClientesTable onEditar={jest.fn()} />);
    expect(screen.getByText("Juan")).toBeInTheDocument();
    expect(screen.getByText("123")).toBeInTheDocument();
    expect(screen.getByText("Tienda")).toBeInTheDocument();
    expect(screen.getByText("Activo")).toBeInTheDocument();
    expect(screen.getByText("Bogotá")).toBeInTheDocument();
    expect(screen.getByText("Minorista")).toBeInTheDocument();
  });

  it("muestra loading y error", () => {
    useClientesContext.mockReturnValue({
      clientes: [],
      eliminarCliente: jest.fn(),
      loading: true,
      error: null,
    });
    render(<ClientesTable onEditar={jest.fn()} />);
    expect(screen.getByText(/Cargando/i)).toBeInTheDocument();

    useClientesContext.mockReturnValue({
      clientes: [],
      eliminarCliente: jest.fn(),
      loading: false,
      error: "Error de red",
    });
    render(<ClientesTable onEditar={jest.fn()} />);
    expect(screen.getByText(/Error de red/i)).toBeInTheDocument();
  });

  it("llama a onEditar al hacer click en el botón editar", () => {
    useClientesContext.mockReturnValue({
      clientes: mockClientes,
      eliminarCliente: jest.fn(),
      loading: false,
      error: null,
    });
    const onEditar = jest.fn();
    render(<ClientesTable onEditar={onEditar} />);
    fireEvent.click(screen.getByTitle(/Editar/i));
    expect(onEditar).toHaveBeenCalledWith(mockClientes[0]);
  });

  it("muestra alert al hacer click en el botón ver", () => {
    useClientesContext.mockReturnValue({
      clientes: mockClientes,
      eliminarCliente: jest.fn(),
      loading: false,
      error: null,
    });
    window.alert = jest.fn();
    render(<ClientesTable onEditar={jest.fn()} />);
    fireEvent.click(screen.getByTitle(/Ver/i));
    expect(window.alert).toHaveBeenCalledWith(expect.stringContaining("Juan"));
  });

  it("llama a eliminarCliente si se confirma la eliminación", () => {
    const eliminarCliente = jest.fn();
    useClientesContext.mockReturnValue({
      clientes: mockClientes,
      eliminarCliente,
      loading: false,
      error: null,
    });
    window.confirm = jest.fn(() => true);
    render(<ClientesTable onEditar={jest.fn()} />);
    fireEvent.click(screen.getByTitle(/Eliminar/i));
    expect(window.confirm).toHaveBeenCalled();
    expect(eliminarCliente).toHaveBeenCalledWith(1);
  });

  it("no llama a eliminarCliente si se cancela la confirmación", () => {
    const eliminarCliente = jest.fn();
    useClientesContext.mockReturnValue({
      clientes: mockClientes,
      eliminarCliente,
      loading: false,
      error: null,
    });
    window.confirm = jest.fn(() => false);
    render(<ClientesTable onEditar={jest.fn()} />);
    fireEvent.click(screen.getByTitle(/Eliminar/i));
    expect(window.confirm).toHaveBeenCalled();
    expect(eliminarCliente).not.toHaveBeenCalled();
  });
});
