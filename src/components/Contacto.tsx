import Seccion from "./Seccion";
import Revelar from "./Revelar";
import Boton from "./Boton";
import { PERFIL, type Textos } from "@/data/contenido";

// Solo se muestran los enlaces que tengan valor en PERFIL.
export default function Contacto({ t }: { t: Textos }) {
  const enlaces = [
    { nombre: "WhatsApp", url: `https://wa.me/${PERFIL.whatsapp}?text=${encodeURIComponent(t.whatsapp.mensaje)}` },
    { nombre: "Email", url: PERFIL.email && `mailto:${PERFIL.email}` },
    { nombre: "LinkedIn", url: PERFIL.linkedin },
    { nombre: "GitHub", url: PERFIL.github },
  ].filter((e) => e.url);

  return (
    <Seccion id="contacto">
      <Revelar sonar>
        <h2 className="font-display text-5xl font-bold tracking-[-0.04em] sm:text-8xl sm:leading-none">{t.contacto.titulo}</h2>
      </Revelar>
      <Revelar retraso={0.15}>
        <p className="mt-8 max-w-xl text-xl text-muted">{t.contacto.texto}</p>
      </Revelar>
      <Revelar retraso={0.3}>
        <div className="mt-12 flex flex-wrap gap-3">
          {enlaces.map((e, i) => (
            <Boton key={e.nombre} href={e.url} variante={i === 0 ? "solido" : "claro"} externo>
              {e.nombre} ↗
            </Boton>
          ))}
        </div>
      </Revelar>
      <p className="mt-32 text-xs text-muted">© 2026 {PERFIL.nombre}</p>
    </Seccion>
  );
}
