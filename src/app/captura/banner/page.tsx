import type { Metadata } from "next";
import FondoTornasol from "@/components/FondoTornasol";

// Página interna SOLO para generar el banner (portada) de LinkedIn: 1584×396.
// El texto va a la derecha: abajo a la izquierda LinkedIn pone la foto de perfil.
export const metadata: Metadata = { title: "Banner", robots: { index: false, follow: false } };

export default function Banner() {
  return (
    <main className="relative isolate flex h-[396px] w-[1584px] items-center justify-end overflow-hidden bg-black text-white">
      <FondoTornasol automatico />
      {/* velo: más oscuro a la derecha, donde va el texto */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/10 via-black/35 to-black/75" />
      <div className="relative mr-[90px] flex flex-col items-end text-right">
        <p className="vidrio rounded-full px-5 py-1.5 text-base font-medium uppercase tracking-[0.3em] text-white/90">
          Ingeniero Multimedia
        </p>
        <p className="texto-tornasol mt-4 whitespace-nowrap pb-2 font-display text-[6.6rem] font-extrabold uppercase leading-[0.9] tracking-[-0.045em]">
          AI Engineer
        </p>
        <p className="mt-3 text-[1.7rem] font-semibold tracking-tight text-white">
          AI Automation &amp; LLM Applications <span className="text-white/40">·</span>{" "}
          <span className="font-medium text-white/75">Python · Agentes · RAG</span>
        </p>
        <p className="mt-3 text-lg font-medium tracking-wide text-white/55">ing-camilo.vercel.app</p>
      </div>
    </main>
  );
}
