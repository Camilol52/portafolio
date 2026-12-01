import Revelar from "./Revelar";

// Contenedor común de cada sección: mismo ancho, márgenes y título.
// El título entra a escena con su sonido de deslizamiento.
export default function Seccion({
  id,
  titulo,
  children,
}: {
  id: string;
  titulo?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl scroll-mt-28 px-6 py-28 sm:py-36">
      {titulo && (
        <Revelar sonar>
          <h2 className="mb-14 font-display text-4xl font-bold tracking-[-0.04em] sm:text-6xl">{titulo}</h2>
        </Revelar>
      )}
      {children}
    </section>
  );
}
