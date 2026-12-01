import Seccion from "./Seccion";
import TextoPintado from "./TextoPintado";
import Revelar from "./Revelar";
import Cifra from "./Cifra";
import type { Textos } from "@/data/contenido";

// Texto que se pinta al bajar + tarjeta oscura con cifras animadas en tornasol.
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

      <Revelar className="mt-20">
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 rounded-[var(--radio-tarjeta)] bg-black px-8 py-12 text-white sm:grid-cols-2 sm:px-12 lg:grid-cols-4 lg:py-14">
          {t.sobreMi.cifras.map((c, i) => (
            <div key={c.texto}>
              <p className="texto-tornasol whitespace-nowrap font-display text-5xl font-extrabold tracking-[-0.04em] sm:text-6xl">
                <Cifra valor={c.valor} prefijo={c.prefijo} sufijo={c.sufijo} decimales={c.decimales} retraso={i * 0.15} />
              </p>
              <p className="mt-3 max-w-[16rem] text-white/60">{c.texto}</p>
            </div>
          ))}
        </div>
      </Revelar>
    </Seccion>
  );
}
