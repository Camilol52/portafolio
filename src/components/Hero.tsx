"use client";
// ─────────────────────────────────────────────────────────────
// INICIO. Dos tipos de animación:
//  1) ENTRADA (al cargar, sin hacer scroll): la foto aparece desenfocada
//     y se enfoca, el nombre sube letra por letra, luego el cargo.
//  2) SALIDA (atada al scroll): al bajar, el texto y la foto suben a
//     distinta velocidad (efecto parallax) y se desvanecen.
// ─────────────────────────────────────────────────────────────
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { PERFIL, type Idioma, type Textos } from "@/data/contenido";
import FondoTornasol from "./FondoTornasol";
import Boton from "./Boton";

const SUAVE = [0.22, 1, 0.36, 1] as const; // curva "salida suave" (como expo out)

// Entrada de la foto: sube desde abajo mientras se enfoca.
// transitionEnd quita el filtro al terminar: un "blur(0px)" que queda activo
// crea una capa aparte en la tarjeta de video y deja un borde rectangular visible.
const emerger = {
  initial: { opacity: 0, y: 90, filter: "blur(18px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } },
  transition: { duration: 1.6, delay: 0.2, ease: SUAVE },
};

function aparecer(retraso: number) {
  return {
    initial: { opacity: 0, y: 30, filter: "blur(12px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } },
    transition: { duration: 1.1, delay: retraso, ease: SUAVE },
  };
}

// Silueta recortada (PNG/WebP transparente) puesta DIRECTO sobre el metal
// líquido, sin recuadro. La parte de abajo se desvanece (mask-image) para
// que el cuerpo "salga" de la escena.
function Foto({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/foto.webp"
      alt={PERFIL.nombre}
      width={908}
      height={1499}
      // OJO: nada de filter/drop-shadow aquí. Ese brillo sale de la caja de la
      // imagen y la máscara lo corta en línea recta → se ve un "recuadro".
      className={`select-none [mask-image:linear-gradient(to_bottom,black_82%,transparent)] ${className}`}
      draggable={false}
    />
  );
}

export default function Hero({ t, idioma }: { t: Textos; idioma: Idioma }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textoY = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const fotoY = useTransform(scrollYProgress, [0, 1], [0, 80]); // la foto baja más lento: profundidad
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

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pb-20 pt-32 lg:grid-cols-[1.35fr_0.65fr]">
        <motion.div style={{ y: textoY, opacity: opacidad }}>
          {/* Título profesional: da credibilidad sin encasillar (píldora de vidrio) */}
          <motion.p
            {...aparecer(0.35)}
            className="vidrio mb-5 inline-flex rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-white/85"
          >
            {t.hero.titulo}
          </motion.p>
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
            className="texto-tornasol mt-5 whitespace-nowrap pb-2 font-display text-[clamp(1.6rem,10.4vw,5.5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.045em] lg:text-[clamp(2rem,7.2vw,5.5rem)]"
          >
            {t.hero.cargo}
          </motion.p>
          <motion.p {...aparecer(1.25)} className="mt-3 text-[clamp(1.1rem,5.5vw,2.75rem)] font-semibold leading-tight tracking-tight text-white lg:text-[clamp(1.1rem,3.6vw,2.75rem)]">
            {t.hero.especialidad}
          </motion.p>

          <motion.p {...aparecer(1.45)} className="mt-8 max-w-xl text-lg leading-relaxed text-white/70">
            {t.hero.frase}
          </motion.p>

          <motion.div {...aparecer(1.65)} className="mt-10 flex flex-wrap gap-3">
            <Boton href="#proyectos" variante="blanco">
              {t.hero.ctaProyectos}
            </Boton>
            {/* CV en el idioma de la página + el otro idioma */}
            <Boton href={idioma === "es" ? PERFIL.cvEs : PERFIL.cvEn} variante="vidrio" descargar>
              {t.hero.ctaCv}
            </Boton>
            <Boton href={idioma === "es" ? PERFIL.cvEn : PERFIL.cvEs} variante="vidrio" descargar>
              {t.hero.ctaCvOtro}
            </Boton>
          </motion.div>
        </motion.div>

        {/* Celular: la foto va debajo del texto */}
        <motion.div style={{ opacity: opacidad }} className="mx-auto -mb-20 w-full max-w-[16rem] lg:hidden">
          <motion.div {...emerger}>
            <Foto className="h-auto w-full" />
          </motion.div>
        </motion.div>
      </div>

      {/* Computador: la silueta sale desde el borde inferior de la tarjeta */}
      <motion.div
        style={{ y: fotoY, opacity: opacidad }}
        // Alto fijo (88 % de la tarjeta) para que la cabeza quede a la altura del texto
        className="pointer-events-none absolute bottom-0 right-[max(1rem,calc((100%-72rem)/2))] top-[12%] hidden lg:block"
      >
        <motion.div {...emerger} className="h-full">
          <Foto className="h-full w-auto" />
        </motion.div>
      </motion.div>

      {/* Indicador para bajar */}
      <motion.div
        {...aparecer(2.2)}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-white/50 lg:block"
      >
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }} className="block">
          Scroll ↓
        </motion.span>
      </motion.div>

      </motion.div>
    </section>
  );
}
