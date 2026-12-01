"use client";
// ─────────────────────────────────────────────────────────────
// Hace que un elemento ENTRE A ESCENA cuando aparece en pantalla
// al hacer scroll (y se vaya cuando sale), con un sonido de
// deslizamiento suave. Usa la librería Motion.
//
// whileInView = "cuando esté a la vista, anima hacia este estado".
// ─────────────────────────────────────────────────────────────
import { motion } from "motion/react";
import { deslizar } from "@/lib/sonido";

const DESDE = {
  abajo: { y: 70, x: 0 },
  izquierda: { x: -70, y: 0 },
  derecha: { x: 70, y: 0 },
};

export default function Revelar({
  children,
  retraso = 0,
  desde = "abajo",
  sonar = false,
  className,
}: {
  children: React.ReactNode;
  retraso?: number;
  desde?: keyof typeof DESDE;
  sonar?: boolean;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, filter: "blur(10px)", ...DESDE[desde] }}
      whileInView={{ opacity: 1, filter: "blur(0px)", x: 0, y: 0 }}
      viewport={{ amount: 0.3, once: false }}
      onViewportEnter={sonar ? deslizar : undefined}
      transition={{ duration: 1, delay: retraso, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
