import type { JSX } from "react";
import AlumnoCard from "@/components/AlumnoCard";
import EstadoAlumno from "@/components/EstadoAlumno";
import TituloSeccion from "@/components/TituloSeccion";

export default function HomePage(): JSX.Element {
  return (
    <main
      style={{
        maxWidth: "600px",
        margin: "40px auto",
        padding: "24px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <TituloSeccion texto="Listado de alumnos" />

      <div style={{ marginBottom: "16px" }}>
        <AlumnoCard nombre="Ana" curso="DAW" notaMedia={8.5} />
        <EstadoAlumno activo={true} />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <AlumnoCard nombre="Luis" curso="DAM" />
        <EstadoAlumno activo={false} />
      </div>
    </main>
  );
}
