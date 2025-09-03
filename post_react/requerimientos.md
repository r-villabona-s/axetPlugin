1. Crear nuevo cliente
   Como asesor comercial
   Quiero registrar un nuevo cliente con sus datos básicos
   Para poder iniciar su atención y seguimiento en el canal correspondiente
   Precondiciones
   • El asesor está autenticado y con permiso de creación.
   • El NIT no existe en el sistema.
   Flujo normal

1) El asesor hace clic en “Crear nuevo cliente”.
2) Ingresa: Nombre/Razón Social, NIT, Canal, Estado (por defecto “Activo” o “Pendiente”), Ciudad y Tipo de cliente.
3) El sistema valida formato de NIT y unicidad.
4) El asesor guarda.
5) El sistema confirma creación y muestra el cliente en la tabla.
   Flujos alternos
   • 1A. NIT ya existe → el sistema bloquea el guardado y sugiere ver/editar el registro existente.
   • 2A. Datos obligatorios incompletos → muestra mensajes de campos requeridos.
   • 3A. Formato NIT inválido → mensaje de error con patrón esperado.
   • 4A. Falla técnica → se conserva borrador y se permite reintentar.
   Criterios de aceptación
   • Específico: El sistema debe permitir crear un cliente con datos obligatorios (Nombre, NIT, Canal, Estado, Ciudad, Tipo de cliente).
   • Medible: El cliente debe aparecer en la tabla inmediatamente después de guardarse con el estado correcto.
   • Alcanzable: Solo se permite guardar si el NIT no existe previamente.
   • Relevante: Garantiza la unicidad de registros en la gestión de clientes.
   • Tiempo: La validación y confirmación de creación deben completarse en menos de 3 segundos.

2. Búsqueda y filtrado de clientes
   Como usuario de negocio
   Quiero filtrar por Nombre, NIT, Canal, Estado, Tipo y Fecha de creación
   Para localizar clientes de forma rápida
   Precondiciones
   • Datos de clientes cargados.
   • Catálogos de Canal/Estado/Tipo habilitados.
   Flujo normal

1) El usuario abre Gestión de Clientes.
2) Completa uno o varios filtros (ej.: Nombre = “Laura”, NIT = “900…”, Canal = “Tienda”, Estado = “Activo”, Tipo = “Minorista”, Fecha = rango).
3) Presiona Buscar (o el filtro aplica automáticamente).
4) La tabla muestra solo coincidencias; se muestra conteo de resultados.
   Flujos alternos
   • 2A. Sin coincidencias → mensaje “No se encontraron clientes” y opción Limpiar filtros.
   • 2B. Texto parcial en Nombre → búsqueda “contiene” (no sensible a mayúsculas/acentos).
   • 2C. Rango de fechas inválido → validación y corrección.
   • 3A. Paginación → conserva filtros al navegar páginas.
   Criterios
   • Específico: Los usuarios podrán filtrar por Nombre, NIT, Canal, Estado, Tipo de cliente y Fecha de creación.
   • Medible: La tabla mostrará únicamente resultados coincidentes y un mensaje si no hay coincidencias.
   • Alcanzable: Se permiten búsquedas combinadas y parciales (ej.: nombre contiene texto).
   • Relevante: Mejora la eficiencia para encontrar clientes específicos.
   • Tiempo: Los resultados deben mostrarse en menos de 2 segundos tras aplicar filtros.

3. Editar cliente
   Como administrador de cuenta
   Quiero actualizar Canal, Estado, Ciudad y Tipo de cliente
   Para mantener la información vigente
   Precondiciones
   • Permiso de edición.
   • El cliente existe.
   Flujo normal

1) En la fila del cliente, selecciono Editar.
2) Modifico campos permitidos.
3) Guardo cambios.
4) El sistema registra auditoría (quién, qué, cuándo) y actualiza la tabla.
   Flujos alternos
   • 2A. Intento cambiar NIT a uno ya existente → bloquea y muestra conflicto.
   • 3A. Cambio de Estado a Inactivo con pedidos abiertos → alerta y evita guardar.
   • 3B. Pérdida de conexión → no guarda, mantiene cambios en memoria local para reintento.
   Criterios
   • Específico: El usuario podrá actualizar Canal, Estado, Ciudad y Tipo de cliente, sin duplicar NIT.
   • Medible: Los cambios deben reflejarse en la tabla y quedar registrados en la auditoría.
   • Alcanzable: El sistema validará reglas de negocio (ej. no inactivar clientes con pedidos abiertos).
   • Relevante: Asegura información vigente y confiable para gestión.
   • Tiempo: El cambio debe aplicarse y registrarse en menos de 3 segundos.

