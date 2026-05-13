import type { JSX } from "react";

interface TituloSeccionProps {
  texto: string;
}

export default function TituloSeccion({ texto }: TituloSeccionProps): JSX.Element {
  return <h1>{texto}</h1>;
}
