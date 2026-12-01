import Seccion from "./Seccion";
import TextoPintado from "./TextoPintado";
import type { Textos } from "@/data/contenido";

// El texto se "pinta" palabra por palabra mientras bajas.
export default function SobreMi({ t }: { t: Textos }) {
  return (
    <Seccion id="sobre-mi" titulo={t.sobreMi.titulo}>
      <div className="max-w-4xl space-y-8">
        {t.sobreMi.texto.map((parrafo, i) => (
          <TextoPintado
            key={i}
            texto={parrafo}
            className="text-2xl font-medium leading-snug tracking-tight sm:text-4xl"
          />
        ))}
      </div>
    </Seccion>
  );
}
