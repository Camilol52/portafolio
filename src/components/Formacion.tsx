import Seccion from "./Seccion";
import Revelar from "./Revelar";
import type { Textos } from "@/data/contenido";

// Título, certificaciones y cursos: se agregan en contenido.ts.
export default function Formacion({ t }: { t: Textos }) {
  return (
    <Seccion id="formacion" titulo={t.formacion.titulo}>
      <ul className="border-t border-line">
        {t.formacion.items.map((f, i) => (
          <Revelar key={f.titulo} retraso={i * 0.1} desde="izquierda">
            <li className="flex flex-col justify-between gap-1 border-b border-line py-7 sm:flex-row sm:items-center">
              <span className="text-2xl font-medium tracking-tight">{f.titulo}</span>
              <span className="text-muted">
                {f.lugar}
                {f.fecha && ` · ${f.fecha}`}
              </span>
            </li>
          </Revelar>
        ))}
      </ul>
    </Seccion>
  );
}
