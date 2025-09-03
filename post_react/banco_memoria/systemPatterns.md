# System Patterns

## Diseño general

- Arquitectura basada en componentes reutilizables y desacoplados.
- Separación clara entre lógica de presentación, negocio y acceso a datos.
- Uso de carpetas para organizar componentes, hooks, contextos, módulos y assets.
- Modularización por dominio: clientes, deduplicación, exportación.

## Patrones de componentes

- Componentes funcionales con hooks.
- Formularios gestionados con Formik y validación con Yup.
- Tablas de clientes implementadas con React Table y MUI para filtrado, paginación y acciones masivas.
- Panel lateral para sugerencia de duplicados en tiempo real.
- Componentes presentacionales vs. contenedores.
- Prop drilling minimizado mediante contextos o librerías de manejo de estado.

## Manejo de estado

- Estado local gestionado con useState y useReducer.
- Estado global mediante Context API o librerías externas (ej: Redux, Zustand) para clientes, filtros y selección masiva.
- Sincronización de estado con almacenamiento local para manejo de borradores y reintentos.
- Auditoría de cambios registrada en el estado global.

## Manejo de rutas

- Uso de React Router para navegación entre vistas:
  - /clientes (gestión y listado)
  - /clientes/nuevo (creación)
  - /clientes/:id/editar (edición)
- Definición de rutas públicas y privadas según permisos.
- Manejo de rutas anidadas y parámetros dinámicos.
