import Seccion from "./Seccion";
import type { Textos } from "@/data/contenido";

export default function SobreMi({ t }: { t: Textos }) {
  return (
    <Seccion id="sobre-mi" titulo={t.sobreMi.titulo}>
      <div className="max-w-3xl space-y-6 text-xl leading-relaxed sm:text-2xl">
        {t.sobreMi.texto.map((parrafo, i) => (
          <p key={i} className={i === 0 ? "" : "text-muted"}>{parrafo}</p>
        ))}
      </div>
    </Seccion>
  );
}
