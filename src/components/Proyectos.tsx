import Seccion from "./Seccion";
import Revelar from "./Revelar";
import Boton from "./Boton";
import CasoCerebro from "./CasoCerebro";
import CasoRiano from "./CasoRiano";
import QueEs from "./QueEs";
import type { Idioma, Textos } from "@/data/contenido";

// Cada proyecto va en tarjeta oscura y a todo el ancho.
export default function Proyectos({ t, idioma }: { t: Textos; idioma: Idioma }) {
  const lista = t.proyectos.lista;

  return (
    <Seccion id="proyectos" titulo={t.proyectos.titulo}>
      <div className="grid gap-6">
        {lista.map((p) => (
          <Revelar key={p.slug} sonar umbral={0.02} className="min-w-0">
            <article id={p.slug} className="scroll-mt-28 rounded-[var(--radio-tarjeta)] bg-black p-8 text-white sm:p-12">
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
      </div>
    </Seccion>
  );
}
