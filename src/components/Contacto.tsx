import Seccion from "./Seccion";
import { PERFIL, type Textos } from "@/data/contenido";

// Solo se muestran los enlaces que tengan valor en PERFIL.
export default function Contacto({ t }: { t: Textos }) {
  const enlaces = [
    { nombre: "Email", url: PERFIL.email && `mailto:${PERFIL.email}` },
    { nombre: "LinkedIn", url: PERFIL.linkedin },
    { nombre: "GitHub", url: PERFIL.github },
  ].filter((e) => e.url);

  return (
    <Seccion id="contacto">
      <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">{t.contacto.titulo}</h2>
      <p className="mt-6 max-w-xl text-lg text-muted">{t.contacto.texto}</p>
      <div className="mt-10 flex flex-wrap gap-6">
        {enlaces.map((e) => (
          <a key={e.nombre} href={e.url} target="_blank" rel="noreferrer" className="text-accent hover:underline">
            {e.nombre} ↗
          </a>
        ))}
      </div>
      <p className="mt-24 text-xs text-muted">© 2026 {PERFIL.nombre}</p>
    </Seccion>
  );
}
