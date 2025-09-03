# Gestión de Clientes - Proyecto React

## Estructura del proyecto

```
post_react/
├── src/
│   ├── components/         # Componentes UI reutilizables
│   ├── pages/              # Vistas principales
│   ├── hooks/              # Custom hooks
│   ├── context/            # Contextos globales
│   ├── modules/            # Lógica de negocio agrupada
│   │   ├── clientes/
│   │   ├── exportacion/
│   │   └── deduplicacion/
│   ├── assets/             # Recursos estáticos
│   ├── App.jsx
│   ├── index.jsx
│   └── routes.jsx
├── public/
│   └── index.html
└── README.md
```

## Descripción

Este proyecto implementa un sistema de gestión de clientes en React, alineado con los requerimientos funcionales y técnicos definidos en el banco de memoria y los archivos de requerimientos.

- **Funcionalidades principales:** crear, editar, filtrar, deduplicar, exportar y gestionar clientes.
- **Stack:** React 18.2.0, npm 10.9.2, Formik, Yup, Material-UI, React Table, xlsx, React Router.
- **Estructura modular:** facilita la escalabilidad y el mantenimiento.

## Cómo empezar

1. Instala dependencias:
   ```
   npm install
   ```
2. Inicia la app en modo desarrollo:
   ```
   npm start
   ```

## Notas

- Consulta el banco de memoria para contexto de producto, tecnología y patrones de sistema.
- La estructura está lista para extender funcionalidades según los requerimientos.
