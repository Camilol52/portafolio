import type { Metadata } from "next";
import FondoTornasol from "@/components/FondoTornasol";

// Página interna SOLO para generar la imagen de vista previa (1200×630):
// fondo de metal tornasol con ondas + emoji de portafolio.
// No aparece en el menú y se pide a los buscadores que no la indexen.
export const metadata: Metadata = { title: "Captura", robots: { index: false, follow: false } };

export default function Captura() {
  return (
    <main className="relative isolate flex h-[630px] w-[1200px] items-center justify-center overflow-hidden bg-black">
      <FondoTornasol automatico />
      {/* velo radial: oscurece bordes y deja el centro más vivo */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgb(0_0_0/0.55)_100%)]" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/og/maletin.png"
        alt=""
        width={300}
        height={300}
        className="relative h-[300px] w-[300px] [filter:drop-shadow(0_20px_45px_rgb(0_0_0/0.6))_drop-shadow(0_0_60px_rgb(200_190_255/0.25))]"
      />
    </main>
  );
}
