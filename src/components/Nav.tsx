"use client";
// Barra superior flotante tipo Apple: una "píldora" de vidrio con bordes
// totalmente redondeados. Sobre el inicio oscuro usa vidrio oscuro;
// al bajar a lo blanco cambia sola a vidrio claro.
import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { PERFIL, type Idioma, type Textos } from "@/data/contenido";
import { alCambiar, alternarSonido, clic, hover, sonidoActivo } from "@/lib/sonido";

export default function Nav({ t, idioma }: { t: Textos; idioma: Idioma }) {
  const otro: Idioma = idioma === "es" ? "en" : "es";
  const [sobreInicio, setSobreInicio] = useState(true);
  // useSyncExternalStore: la forma de React de "escuchar" un dato que vive
  // fuera de React (aquí, si el sonido está activo en lib/sonido.ts)
  // false en el servidor: al cargar, el navegador todavía no deja sonar
  const sonido = useSyncExternalStore(alCambiar, sonidoActivo, () => false);

  useEffect(() => {
    const revisar = () => setSobreInicio(window.scrollY < window.innerHeight - 80);
    revisar();
    window.addEventListener("scroll", revisar, { passive: true });
    return () => window.removeEventListener("scroll", revisar);
  }, []);

  const enlaces = [
    { href: "#proyectos", texto: t.nav.proyectos },
    { href: "#sobre-mi", texto: t.nav.sobreMi },
    { href: "#habilidades", texto: t.nav.habilidades },
    { href: "#contacto", texto: t.nav.contacto },
  ];

  const pastilla = `boton px-4 py-2 text-sm transition-colors ${
    sobreInicio ? "text-white/80 hover:bg-white/15 hover:text-white" : "text-foreground/70 hover:bg-black/5 hover:text-foreground"
  }`;

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 px-4"
    >
      <nav
        className={`mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-full py-2 pl-5 pr-2 transition-colors duration-500 ${
          sobreInicio ? "vidrio text-white" : "vidrio-claro text-foreground"
        }`}
      >
        <a href="#inicio" onPointerEnter={hover} onClick={clic} className="font-semibold tracking-tight">
          {PERFIL.nombre}
        </a>
        <div className="flex items-center gap-1">
          {enlaces.map((e) => (
            <a key={e.href} href={e.href} onPointerEnter={hover} onClick={clic} className={`hidden md:block ${pastilla}`}>
              {e.texto}
            </a>
          ))}
          <button
            type="button"
            onPointerEnter={hover}
            onClick={alternarSonido}
            aria-label={sonido ? t.sonido.desactivar : t.sonido.activar}
            title={sonido ? t.sonido.desactivar : t.sonido.activar}
            // mientras no suene, el parlante "respira" suavemente para invitar a activarlo
            className={`${pastilla} ${sonido ? "" : "animate-pulse"}`}
          >
            {/* Ícono de parlante: con ondas si está activo, tachado si no */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M11 5 6 9H3v6h3l5 4V5z" />
              {sonido ? (
                <>
                  <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                  <path d="M18.5 5.5a9 9 0 0 1 0 13" />
                </>
              ) : (
                <path d="m16 9 5 6m0-6-5 6" />
              )}
            </svg>
          </button>
          <Link
            href={`/${otro}`}
            onPointerEnter={hover}
            onClick={clic}
            className={`${pastilla} uppercase ${sobreInicio ? "bg-white/10" : "bg-black/5"}`}
          >
            {otro}
          </Link>
        </div>
      </nav>
    </motion.header>
  );
}
