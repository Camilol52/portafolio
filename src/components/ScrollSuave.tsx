"use client";
// Scroll suave tipo "sitio de agencia": la rueda del mouse no salta,
// se desliza con inercia. Lo hace la librería Lenis.
import { useEffect } from "react";
import Lenis from "lenis";
import { iniciarSonido } from "@/lib/sonido";

export default function ScrollSuave() {
  useEffect(() => {
    iniciarSonido(); // prepara los sonidos (suenan desde el primer clic o scroll)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true, // Lenis maneja su propio ciclo de animación
      anchors: true, // los enlaces #proyectos también bajan con suavidad
      lerp: 0.09, // más bajo = más "pesado" y elegante
    });
    return () => lenis.destroy();
  }, []);
  return null;
}
