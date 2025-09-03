import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import FiltrosClientes from "./FiltrosClientes";

// Mock del contexto
jest.mock("../context/ClientesContext", () => ({
  useClientesContext: jest.fn(),
}));

describe("FiltrosClientes", () => {
  const { useClientesContext } = require("../context/ClientesContext");
  const filtrarClientes = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    useClientesContext.mockReturnValue({ filtrarClientes });
  });

  it("renderiza todos los campos y botones", () => {
    render(<FiltrosClientes />);
    expect(screen.getByPlaceholderText(/Nombre/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/NIT/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Ciudad/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Buscar/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Limpiar/i })).toBeInTheDocument();
    expect(screen.getByTitle(/Fecha desde/i)).toBeInTheDocument();
    expect(screen.getByTitle(/Fecha hasta/i)).toBeInTheDocument();
  });

  it("cambia los valores de los filtros", () => {
    render(<FiltrosClientes />);
    fireEvent.change(screen.getByPlaceholderText(/Nombre/i), { target: { value: "Juan" } });
    expect(screen.getByPlaceholderText(/Nombre/i)).toHaveValue("Juan");
    fireEvent.change(screen.getByPlaceholderText(/NIT/i), { target: { value: "123" } });
    expect(screen.getByPlaceholderText(/NIT/i)).toHaveValue("123");
    fireEvent.change(screen.getByPlaceholderText(/Ciudad/i), { target: { value: "Bogotá" } });
    expect(screen.getByPlaceholderText(/Ciudad/i)).toHaveValue("Bogotá");
  });

  it("llama a filtrarClientes con los filtros actuales al buscar", () => {
    render(<FiltrosClientes />);
    fireEvent.change(screen.getByPlaceholderText(/Nombre/i), { target: { value: "Juan" } });
    fireEvent.click(screen.getByRole("button", { name: /Buscar/i }));
    expect(filtrarClientes).toHaveBeenCalledWith(
      expect.objectContaining({ nombre: "Juan" })
    );
  });

  it("reinicia los filtros y llama a filtrarClientes al limpiar", () => {
    render(<FiltrosClientes />);
    fireEvent.change(screen.getByPlaceholderText(/Nombre/i), { target: { value: "Juan" } });
    fireEvent.click(screen.getByRole("button", { name: /Limpiar/i }));
    expect(screen.getByPlaceholderText(/Nombre/i)).toHaveValue("");
    expect(filtrarClientes).toHaveBeenCalledWith(
      expect.objectContaining({
        nombre: "",
        nit: "",
        canal: "",
        estado: "",
        tipo: "",
        ciudad: "",
        fechaInicio: "",
        fechaFin: "",
      })
    );
  });
});
