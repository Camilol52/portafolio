"use client";
// ─────────────────────────────────────────────────────────────
// Recorrido por RIAÑO INTELLIGENCE con capturas REALES de la app
// (la app corre en el computador de quien la usa, con un modelo
// local, así que aquí no puede estar en vivo).
//
// Cada pestaña = una captura + qué se está viendo. En celular se
// muestra la captura hecha en celular, para que el texto se lea.
// Las imágenes están en public/riano/<vista>-<idioma>-<pc|cel>.webp
// ─────────────────────────────────────────────────────────────
import { useState } from "react";
import { motion } from "motion/react";
import Cifra from "./Cifra";
import { clic } from "@/lib/sonido";
import type { Idioma, Textos } from "@/data/contenido";

export default function CasoRiano({ t, idioma }: { t: Textos["riano"]; idioma: Idioma }) {
  const [i, setI] = useState(0);
  const vista = t.vistas[i];

  return (
    <div className="mt-12 border-t border-white/10 pt-12 sm:mt-16 sm:pt-16">
      <h4 className="font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">{t.titulo}</h4>
      <p className="mt-3 max-w-2xl text-white/60">{t.bajada}</p>

      {/* 2×2 en celular, una sola fila desde tableta */}
      <div role="tablist" aria-label={t.titulo} className="mt-8 grid grid-cols-2 gap-1 rounded-[22px] bg-white/10 p-1 text-sm font-medium sm:inline-grid sm:grid-cols-4 sm:rounded-full">
        {t.vistas.map((v, n) => (
          <button
            key={v.id}
            type="button"
            role="tab"
            id={`riano-${v.id}`}
            aria-selected={n === i}
            aria-controls="riano-vista"
            onClick={() => {
              clic();
              setI(n);
            }}
            className={`relative z-10 rounded-full px-5 py-2.5 transition-colors duration-300 ${n === i ? "text-black" : "text-white/60 hover:text-white"}`}
          >
            {n === i && (
              <motion.span layoutId="seg-riano" className="absolute inset-0 -z-10 rounded-full bg-white" transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />
            )}
            {v.nombre}
          </button>
        ))}
      </div>

      <div id="riano-vista" role="tabpanel" aria-labelledby={`riano-${vista.id}`} className="mt-6">
        <p className="min-h-[3.2em] max-w-3xl text-lg leading-snug text-white/80">{vista.texto}</p>
        <div className="mt-5 overflow-hidden rounded-[20px] ring-1 ring-white/15">
          <picture key={vista.id} className="aparecer block">
            <source media="(max-width: 639px)" srcSet={`/riano/${vista.id}-${idioma}-cel.webp`} width={780} height={1440} />
            <img src={`/riano/${vista.id}-${idioma}-pc.webp`} alt={vista.alt} width={1920} height={1200} loading="lazy" className="h-auto w-full" />
          </picture>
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
