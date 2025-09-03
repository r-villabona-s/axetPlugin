import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ClienteForm from "./ClienteForm";

// Utilidad para rellenar el formulario rápidamente
const fillForm = (values = {}) => {
  if (values.nombre !== undefined)
    fireEvent.change(screen.getByLabelText(/Nombre\/Razón Social/i), { target: { value: values.nombre } });
  if (values.nit !== undefined)
    fireEvent.change(screen.getByLabelText(/NIT/i), { target: { value: values.nit } });
  if (values.canal !== undefined)
    fireEvent.change(screen.getByLabelText(/Canal/i), { target: { value: values.canal } });
  if (values.estado !== undefined)
    fireEvent.change(screen.getByLabelText(/Estado/i), { target: { value: values.estado } });
  if (values.ciudad !== undefined)
    fireEvent.change(screen.getByLabelText(/Ciudad/i), { target: { value: values.ciudad } });
  if (values.tipo !== undefined)
    fireEvent.change(screen.getByLabelText(/Tipo de cliente/i), { target: { value: values.tipo } });
};

describe("ClienteForm", () => {
  it("renderiza todos los campos y el botón", () => {
    render(<ClienteForm onSubmit={jest.fn()} />);
    expect(screen.getByLabelText(/Nombre\/Razón Social/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/NIT/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Canal/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Estado/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Ciudad/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Tipo de cliente/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Guardar cliente/i })).toBeInTheDocument();
  });

  it("muestra errores de validación si los campos requeridos están vacíos", async () => {
    render(<ClienteForm onSubmit={jest.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: /Guardar cliente/i }));
    await waitFor(() => {
      expect(screen.getByText(/El nombre es obligatorio/i)).toBeInTheDocument();
      expect(screen.getByText(/El NIT es obligatorio/i)).toBeInTheDocument();
      expect(screen.getByText(/El canal es obligatorio/i)).toBeInTheDocument();
      expect(screen.getByText(/La ciudad es obligatoria/i)).toBeInTheDocument();
      expect(screen.getByText(/El tipo de cliente es obligatorio/i)).toBeInTheDocument();
    });
  });

  it("llama a onSubmit con los datos correctos al enviar el formulario válido", async () => {
    const onSubmit = jest.fn();
    render(<ClienteForm onSubmit={onSubmit} />);
    fillForm({
      nombre: "Juan",
      nit: "123456789",
      canal: "Tienda",
      estado: "Activo",
      ciudad: "Bogotá",
      tipo: "Minorista",
    });
    fireEvent.click(screen.getByRole("button", { name: /Guardar cliente/i }));
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        nombre: "Juan",
        nit: "123456789",
        canal: "Tienda",
        estado: "Activo",
        ciudad: "Bogotá",
        tipo: "Minorista",
      });
    });
  });

  it("muestra el modo editar correctamente", () => {
    render(<ClienteForm modo="editar" onSubmit={jest.fn()} />);
    expect(screen.getByText(/Editar cliente/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Guardar cambios/i })).toBeInTheDocument();
  });

  it("reinicializa el formulario si cambia initialData", () => {
    const { rerender } = render(<ClienteForm onSubmit={jest.fn()} initialData={{ nombre: "A", nit: "1", canal: "Tienda", estado: "Activo", ciudad: "B", tipo: "Minorista" }} />);
    expect(screen.getByDisplayValue("A")).toBeInTheDocument();
    rerender(<ClienteForm onSubmit={jest.fn()} initialData={{ nombre: "B", nit: "2", canal: "Online", estado: "Pendiente", ciudad: "C", tipo: "Mayorista" }} />);
    expect(screen.getByDisplayValue("B")).toBeInTheDocument();
    expect(screen.getByDisplayValue("2")).toBeInTheDocument();
  });
});
