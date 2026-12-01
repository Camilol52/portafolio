import Seccion from "./Seccion";
import Revelar from "./Revelar";
import Boton from "./Boton";
import type { Textos } from "@/data/contenido";

const TOTAL = 4; // siempre se ven 4 espacios: proyectos reales + "próximamente"

// Los proyectos reales van primero, en tarjeta oscura y a todo el ancho.
// Las tarjetas entran a escena alternando desde la izquierda y la derecha.
export default function Proyectos({ t }: { t: Textos }) {
  const lista = t.proyectos.lista;
  const vacios = Math.max(0, TOTAL - lista.length - 1); // la destacada ocupa 2 espacios

  return (
    <Seccion id="proyectos" titulo={t.proyectos.titulo}>
      <div className="grid gap-6 sm:grid-cols-2">
        {lista.map((p) => (
          <Revelar key={p.slug} sonar className="sm:col-span-2">
            <article className="grid gap-10 rounded-[var(--radio-tarjeta)] bg-black p-8 text-white sm:p-12 lg:grid-cols-[1.4fr_0.6fr] lg:items-center">
              <div>
                <h3 className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">{p.titulo}</h3>
                <div className="mt-5 max-w-2xl space-y-4 text-lg leading-relaxed text-white/70">
                  {p.resumen.map((parrafo, i) => (
                    <p key={i}>{parrafo}</p>
                  ))}
                </div>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {p.tecnologias.map((tec) => (
                    <li key={tec} className="vidrio rounded-full px-4 py-1.5 text-sm">{tec}</li>
                  ))}
                </ul>
                {(p.demo || p.codigo) && (
                  <div className="mt-8 flex gap-3">
                    {p.demo && <Boton href={p.demo} variante="blanco" externo>{t.proyectos.verDemo}</Boton>}
                    {p.codigo && <Boton href={p.codigo} variante="vidrio" externo>{t.proyectos.verCodigo}</Boton>}
                  </div>
                )}
              </div>
              {p.imagen && (
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.imagen.src}
                    alt={p.imagen.alt}
                    width={820}
                    height={820}
                    loading="lazy"
                    className="aspect-square w-full rounded-[20px] object-cover"
                  />
                  <figcaption className="mt-3 text-sm text-white/50">{p.imagen.pie}</figcaption>
                </figure>
              )}
            </article>
          </Revelar>
        ))}

        {Array.from({ length: vacios }, (_, i) => i + lista.length + 1).map((n, i) => (
          <Revelar key={n} retraso={(i % 2) * 0.12} desde={i % 2 ? "derecha" : "izquierda"} sonar={i % 2 === 0}>
            <div className="group flex aspect-[4/3] flex-col justify-between rounded-[var(--radio-tarjeta)] bg-surface p-8 transition-transform duration-700 ease-out hover:-translate-y-1">
              <span className="font-display text-6xl font-bold tracking-tighter text-black/10 transition-colors duration-700 group-hover:text-black/30">
                0{n}
              </span>
              <p className="max-w-xs text-muted">{t.proyectos.vacio}</p>
            </div>
          </Revelar>
        ))}
      </div>
    </Seccion>
  );
}
