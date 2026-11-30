// Contenedor común de cada sección: mismo ancho, márgenes y título.
// Si mañana quieres cambiar el espaciado de TODO el sitio, se cambia solo aquí.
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
    <section id={id} className="mx-auto w-full max-w-5xl scroll-mt-24 px-6 py-24">
      {titulo && (
        <h2 className="mb-10 text-sm font-medium uppercase tracking-[0.2em] text-muted">
          {titulo}
        </h2>
      )}
      {children}
    </section>
  );
}
