import React from "react";
import { render, screen } from "@testing-library/react";
import EstadoBadge from "./EstadoBadge";

describe("EstadoBadge", () => {
  it("renderiza el estado 'Activo'", () => {
    render(<EstadoBadge estado="Activo" />);
    expect(screen.getByText("Activo")).toBeInTheDocument();
  });

  it("renderiza el estado 'Pendiente'", () => {
    render(<EstadoBadge estado="Pendiente" />);
    expect(screen.getByText("Pendiente")).toBeInTheDocument();
  });

  it("renderiza el estado 'Inactivo'", () => {
    render(<EstadoBadge estado="Inactivo" />);
    expect(screen.getByText("Inactivo")).toBeInTheDocument();
  });

  it("renderiza cualquier valor recibido por prop", () => {
    render(<EstadoBadge estado="Otro" />);
    expect(screen.getByText("Otro")).toBeInTheDocument();
  });
});
