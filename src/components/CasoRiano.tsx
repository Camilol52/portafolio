"use client";
// ─────────────────────────────────────────────────────────────
// RIAÑO INTELLIGENCE por dentro: video del recorrido, qué documentos
// recibe y, pantalla por pantalla, una captura con lo que hace.
// (La app usa un modelo local: aquí no puede estar en vivo.)
// En celular se muestran las capturas hechas en celular.
// Imágenes: public/riano/<vista>-<idioma>-<pc|cel>.webp
// ─────────────────────────────────────────────────────────────
import { useRef, useState } from "react";
import { motion } from "motion/react";
import Cifra from "./Cifra";
import VideoRiano from "./VideoRiano";
import { clic } from "@/lib/sonido";
import type { Idioma, Textos } from "@/data/contenido";

export default function CasoRiano({ t, idioma }: { t: Textos["riano"]; idioma: Idioma }) {
  const [i, setI] = useState(0);
  const pantallas = useRef<HTMLDivElement>(null);
  const vista = t.vistas[i];
  const abrir = (n: number) => {
    clic();
    setI(n);
  };

  return (
    <div className="mt-12 border-t border-white/10 pt-12 sm:mt-16 sm:pt-16">
      <h4 className="font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">{t.titulo}</h4>
      <p className="mt-3 max-w-2xl text-white/60">{t.bajada}</p>

      <VideoRiano t={t} idioma={idioma} />

      {/* Qué se le sube: cada tarjeta lleva a la pantalla donde se hace */}
      <h5 className="mt-16 font-display text-xl font-bold tracking-[-0.02em]">{t.documentos.titulo}</h5>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {t.documentos.lista.map((d) => (
          <button
            key={d.vista}
            type="button"
            onClick={() => {
              abrir(t.vistas.findIndex((v) => v.id === d.vista));
              pantallas.current?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="flex flex-col rounded-[20px] border border-dashed border-white/25 p-5 text-left transition-colors hover:border-white/60 hover:bg-white/5 sm:p-6"
          >
            <span className="flex items-baseline justify-between gap-3">
              <span className="text-lg font-medium">{d.nombre}</span>
              <span className="text-sm text-white/60">{d.formato}</span>
            </span>
            <span className="mt-2 block leading-snug text-white/60">{d.texto}</span>
          </button>
        ))}
      </div>

      <div ref={pantallas} className="scroll-mt-24 pt-16">
        <h5 id="riano-pantallas" className="font-display text-xl font-bold tracking-[-0.02em]">{t.pantallas}</h5>
        <div role="tablist" aria-labelledby="riano-pantallas" className="mt-5 grid grid-cols-2 gap-1 rounded-[24px] bg-white/10 p-1 text-sm font-medium lg:grid-cols-4">
          {t.vistas.map((v, n) => (
            <button
              key={v.id}
              type="button"
              role="tab"
              id={`riano-${v.id}`}
              aria-selected={n === i}
              aria-controls="riano-vista"
              onClick={() => abrir(n)}
              className={`relative z-10 rounded-full px-3 py-2.5 transition-colors duration-300 ${n === i ? "text-black" : "text-white/60 hover:text-white"}`}
            >
              {n === i && (
                <motion.span layoutId="seg-riano" className="absolute inset-0 -z-10 rounded-full bg-white" transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />
              )}
              {v.nombre}
            </button>
          ))}
        </div>

        <div id="riano-vista" role="tabpanel" aria-labelledby={`riano-${vista.id}`} className="mt-6">
          <ul key={vista.id} className="aparecer grid gap-x-8 gap-y-3 leading-snug text-white/75 sm:min-h-[5.6em] sm:grid-cols-3">
            {vista.puntos.map((x) => (
              <li key={x} className="border-l border-white/25 pl-4">{x}</li>
            ))}
          </ul>
          <div className="mt-6 overflow-hidden rounded-[20px] ring-1 ring-white/15">
            <picture key={vista.id} className="aparecer block">
              <source media="(max-width: 639px)" srcSet={`/riano/${vista.id}-${idioma}-cel.webp`} width={780} height={1440} />
              <img src={`/riano/${vista.id}-${idioma}-pc.webp`} alt={vista.alt} width={1920} height={1200} loading="lazy" className="h-auto w-full" />
            </picture>
          </div>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
        {t.cifras.map((c, n) => (
          <div key={c.texto}>
            <p className="font-display text-4xl font-bold tracking-tighter">
              <Cifra valor={c.valor} prefijo={c.prefijo} sufijo={c.sufijo} retraso={n * 0.12} />
            </p>
            <p className="mt-2 text-sm leading-snug text-white/60">{c.texto}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-[24px] bg-white/[0.06] p-6 ring-1 ring-white/10 sm:p-8">
        <h5 className="font-display text-xl font-bold tracking-[-0.02em]">{t.como.titulo}</h5>
        <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {t.como.puntos.map((p) => (
            <li key={p.nombre}>
              <p className="font-medium">{p.nombre}</p>
              <p className="mt-1 leading-relaxed text-white/60">{p.texto}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-white/50">{t.nota}</p>
      </div>
    </div>
  );
}
