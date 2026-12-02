import type { Metadata } from "next";
import FondoTornasol from "@/components/FondoTornasol";

// Página interna SOLO para generar la miniatura de LinkedIn (Destacado), 1200×630.
// Pocas palabras: se ve pequeña. Lo más importante, "AI ENGINEER", en tornasol.
export const metadata: Metadata = { title: "Miniatura", robots: { index: false, follow: false } };

export default function Miniatura() {
  return (
    <main className="relative isolate flex h-[630px] w-[1200px] flex-col items-center justify-center overflow-hidden bg-black text-white">
      <FondoTornasol automatico />
      {/* velo: oscurece para que el texto resalte */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(0_0_0/0.3)_0%,rgb(0_0_0/0.55)_100%)]" />
      <div className="relative flex flex-col items-center text-center">
        <p className="vidrio rounded-full px-6 py-2 text-xl font-medium uppercase tracking-[0.3em] text-white/90">
          Portafolio
        </p>
        <p className="texto-tornasol mt-8 whitespace-nowrap pb-3 font-display text-[8.4rem] font-extrabold uppercase leading-[0.9] tracking-[-0.045em]">
          AI Engineer
        </p>
        <p className="mt-6 text-4xl font-semibold tracking-tight text-white">
          Camilo Riaño <span className="text-white/50">·</span> Ingeniero Multimedia
        </p>
      </div>
    </main>
  );
}
