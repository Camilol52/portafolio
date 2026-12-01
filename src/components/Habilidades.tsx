import Seccion from "./Seccion";
import Revelar from "./Revelar";
import type { Textos } from "@/data/contenido";

// Tres tarjetas: IA · Ingeniería · Multimedia. Cada habilidad es una píldora.
export default function Habilidades({ t }: { t: Textos }) {
  return (
    <Seccion id="habilidades" titulo={t.habilidades.titulo}>
      <div className="grid gap-6 md:grid-cols-2">
        {t.habilidades.grupos.map((g, i) => (
          <Revelar key={g.nombre} retraso={(i % 2) * 0.12}>
            <div className="h-full rounded-[var(--radio-tarjeta)] bg-surface p-8">
              <h3 className="mb-6 font-display text-2xl font-semibold tracking-tight">{g.nombre}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li key={item} className="rounded-full bg-white px-4 py-2 text-sm shadow-[0_1px_2px_rgb(0_0_0/0.05)]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Revelar>
        ))}
      </div>
    </Seccion>
  );
}
