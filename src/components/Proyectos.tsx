import Seccion from "./Seccion";
import Revelar from "./Revelar";
import Boton from "./Boton";
import type { Textos } from "@/data/contenido";

// Las tarjetas entran a escena una tras otra (retraso escalonado),
// alternando desde la izquierda y la derecha.
export default function Proyectos({ t }: { t: Textos }) {
  const lista = t.proyectos.lista;
  return (
    <Seccion id="proyectos" titulo={t.proyectos.titulo}>
      <div className="grid gap-6 sm:grid-cols-2">
        {lista.length === 0
          ? [1, 2, 3, 4].map((n, i) => (
              <Revelar key={n} retraso={(i % 2) * 0.12} desde={i % 2 ? "derecha" : "izquierda"} sonar={i % 2 === 0}>
                <div className="group flex aspect-[4/3] flex-col justify-between rounded-[var(--radio-tarjeta)] bg-surface p-8 transition-transform duration-700 ease-out hover:-translate-y-1">
                  <span className="font-display text-6xl font-bold tracking-tighter text-black/10 transition-colors duration-700 group-hover:text-black/40">
                    0{n}
                  </span>
                  <p className="max-w-xs text-muted">{t.proyectos.vacio}</p>
                </div>
              </Revelar>
            ))
          : lista.map((p, i) => (
              <Revelar key={p.slug} retraso={(i % 2) * 0.12} desde={i % 2 ? "derecha" : "izquierda"} sonar={i % 2 === 0}>
                <article className="flex h-full flex-col rounded-[var(--radio-tarjeta)] bg-surface p-8">
                  <h3 className="text-2xl font-semibold tracking-tight">{p.titulo}</h3>
                  <p className="mt-3 text-muted">{p.resumen}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {p.tecnologias.map((tec) => (
                      <li key={tec} className="rounded-full bg-white px-3 py-1 text-xs">{tec}</li>
                    ))}
                  </ul>
                  <div className="mt-8 flex gap-3">
                    {p.demo && <Boton href={p.demo} variante="solido" externo>{t.proyectos.verDemo}</Boton>}
                    {p.codigo && <Boton href={p.codigo} variante="claro" externo>{t.proyectos.verCodigo}</Boton>}
                  </div>
                </article>
              </Revelar>
            ))}
      </div>
    </Seccion>
  );
}
