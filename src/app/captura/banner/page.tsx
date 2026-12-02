import type { Metadata } from "next";
import FondoTornasol from "@/components/FondoTornasol";

// Página interna SOLO para generar el banner (portada) de LinkedIn: 1584×396.
// El texto va a la derecha: abajo a la izquierda LinkedIn pone la foto de perfil.
export const metadata: Metadata = { title: "Banner", robots: { index: false, follow: false } };

export default function Banner() {
  return (
    <main className="relative isolate flex h-[396px] w-[1584px] items-center justify-end overflow-hidden bg-black text-white">
      <FondoTornasol automatico nitido />
      {/* velo: más oscuro a la derecha, donde va el texto */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/10 via-black/25 to-black/45" />
      <div className="relative mr-[90px] flex flex-col items-end text-right">
        {/* Liquid Glass muy transparente: casi sin relleno, borde de luz y reflejos internos */}
        <p
          style={{
            background:
              "linear-gradient(135deg, rgb(255 255 255 / 0.10) 0%, rgb(255 255 255 / 0.02) 45%, rgb(255 255 255 / 0.06) 100%)",
            backdropFilter: "blur(2px) saturate(170%) brightness(1.25)",
            WebkitBackdropFilter: "blur(2px) saturate(170%) brightness(1.25)",
            border: "1px solid rgb(255 255 255 / 0.32)",
            boxShadow:
              "inset 0 1px 0 rgb(255 255 255 / 0.6), inset 0 -1px 1px rgb(255 255 255 / 0.18), inset 0 0 14px rgb(255 255 255 / 0.06), 0 8px 24px rgb(0 0 0 / 0.18)",
          }}
          className="rounded-full px-5 py-1.5 text-base font-medium uppercase tracking-[0.3em] text-white"
        >
          Ingeniero Multimedia
        </p>
        {/* Tornasol fijo (lavanda → rosa → menta): el animado cambia de color en cada captura */}
        <p
          style={{ backgroundImage: "linear-gradient(100deg, #eef2ff 0%, #c7d2fe 22%, #f0abfc 48%, #c7d2fe 70%, #99f6e4 88%, #a7f3d0 100%)" }}
          className="mt-4 whitespace-nowrap bg-clip-text pb-2 text-transparent font-display text-[6.6rem] font-extrabold uppercase leading-[0.9] tracking-[-0.045em]">
          AI Engineer
        </p>
        <p className="mt-3 text-[1.7rem] font-semibold tracking-tight text-white">
          AI Automation &amp; LLM Applications <span className="text-white/40">·</span>{" "}
          <span className="font-medium text-white/75">Python · Agentes · RAG</span>
        </p>      </div>
    </main>
  );
}
