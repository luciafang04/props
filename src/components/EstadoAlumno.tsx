import type { JSX } from "react";

interface EstadoAlumnoProps {
  activo: boolean;
}

export default function EstadoAlumno({ activo }: EstadoAlumnoProps): JSX.Element {
  return (
    <p
      style={{
        border: "1px solid #cccccc",
        padding: "8px 16px",
        marginTop: "8px",
      }}
    >
      {activo ? "Activo" : "Inactivo"}
    </p>
  );
}
