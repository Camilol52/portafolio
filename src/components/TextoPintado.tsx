"use client";
// Texto que se "pinta" de gris claro a negro, palabra por palabra,
// a medida que haces scroll (la animación va atada al scroll, no al tiempo).
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

function Palabra({ texto, progreso, rango }: { texto: string; progreso: MotionValue<number>; rango: [number, number] }) {
  const opacidad = useTransform(progreso, rango, [0.15, 1]);
  return <motion.span style={{ opacity: opacidad }}>{texto} </motion.span>;
}

export default function TextoPintado({ texto, className }: { texto: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  // 0 cuando el párrafo entra por abajo, 1 cuando llega a la mitad de la pantalla
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.5"] });
  const palabras = texto.split(" ");
  return (
    <p ref={ref} className={className}>
      {palabras.map((p, i) => (
        <Palabra key={i} texto={p} progreso={scrollYProgress} rango={[i / palabras.length, (i + 1) / palabras.length]} />
      ))}
    </p>
  );
}
