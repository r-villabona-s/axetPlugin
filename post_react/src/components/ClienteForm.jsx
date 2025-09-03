import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
// import { useDeduplicacion } from "../hooks/useDeduplicacion"; // Placeholder
// import { useClientes } from "../hooks/useClientes"; // Placeholder

const ESTADOS = [
  { value: "Activo", label: "Activo" },
  { value: "Pendiente", label: "Pendiente" },
  { value: "Inactivo", label: "Inactivo" },
];

const CANALES = [
  { value: "Tienda", label: "Tienda" },
  { value: "Online", label: "Online" },
  { value: "Distribuidor", label: "Distribuidor" },
];

const TIPOS = [
  { value: "Minorista", label: "Minorista" },
  { value: "Mayorista", label: "Mayorista" },
  { value: "Corporativo", label: "Corporativo" },
];

const initialValues = {
  nombre: "",
  nit: "",
  canal: "",
  estado: "Activo",
  ciudad: "",
  tipo: "",
};

const validationSchema = Yup.object({
  nombre: Yup.string().required("El nombre es obligatorio"),
  nit: Yup.string()
    .matches(/^[0-9\-]+$/, "Formato de NIT inválido")
    .required("El NIT es obligatorio"),
  canal: Yup.string().required("El canal es obligatorio"),
  estado: Yup.string().required("El estado es obligatorio"),
  ciudad: Yup.string().required("La ciudad es obligatoria"),
  tipo: Yup.string().required("El tipo de cliente es obligatorio"),
});

const ClienteForm = ({ onSubmit, initialData = null, modo = "crear" }) => {
  // const { buscarDuplicados } = useDeduplicacion();
  // const { crearCliente, editarCliente } = useClientes();

  const formik = useFormik({
    initialValues: initialData || initialValues,
    validationSchema,
    onSubmit: (values, { setSubmitting, setErrors, resetForm }) => {
      // Aquí iría la lógica de deduplicación y guardado real
      // buscarDuplicados(values.nit, values.nombre, values.ciudad);
      // if (modo === "crear") crearCliente(values);
      // else editarCliente(values);
      setSubmitting(false);
      if (onSubmit) onSubmit(values);
      // resetForm();
    },
    enableReinitialize: true,
  });

  return (
    <form onSubmit={formik.handleSubmit} style={{ maxWidth: 500, margin: "0 auto" }}>
      <h2>{modo === "crear" ? "Crear nuevo cliente" : "Editar cliente"}</h2>
      <div>
        <label htmlFor="nombre">Nombre/Razón Social *</label>
        <input
          id="nombre"
          name="nombre"
          value={formik.values.nombre}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.nombre && formik.errors.nombre && (
          <div className="error">{formik.errors.nombre}</div>
        )}
      </div>
      <div>
        <label htmlFor="nit">NIT *</label>
        <input
          id="nit"
          name="nit"
          value={formik.values.nit}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.nit && formik.errors.nit && (
          <div className="error">{formik.errors.nit}</div>
        )}
      </div>
      <div>
        <label htmlFor="canal">Canal *</label>
        <select
          id="canal"
          name="canal"
          value={formik.values.canal}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        >
          <option value="">Seleccione...</option>
          {CANALES.map((c) => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </select>
        {formik.touched.canal && formik.errors.canal && (
          <div className="error">{formik.errors.canal}</div>
        )}
      </div>
      <div>
        <label htmlFor="estado">Estado *</label>
        <select
          id="estado"
          name="estado"
          value={formik.values.estado}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        >
          {ESTADOS.map((e) => (
            <option key={e.value} value={e.value}>{e.label}</option>
          ))}
        </select>
        {formik.touched.estado && formik.errors.estado && (
          <div className="error">{formik.errors.estado}</div>
        )}
      </div>
      <div>
        <label htmlFor="ciudad">Ciudad *</label>
        <input
          id="ciudad"
          name="ciudad"
          value={formik.values.ciudad}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.ciudad && formik.errors.ciudad && (
          <div className="error">{formik.errors.ciudad}</div>
        )}
      </div>
      <div>
        <label htmlFor="tipo">Tipo de cliente *</label>
        <select
          id="tipo"
          name="tipo"
          value={formik.values.tipo}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        >
          <option value="">Seleccione...</option>
          {TIPOS.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
        {formik.touched.tipo && formik.errors.tipo && (
          <div className="error">{formik.errors.tipo}</div>
        )}
      </div>
      {/* Aquí se mostraría el panel de deduplicados sugeridos si existieran */}
      <div style={{ marginTop: 24 }}>
        <button type="submit" disabled={formik.isSubmitting}>
          {modo === "crear" ? "Guardar cliente" : "Guardar cambios"}
        </button>
      </div>
    </form>
  );
};

export default ClienteForm;
