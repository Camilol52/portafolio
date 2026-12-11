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

  // Cierre: tarjeta negra con «Hablemos» en tornasol (mismo cierre que el portafolio de edición)
  return (
    <section id="contacto" className="scroll-mt-4 p-2 sm:p-3">
      <div className="relative isolate overflow-hidden rounded-[28px] bg-black px-6 py-28 text-white sm:py-40">
        <div className="grano pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl">
          <Revelar sonar>
            <h2 className="texto-tornasol w-fit pb-3 font-display text-6xl font-bold tracking-[-0.05em] sm:text-9xl sm:leading-none">
              {t.contacto.titulo}
            </h2>
          </Revelar>
          <Revelar retraso={0.15}>
            <p className="mt-8 max-w-xl text-xl text-white/75">{t.contacto.texto}</p>
          </Revelar>
          <Revelar retraso={0.3}>
            <div className="mt-12 flex flex-wrap gap-3">
              {enlaces.map((e, i) => (
                <Boton key={e.nombre} href={e.url} variante={i === 0 ? "blanco" : "vidrio"} externo>
                  {e.nombre} ↗
                </Boton>
              ))}
            </div>
          </Revelar>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl px-6 pb-8 text-xs text-muted">© 2026 {PERFIL.nombre}</p>
    </section>
  );
}
