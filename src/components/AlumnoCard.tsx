import type { JSX } from "react";

interface AlumnoCardProps {
  nombre: string;
  curso: string;
  notaMedia?: number;
}

export default function AlumnoCard({
  nombre,
  curso,
  notaMedia,
}: AlumnoCardProps): JSX.Element {
  return (
    <section
      style={{
        border: "1px solid #cccccc",
        padding: "16px",
      }}
    >
      <h2>{nombre}</h2>
      <p>{curso}</p>
      <p>{notaMedia !== undefined ? `Nota media: ${notaMedia}` : "Sin evaluar"}</p>
    </section>
  );
}
