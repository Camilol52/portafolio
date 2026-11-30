import Seccion from "./Seccion";
import type { Textos } from "@/data/contenido";

// Rejilla de tarjetas. Lee la lista de proyectos de contenido.ts:
// mientras esté vacía, muestra tarjetas "próximamente".
export default function Proyectos({ t }: { t: Textos }) {
  const lista = t.proyectos.lista;
  return (
    <Seccion id="proyectos" titulo={t.proyectos.titulo}>
      {lista.length === 0 ? (
        <div className="grid gap-6 sm:grid-cols-2">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="flex aspect-[4/3] items-end rounded-2xl border border-dashed border-line p-6">
              <p className="text-sm text-muted">
                0{n} — {t.proyectos.vacio}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {lista.map((p) => (
            <article key={p.slug} className="rounded-2xl border border-line p-6 transition hover:border-foreground">
              <h3 className="text-xl font-semibold">{p.titulo}</h3>
              <p className="mt-3 text-muted">{p.resumen}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.tecnologias.map((tec) => (
                  <li key={tec} className="rounded-full bg-surface px-3 py-1 text-xs">{tec}</li>
                ))}
              </ul>
              <div className="mt-6 flex gap-4 text-sm">
                {p.demo && <a href={p.demo} className="text-accent hover:underline">{t.proyectos.verDemo} ↗</a>}
                {p.codigo && <a href={p.codigo} className="text-accent hover:underline">{t.proyectos.verCodigo} ↗</a>}
              </div>
            </article>
          ))}
        </div>
      )}
    </Seccion>
  );
}
