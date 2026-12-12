import Seccion from "./Seccion";
import Revelar from "./Revelar";
import Boton from "./Boton";
import CasoCerebro from "./CasoCerebro";
import CasoRiano from "./CasoRiano";
import QueEs from "./QueEs";
import type { Idioma, Textos } from "@/data/contenido";

const TOTAL = 4; // los reales van a todo el ancho; los que faltan hasta 4 salen como "próximamente"

// Los proyectos reales van primero, en tarjeta oscura y a todo el ancho.
// Las tarjetas entran a escena alternando desde la izquierda y la derecha.
export default function Proyectos({ t, idioma }: { t: Textos; idioma: Idioma }) {
  const lista = t.proyectos.lista;
  const vacios = Math.max(0, TOTAL - lista.length);

  return (
    <Seccion id="proyectos" titulo={t.proyectos.titulo}>
      <div className="grid gap-6 sm:grid-cols-2">
        {lista.map((p) => (
          <Revelar key={p.slug} sonar umbral={0.02} className="min-w-0 sm:col-span-2">
            <article className="rounded-[var(--radio-tarjeta)] bg-black p-8 text-white sm:p-12">
              {/* Primero qué es, sin rodeos; después la historia y la herramienta */}
              <h3 className="texto-tornasol font-display pb-1 text-3xl font-bold tracking-[-0.03em] sm:text-5xl sm:leading-[1.08]">{p.titulo}</h3>
              <QueEs t={p.que} />
              <div className={`mt-10 grid gap-10 sm:mt-12 ${p.imagen ? "lg:grid-cols-[1.4fr_0.6fr] lg:items-center" : ""}`}>
              <div>
                <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-white/70">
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
                    height={918}
                    loading="lazy"
                    className="h-auto w-full rounded-[20px]"
                  />
                  <figcaption className="mt-4 text-sm font-medium text-white/70">{p.imagen.pie}</figcaption>
                </figure>
              )}
              </div>
              {/* El caso interactivo va dentro de la misma tarjeta: todo visitante lo ve */}
              {p.slug === "edicion-automatizada" && <CasoCerebro t={t.caso} idioma={idioma} />}
              {p.slug === "riano-intelligence" && <CasoRiano t={t.riano} idioma={idioma} />}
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
