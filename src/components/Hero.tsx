import { PERFIL, type Textos } from "@/data/contenido";
import FondoTornasol from "./FondoTornasol";

// Primera pantalla: el ÚNICO momento "wow" del sitio (fondo tornasol).
// Desde la siguiente sección todo es minimalista.
export default function Hero({ t }: { t: Textos }) {
  return (
    <section id="inicio" className="relative isolate flex min-h-svh items-center overflow-hidden bg-black text-white">
      <FondoTornasol />
      {/* Velo oscuro a la izquierda para que el texto se lea */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
      {/* Degradado inferior: funde el tornasol con el fondo del resto del sitio */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
      <div className="relative mx-auto w-full max-w-5xl px-6 pt-16">
        <p className="mb-6 text-sm uppercase tracking-[0.25em] text-white/70">{t.hero.rol}</p>
        <h1 className="text-6xl font-semibold tracking-tight sm:text-8xl">{PERFIL.nombre}</h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">{t.hero.frase}</p>
        <div className="mt-12 flex flex-wrap gap-4">
          <a href="#proyectos" className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:opacity-80">
            {t.hero.ctaProyectos}
          </a>
          <a
            href={PERFIL.cv}
            download
            className="rounded-full border border-white/40 px-6 py-3 text-sm font-medium backdrop-blur-sm transition hover:border-white"
          >
            {t.hero.ctaCv}
          </a>
        </div>
      </div>
    </section>
  );
}
