"use client";
// Botón único del sitio: TODOS los botones usan este componente,
// así tienen la misma redondez, el mismo vidrio y el mismo sonido.
import { clic, hover } from "@/lib/sonido";

type Variante = "vidrio" | "claro" | "solido" | "blanco";

const ESTILOS: Record<Variante, string> = {
  vidrio: "vidrio text-white", // sobre fondos oscuros (inicio)
  claro: "vidrio-claro text-foreground", // sobre fondos blancos
  solido: "bg-foreground text-white shadow-[0_8px_30px_rgb(0_0_0/0.18)]",
  blanco: "bg-white text-black shadow-[0_8px_30px_rgb(0_0_0/0.25)]",
};

export default function Boton({
  href,
  children,
  variante = "claro",
  descargar,
  externo,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variante?: Variante;
  descargar?: boolean;
  externo?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      download={descargar || undefined}
      target={externo ? "_blank" : undefined}
      rel={externo ? "noreferrer" : undefined}
      onPointerEnter={hover}
      onClick={clic}
      className={`boton inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium ${ESTILOS[variante]} ${className}`}
    >
      {children}
    </a>
  );
}
