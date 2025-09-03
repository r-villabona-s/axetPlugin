# Project Brief

## Objetivos clave

- Desarrollar una aplicación web moderna utilizando React.
- Garantizar una arquitectura escalable y mantenible.
- Facilitar la colaboración y la continuidad mediante el Banco de Memoria.

## Requisitos funcionales

1. **Crear nuevo cliente**  
   Permitir el registro de un nuevo cliente con datos básicos, validando unicidad y formato de NIT, y mostrando el cliente en la tabla tras guardado.
2. **Búsqueda y filtrado de clientes**  
   Filtrar clientes por Nombre, NIT, Canal, Estado, Tipo y Fecha de creación, mostrando resultados en tiempo real.
3. **Editar cliente**  
   Actualizar campos permitidos (Canal, Estado, Ciudad, Tipo) con validaciones de negocio y auditoría de cambios.
4. **Cambio de estado (Activo/Pendiente/Inactivo)**  
   Cambiar el estado del cliente con validaciones de dependencias y motivos obligatorios según políticas.
5. **Evitar duplicados**  
   Detección y alerta de posibles duplicados por NIT o Nombre+Ciudad durante creación/edición, con opciones de fusión o justificación.
6. **Exportar resultados y acciones masivas**  
   Exportar la lista filtrada (CSV/Excel) y aplicar cambios masivos (ej. cambio de estado) con registro de auditoría.

## Criterios de éxito

- La aplicación debe compilar y ejecutarse correctamente con npm 10.9.2.
- Todos los requerimientos funcionales deben estar implementados y cumplir los siguientes criterios de aceptación:
  - Creación de cliente: validación y confirmación en menos de 3 segundos.
  - Búsqueda/filtrado: resultados en menos de 2 segundos.
  - Edición/cambio de estado: actualización y registro en menos de 3 segundos.
  - Detección de duplicados: validación en tiempo real (>95% de efectividad).
  - Exportación: archivos generados en menos de 10 segundos para 10,000 registros; acciones masivas en menos de 5 segundos.
- Código documentado y estructurado según buenas prácticas de React.
- Banco de Memoria actualizado y accesible.

## Enfoque de desarrollo

- Utilizar React como framework principal.
- Seguir patrones de componentes reutilizables y separación de responsabilidades.
- Uso de control de versiones y documentación continua.

## Versión de npm

- 10.9.2
