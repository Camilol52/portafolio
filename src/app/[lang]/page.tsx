import { notFound } from "next/navigation";
import { CONTENIDO, IDIOMAS, type Idioma } from "@/data/contenido";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Proyectos from "@/components/Proyectos";
import SobreMi from "@/components/SobreMi";
import Habilidades from "@/components/Habilidades";
import Formacion from "@/components/Formacion";
import Contacto from "@/components/Contacto";
import BotonWhatsApp from "@/components/BotonWhatsApp";

// La carpeta [lang] es una "ruta dinámica": /es y /en usan este mismo archivo.
// generateStaticParams le dice a Next que genere ambas páginas al compilar.
// Las dos páginas ya se generan completas al compilar, así que no
// necesitamos "pantalla de carga" al cambiar de idioma.
export const instant = false;

export function generateStaticParams() {
  return IDIOMAS.map((lang) => ({ lang }));
}

export default async function Pagina({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!IDIOMAS.includes(lang as Idioma)) notFound();
  const idioma = lang as Idioma;
  const t = CONTENIDO[idioma];

  return (
    <>
      <Nav t={t} idioma={idioma} />
      {/* overflow-x-clip: lo que entra desde los lados no ensancha la página en celular */}
      <main className="overflow-x-clip">
        <Hero t={t} idioma={idioma} />
        <Proyectos t={t} idioma={idioma} />
        <SobreMi t={t} />
        <Habilidades t={t} />
        <Formacion t={t} />
        <Contacto t={t} />
      </main>
      <BotonWhatsApp t={t} />
    </>
  );
}
