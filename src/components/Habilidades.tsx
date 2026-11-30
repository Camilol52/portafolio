import Seccion from "./Seccion";
import type { Textos } from "@/data/contenido";

// Tres columnas: IA · Ingeniería · Multimedia (el diferencial).
export default function Habilidades({ t }: { t: Textos }) {
  return (
    <Seccion id="habilidades" titulo={t.habilidades.titulo}>
      <div className="grid gap-10 sm:grid-cols-3">
        {t.habilidades.grupos.map((g) => (
          <div key={g.nombre}>
            <h3 className="mb-4 font-semibold">{g.nombre}</h3>
            <ul className="space-y-2 text-muted">
              {g.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Seccion>
  );
}
