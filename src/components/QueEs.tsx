import type { QueEs as Datos } from "@/data/contenido";

// Lo primero que se lee de cada proyecto: qué es, en una frase, y qué entra,
// qué hace y qué sale. Va ANTES de la historia y de la herramienta.
export default function QueEs({ t }: { t: Datos }) {
  return (
    <div className="mt-6">
      <p className="max-w-3xl text-xl font-medium leading-snug tracking-[-0.01em] sm:text-2xl">{t.frase}</p>
      <dl className="mt-8 grid gap-px overflow-hidden rounded-[20px] bg-white/10 ring-1 ring-white/10 sm:grid-cols-3">
        {t.pasos.map((p) => (
          <div key={p.nombre} className="bg-[#0f0f11] p-5 sm:p-6">
            <dt className="text-sm font-medium text-white/60">{p.nombre}</dt>
            <dd className="mt-1.5 leading-snug">{p.texto}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
