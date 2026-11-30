import Link from "next/link";
import { PERFIL, type Idioma, type Textos } from "@/data/contenido";

// Barra superior fija. Los enlaces "#proyectos" bajan a cada sección.
export default function Nav({ t, idioma }: { t: Textos; idioma: Idioma }) {
  const otro: Idioma = idioma === "es" ? "en" : "es";
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-background/70 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a href="#inicio" className="font-semibold tracking-tight">
          {PERFIL.nombre}
        </a>
        <div className="flex items-center gap-6 text-sm text-muted">
          <a href="#proyectos" className="hidden hover:text-foreground sm:block">{t.nav.proyectos}</a>
          <a href="#sobre-mi" className="hidden hover:text-foreground sm:block">{t.nav.sobreMi}</a>
          <a href="#habilidades" className="hidden hover:text-foreground sm:block">{t.nav.habilidades}</a>
          <a href="#contacto" className="hidden hover:text-foreground sm:block">{t.nav.contacto}</a>
          {/* Cambio de idioma: lleva a /es o /en */}
          <Link
            href={`/${otro}`}
            className="rounded-full border border-line px-3 py-1 text-xs uppercase hover:text-foreground"
          >
            {otro}
          </Link>
        </div>
      </nav>
    </header>
  );
}
