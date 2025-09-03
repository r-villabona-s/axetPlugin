// Funciones de validación para clientes (NIT, campos obligatorios, patrones, etc.)

// Ejemplo: Validar formato de NIT
export function validarNIT(nit) {
  // Implementar validación real de NIT
  return typeof nit === "string" && nit.length > 0;
}

// Ejemplo: Validar campos obligatorios
export function validarCamposObligatorios(cliente) {
  const requeridos = ["nombre", "nit", "canal", "estado", "ciudad", "tipo"];
  return requeridos.every((campo) => cliente[campo]);
}
