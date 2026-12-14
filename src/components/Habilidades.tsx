import Seccion from "./Seccion";
import Revelar from "./Revelar";
import type { Textos } from "@/data/contenido";

// Íconos de línea, un trazo por grupo (24 × 24)
const ICONOS: Record<string, string> = {
  datos: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  codigo: "m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15",
  video: "M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm5 4v6l5-3-5-3Z",
  equipo: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9c0-3.3 2.7-6 6-6s6 2.7 6 6M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.6c1.8.9 3 2.9 3 5.4",
};

// Arriba, la especialidad (IA) en tarjeta negra y por áreas, con enlace a los
// proyectos donde se aplicó. Debajo, cuatro tarjetas claras con lo que la apoya.
export default function Habilidades({ t }: { t: Textos }) {
  const { titulo, usado, principal, grupos } = t.habilidades;
  return (
    <Seccion id="habilidades" titulo={titulo}>
      <div className="grid gap-6 md:grid-cols-2">
        <Revelar umbral={0.1} className="min-w-0 md:col-span-2">
          <div className="grid gap-10 rounded-[var(--radio-tarjeta)] bg-black p-8 text-white sm:p-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="flex flex-col">
              <h3 className="texto-tornasol pb-1 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
                {principal.nombre}
              </h3>
              <p className="mt-4 max-w-sm text-lg leading-relaxed text-white/70">{principal.frase}</p>
              <div className="mt-8 lg:mt-auto lg:pt-10">
                <p className="text-sm text-white/60">{usado}</p>
                <ul className="mt-1">
                  {principal.usos.map((u) => (
                    <li key={u.href}>
                      <a href={u.href} className="group inline-flex items-center gap-2 py-1.5 font-medium">
                        <span className="underline decoration-white/30 underline-offset-4 transition-colors group-hover:decoration-white">
                          {u.texto}
                        </span>
                        <span aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5">↑</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <dl className="divide-y divide-white/10">
              {principal.areas.map((a) => (
                <div key={a.nombre} className="py-6 first:pt-0 last:pb-0">
                  <dt className="font-medium">{a.nombre}</dt>
                  <dd>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {a.items.map((item) => (
                        <li key={item} className="rounded-full bg-white/10 px-3.5 py-1.5 text-sm text-white/85">{item}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Revelar>

        {grupos.map((g, i) => (
          <Revelar key={g.nombre} retraso={(i % 2) * 0.12} className="min-w-0">
            <div className="h-full rounded-[var(--radio-tarjeta)] bg-surface p-8">
              <svg
                viewBox="0 0 24 24"
                aria-hidden
                className="h-7 w-7 fill-none stroke-current stroke-[1.5]"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={ICONOS[g.icono]} />
              </svg>
              <h3 className="mt-6 font-display text-xl font-semibold tracking-tight sm:text-2xl">{g.nombre}</h3>
              <p className="mt-2 text-muted">{g.frase}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li key={item} className="rounded-full bg-white px-3.5 py-1.5 text-sm">{item}</li>
                ))}
              </ul>
            </div>
          </Revelar>
        ))}
      </div>
    </Seccion>
  );
}
