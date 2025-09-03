# Tech Context

## Versión de React y dependencias principales

```json
"react": "^18.2.0",
"react-dom": "^18.2.0"
```

## Dependencias adicionales recomendadas

- **Formik** y **Yup**: Para manejo de formularios y validación de NIT, campos obligatorios y patrones.
- **Material-UI (MUI)**: Para componentes visuales y tablas responsivas.
- **React Table**: Para gestión avanzada de tablas, filtrado y paginación.
- **xlsx**: Para exportación de datos a Excel/CSV.
- **React Router**: Para navegación entre vistas.
- **Redux** o **Zustand**: Opcional, para manejo de estado global si la complejidad lo requiere.

## Configuración de entorno (npm 10.9.2)

- El proyecto debe inicializarse con `npm init` usando la versión 10.9.2.
- Instalar dependencias principales con:
  ```bash
  npm install react@18.2.0 react-dom@18.2.0
  ```
- Instalar dependencias adicionales recomendadas:
  ```bash
  npm install formik yup @mui/material @mui/icons-material react-table xlsx react-router-dom
  ```

## Scripts npm recomendados

- **start**: Inicia la app en modo desarrollo.
  ```json
  "start": "react-scripts start"
  ```
- **build**: Compila la app para producción.
  ```json
  "build": "react-scripts build"
  ```
- **test**: Ejecuta pruebas.
  ```json
  "test": "react-scripts test"
  ```
- **lint**: Ejecuta linter para mantener calidad de código.
  ```json
  "lint": "eslint ./src"
  ```

## Estructura recomendada de carpetas

```
/src
  /components
  /pages
  /hooks
  /context
  /modules
    /clientes
    /exportacion
    /deduplicacion
  /assets
/public
```

## Consideraciones de compatibilidad y limitaciones (npm 10.9.2)

- Asegurarse de que todas las dependencias sean compatibles con npm 10.9.2.
- Algunas herramientas modernas pueden requerir versiones superiores de npm; validar compatibilidad antes de instalar paquetes adicionales.
- Documentar cualquier workaround necesario en este archivo.
- Validar que las librerías de tablas y exportación funcionen correctamente con la versión de React y npm especificadas.
