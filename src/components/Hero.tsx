"use client";
// ─────────────────────────────────────────────────────────────
// INICIO. Dos tipos de animación:
//  1) ENTRADA (al cargar, sin hacer scroll): la foto aparece desenfocada
//     y se enfoca, el nombre sube letra por letra, luego el cargo.
//  2) SALIDA (atada al scroll): al bajar, el texto y la foto suben a
//     distinta velocidad (efecto parallax) y se desvanecen.
// ─────────────────────────────────────────────────────────────
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { PERFIL, type Textos } from "@/data/contenido";
import FondoTornasol from "./FondoTornasol";
import Boton from "./Boton";

const SUAVE = [0.22, 1, 0.36, 1] as const; // curva "salida suave" (como expo out)

function aparecer(retraso: number) {
  return {
    initial: { opacity: 0, y: 30, filter: "blur(12px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 1.1, delay: retraso, ease: SUAVE },
  };
}

function Foto() {
  // Se comprueba en el navegador si existe public/foto.jpg antes de mostrarla
  const [estado, setEstado] = useState<"cargando" | "ok" | "falla">("cargando");
  useEffect(() => {
    const img = new Image();
    img.onload = () => setEstado("ok");
    img.onerror = () => setEstado("falla");
    img.src = "/foto.jpg";
  }, []);
  return (
    <div className="vidrio relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radio-tarjeta)] p-2">
      {estado !== "ok" ? (
        // Marcador mientras no exista public/foto.jpg
        <div className="flex h-full w-full items-center justify-center rounded-[20px] bg-white/5">
          <span className="font-display text-6xl font-bold text-white/50">CR</span>
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/foto.jpg"
          alt={PERFIL.nombre}
          className="h-full w-full rounded-[20px] object-cover"
        />
      )}
    </div>
  );
}

export default function Hero({ t }: { t: Textos }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textoY = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const fotoY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fotoEscala = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const opacidad = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  // La tarjeta del inicio se aleja al bajar: se encoge y redondea más
  const tarjetaEscala = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const tarjetaRadio = useTransform(scrollYProgress, [0, 1], [28, 56]);

  const letras = PERFIL.nombre.split("");

  return (
    // El inicio es una TARJETA oscura con bordes redondeados sobre el fondo blanco
    <section ref={ref} id="inicio" className="relative p-2 sm:p-3">
      <motion.div
        style={{ scale: tarjetaEscala, borderRadius: tarjetaRadio }}
        className="relative isolate flex min-h-[calc(100svh-1rem)] origin-top items-center overflow-hidden bg-black text-white sm:min-h-[calc(100svh-1.5rem)]"
      >
      <FondoTornasol />
      {/* Velo oscuro: más fuerte a la izquierda, donde está el texto */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/35" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pb-20 pt-32 md:grid-cols-[1.35fr_0.65fr]">
        <motion.div style={{ y: textoY, opacity: opacidad }}>
          <motion.p {...aparecer(0.5)} className="mb-3 text-lg text-white/70">
            {t.hero.saludo}
          </motion.p>

          {/* Nombre: cada letra sube desde abajo de una "ventana" invisible */}
          <h1 className="flex flex-wrap overflow-hidden text-4xl font-semibold tracking-tight sm:text-6xl" aria-label={PERFIL.nombre}>
            {letras.map((l, i) => (
              <motion.span
                key={i}
                aria-hidden
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.6 + i * 0.035, ease: SUAVE }}
                className="inline-block whitespace-pre"
              >
                {l}
              </motion.span>
            ))}
          </h1>

          {/* El cargo es lo más grande de la pantalla */}
          <motion.p
            {...aparecer(1.05)}
            className="texto-tornasol mt-5 whitespace-nowrap pb-2 font-display text-[clamp(1.6rem,10.4vw,5.5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.045em] md:text-[clamp(2rem,7.2vw,5.5rem)]"
          >
            {t.hero.cargo}
          </motion.p>
          <motion.p {...aparecer(1.25)} className="mt-3 text-[clamp(1.1rem,5.5vw,2.75rem)] font-semibold leading-tight tracking-tight text-white md:text-[clamp(1.1rem,3.6vw,2.75rem)]">
            {t.hero.especialidad}
          </motion.p>

          <motion.p {...aparecer(1.45)} className="mt-8 max-w-xl text-lg leading-relaxed text-white/70">
            {t.hero.frase}
          </motion.p>

          <motion.div {...aparecer(1.65)} className="mt-10 flex flex-wrap gap-3">
            <Boton href="#proyectos" variante="blanco">
              {t.hero.ctaProyectos}
            </Boton>
            <Boton href={PERFIL.cv} variante="vidrio" descargar>
              {t.hero.ctaCv}
            </Boton>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: fotoY, scale: fotoEscala, opacity: opacidad }}
          className="mx-auto w-full max-w-[19rem] md:max-w-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85, filter: "blur(20px)", rotate: -3 }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)", rotate: 0 }}
            transition={{ duration: 1.4, delay: 0.2, ease: SUAVE }}
          >
            <Foto />
          </motion.div>
        </motion.div>
      </div>

      {/* Indicador para bajar */}
      <motion.div
        {...aparecer(2.2)}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-white/50"
      >
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }} className="block">
          Scroll ↓
        </motion.span>
      </motion.div>

      </motion.div>
    </section>
  );
}
