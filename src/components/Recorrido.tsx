"use client";
// ─────────────────────────────────────────────────────────────
// Recorrido en video por una app real. Arranca solo (sin sonido)
// cuando se ve en pantalla, se pausa al salir y se repite.
// Debajo va el texto del capítulo actual y una barra por capítulo.
// ─────────────────────────────────────────────────────────────
import { useEffect, useRef, useState } from "react";
import { clic } from "@/lib/sonido";

type Props = {
  src?: string; // sin src solo se reserva el espacio
  poster?: string;
  forma: string; // clases con la proporción del video
  lista: { id: string; t: number }[]; // ocho capítulos, con su segundo de inicio
  duracion: number;
  vistas: { id: string; nombre: string; texto: string }[];
  textos: { alt: string; reproducir: string; pausar: string };
};

export default function Recorrido({ src, poster, forma, lista, duracion, vistas, textos }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const barra = useRef<HTMLSpanElement>(null);
  const pausado = useRef(false); // lo pausó la persona: no volver a arrancar solo
  const [andando, setAndando] = useState(false);
  const [i, setI] = useState(0);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) pausado.current = true;
    const ojo = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) v.pause();
        else if (!pausado.current) v.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    ojo.observe(v);
    return () => ojo.disconnect();
  }, [src]); // src: en Riaño Intelligence empieza vacío y aparece al saber si es celular

  const alternar = () => {
    const v = ref.current;
    if (!v) return;
    clic();
    pausado.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };
  const ir = (n: number) => {
    const v = ref.current;
    if (!v) return;
    clic();
    v.currentTime = lista[n].t + 0.05;
    setI(n);
    pausado.current = false;
    v.play().catch(() => {});
  };
  const avanzar = () => {
    const v = ref.current;
    if (!v) return;
    let n = 0;
    lista.forEach((c, k) => {
      if (v.currentTime >= c.t) n = k;
    });
    setI(n);
    const fin = n + 1 < lista.length ? lista[n + 1].t : duracion;
    if (barra.current) barra.current.style.transform = `scaleX(${Math.min(1, Math.max(0, (v.currentTime - lista[n].t) / (fin - lista[n].t)))})`;
  };

  const actual = vistas.find((v) => v.id === lista[i].id) ?? vistas[0];

  return (
    <div className="mt-8">
      <div className={`relative overflow-hidden rounded-[20px] bg-white/5 ring-1 ring-white/15 ${forma}`}>
        {src && (
          <video
            key={src}
            ref={ref}
            src={src}
            poster={poster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={textos.alt}
            onPlay={() => setAndando(true)}
            onPause={() => setAndando(false)}
            onTimeUpdate={avanzar}
            onClick={alternar}
            className="h-full w-full cursor-pointer object-cover"
          />
        )}
        <button
          type="button"
          onClick={alternar}
          aria-label={andando ? textos.pausar : textos.reproducir}
          className="absolute bottom-3 right-3 flex size-11 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-black sm:bottom-4 sm:right-4"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
            {andando ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5l11 7-11 7z" />}
          </svg>
        </button>
      </div>

      {/* Qué se está viendo, al ritmo del video */}
      <p key={actual.id} className="aparecer mt-5 min-h-[4.2em] max-w-3xl text-lg leading-snug text-white/80 sm:min-h-[2.8em]">
        <strong className="font-medium text-white">{actual.nombre}.</strong> {actual.texto}
      </p>
      <div className="mt-3 grid grid-cols-8 gap-1.5 sm:gap-x-3">
        {lista.map((c, n) => {
          const nombre = vistas.find((v) => v.id === c.id)?.nombre;
          return (
            <button key={c.id} type="button" onClick={() => ir(n)} aria-label={nombre} aria-current={n === i} className="group py-2 text-left">
              <span className="block h-1 overflow-hidden rounded-full bg-white/15 transition-colors group-hover:bg-white/30">
                <span
                  ref={n === i ? barra : undefined}
                  key={n === i ? "activa" : n < i ? "vista" : "falta"}
                  className="block h-full origin-left rounded-full bg-white"
                  style={{ transform: n < i ? "scaleX(1)" : "scaleX(0)" }}
                />
              </span>
              <span className={`mt-2 hidden text-sm leading-tight transition-colors lg:block ${n === i ? "text-white" : "text-white/50 group-hover:text-white/80"}`}>{nombre}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
