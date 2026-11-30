import Seccion from "./Seccion";
import type { Textos } from "@/data/contenido";

// Título, certificaciones y cursos: se agregan en contenido.ts.
export default function Formacion({ t }: { t: Textos }) {
  return (
    <Seccion id="formacion" titulo={t.formacion.titulo}>
      <ul className="divide-y divide-line border-y border-line">
        {t.formacion.items.map((f) => (
          <li key={f.titulo} className="flex flex-col justify-between gap-1 py-5 sm:flex-row">
            <span className="font-medium">{f.titulo}</span>
            <span className="text-muted">
              {f.lugar}
              {f.fecha && ` · ${f.fecha}`}
            </span>
          </li>
        ))}
      </ul>
    </Seccion>
  );
}
