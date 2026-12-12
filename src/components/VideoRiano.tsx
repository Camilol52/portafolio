"use client";
// Recorrido por Riaño Intelligence. Los capítulos los escribe el mismo
// programa que graba: p2p-copilot/scripts/record_tour.py
// En celular se usa la grabación hecha en formato vertical.
import { useSyncExternalStore } from "react";
import Recorrido from "./Recorrido";
import capitulos from "@/data/recorrido-riano.json";
import type { Idioma, Textos } from "@/data/contenido";

const CELULAR = "(max-width: 639px)";
const escuchar = (avisar: () => void) => {
  const m = window.matchMedia(CELULAR);
  m.addEventListener("change", avisar);
  return () => m.removeEventListener("change", avisar);
};

export default function VideoRiano({ t, idioma }: { t: Textos["riano"]; idioma: Idioma }) {
  const celular = useSyncExternalStore(escuchar, () => window.matchMedia(CELULAR).matches, () => null);
  const clave = `${idioma}-${celular ? "cel" : "pc"}` as keyof typeof capitulos;
  const listo = celular !== null;

  return (
    <Recorrido
      src={listo ? `/riano/recorrido-${clave}.mp4` : undefined}
      poster={listo ? `/riano/recorrido-${clave}.webp` : undefined}
      forma="aspect-[720/1330] sm:aspect-[8/5]"
      lista={capitulos[clave].capitulos}
      duracion={capitulos[clave].duracion}
      vistas={t.vistas}
      textos={t.video}
    />
  );
}
