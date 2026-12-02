import type { Metadata } from "next";
import FondoTornasol from "@/components/FondoTornasol";

// Página interna SOLO para generar la miniatura de LinkedIn (Destacado), 1200×630.
// Solo "PORTFOLIO" centrado, con el tornasol completo (todos los colores a la vista).
export const metadata: Metadata = { title: "Miniatura", robots: { index: false, follow: false } };

// Degradado multicolor que cubre la palabra entera (sin animación: es una captura)
const MULTICOLOR =
  "linear-gradient(100deg, #eef2ff 0%, #c7d2fe 22%, #f0abfc 48%, #c7d2fe 70%, #99f6e4 88%, #a7f3d0 100%)";

export default function Miniatura() {
  return (
    <main className="relative isolate flex h-[630px] w-[1200px] items-center justify-center overflow-hidden bg-black text-white">
      <FondoTornasol automatico nitido />
      {/* velo: oscurece para que el texto resalte */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(0_0_0/0.3)_0%,rgb(0_0_0/0.55)_100%)]" />
      <p
        style={{ backgroundImage: MULTICOLOR }}
        className="relative whitespace-nowrap bg-clip-text pb-3 font-display text-[8.4rem] font-extrabold uppercase leading-[0.9] tracking-[-0.045em] text-transparent"
      >
        Portfolio
      </p>
    </main>
  );
}
