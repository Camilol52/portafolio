"use client";
// Número que "cuenta" desde 0 hasta su valor cuando aparece en pantalla.
// Se escribe directo en el texto (sin re-renderizar React en cada cuadro),
// por eso es muy fluido.
import { useEffect, useRef } from "react";
import { animate, useInView } from "motion/react";
import { deslizar } from "@/lib/sonido";

export default function Cifra({
  valor,
  prefijo = "",
  sufijo = "",
  decimales = 0,
  retraso = 0,
}: {
  valor: number;
  prefijo?: string;
  sufijo?: string;
  decimales?: number;
  retraso?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.6 });

  useEffect(() => {
    if (!visible || !ref.current) return;
    const el = ref.current;
    if (retraso === 0) deslizar();
    const control = animate(0, valor, {
      duration: 2.2,
      delay: retraso,
      ease: [0.16, 1, 0.3, 1], // arranca rápido y frena suave al final
      onUpdate: (v) => {
        el.textContent = prefijo + v.toFixed(decimales).replace(".", ",") + sufijo;
      },
    });
    return () => control.stop();
  }, [visible, valor, prefijo, sufijo, decimales, retraso]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefijo}
      {(0).toFixed(decimales).replace(".", ",")}
      {sufijo}
    </span>
  );
}