4. Cambio de estado (Activo/Pendiente/Inactivo)
   Como responsable de canal
   Quiero cambiar el estado del cliente
   Para controlar su operatividad
   Precondiciones
   • Políticas de negocio definidas (ej.: pasar a Inactivo requiere motivo).
   • Validaciones con módulos dependientes (pedidos, cartera).
   Flujo normal

1) Abro Editar del cliente.
2) Selecciono nuevo Estado y motivo si aplica.
3) Confirmo.
4) El sistema valida dependencias y actualiza estado.
   Flujos alternos
   • 2A. Inactivo con saldos pendientes → bloquea y sugiere ruta (ej.: contactar Cartera).
   • 2B. Activo desde Pendiente sin NIT verificado → solicita verificación previa.
   • 3A. Reglas de canal impiden cambio → muestra regla y contacto.
   Criterios
   • Específico: El usuario podrá cambiar el estado de un cliente, con motivo obligatorio en ciertos casos.
   • Medible: El nuevo estado debe mostrarse en la tabla y en el historial de cambios.
   • Alcanzable: El sistema validará dependencias (deudas, pedidos abiertos).
   • Relevante: Garantiza control operativo y cumplimiento de políticas de negocio.
   • Tiempo: La validación y actualización deben completarse en menos de 3 segundos.

5. Evitar duplicados (detección por NIT/Nombre+Ciudad)
   Como operador de datos
   Quiero que el sistema me alerte de posibles duplicados durante la creación/edición
   Para mantener la base única y confiable
   Precondiciones
   • Algoritmo de deduplicación configurado (clave principal NIT; secundarias Nombre+Ciudad, similitud).
   Flujo normal

1) Mientras escribo NIT/Nombre/Ciudad, el sistema consulta coincidencias.
2) Si encuentra similitudes, muestra panel lateral con posibles duplicados.
3) Puedo ver, fusionar o continuar con advertencia (según permisos).
   Flujos alternos
   • 2A. Confirmo duplicado → se abre el existente para edición.
   • 2B. Solicito fusión → asistente de merge consolida campos y auditoría.
   • 2C. Falsa alarma → continúo y registro justificación.
   Criterios
   • Específico: El sistema debe detectar duplicados basados en NIT o Nombre+Ciudad con similitud.
   • Medible: Al menos el 95% de los duplicados deben ser detectados y notificados.
   • Alcanzable: El usuario puede ver, fusionar o continuar con justificación.
   • Relevante: Mejora la calidad y confiabilidad de la base de clientes.
   • Tiempo: La validación de duplicados debe ejecutarse en tiempo real durante la creación/edición.

6. Exportar resultados y acciones masivas
   Como analista comercial
   Quiero exportar la lista filtrada y/o aplicar cambios masivos
   Para análisis externo y operaciones operativas
   Precondiciones
   • Filtros aplicados.
   • Permisos de exportación y de acciones masivas.
   Flujo normal

1) Aplico filtros.
2) Elijo Exportar (CSV/Excel) o Acción masiva (p. ej., cambiar Estado a varios).
3) Confirmo alcance (solo página / todos los resultados) y descargo o ejecuto la acción.
4) El sistema registra auditoría y notifica resultado.
   Flujos alternos
   • 2A. Límite de registros excedido → sugiere refinar filtros o exportación asincrónica vía notificación.
   • 3A. Acción masiva con reglas violadas en algunos registros → aplica a válidos y reporta excepciones.
   Criterios
   • Específico: El sistema debe permitir exportar resultados filtrados y aplicar acciones masivas (ej. cambiar estado).
   • Medible: Los archivos exportados deben contener las columnas visibles y el número correcto de registros.
   • Alcanzable: Acciones masivas deben aplicarse solo a registros válidos y generar reporte de errores.
   • Relevante: Optimiza análisis y operaciones a gran escala.
   • Tiempo: La exportación debe completarse en menos de 10 segundos para 10,000 registros; acciones masivas deben ejecutarse en menos de 5 segundos.
