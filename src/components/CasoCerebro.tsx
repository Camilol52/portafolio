"use client";
// ─────────────────────────────────────────────────────────────
// Caso interactivo del sistema de edición (va DENTRO de la tarjeta
// del proyecto, en el inicio: nadie tiene que buscarlo).
//
// 1. Video en un celular: Crudo / Editado, y motor Pro / Local.
// 2. Cifras reales del proyecto.
// 3. Tabla que cambia con el motor elegido.
// 4. Línea de tiempo VIVA: las capas reales del video (exportadas
//    desde el proyecto con Cerebro/herramientas/portafolio/exportar_caso.py)
//    se encienden mientras el video avanza; cada bloque dice qué
//    regla del sistema lo puso ahí.
// 5. Pipeline en 5 pasos con detalle desplegable.
// 6. Recorrido en video por la app de escritorio (Riaño Studio).
// ─────────────────────────────────────────────────────────────
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import Cifra from "./Cifra";
import Recorrido from "./Recorrido";
import { clic } from "@/lib/sonido";
import type { Idioma, Textos } from "@/data/contenido";
import datos from "@/data/caso-video6.json";
import recorrido from "@/data/recorrido-studio.json";

type Item = { ini: number; fin: number; es: string; en: string; regla: string; n?: number };
type Carril = keyof typeof datos.carriles;

const CARRILES: Carril[] = ["corte", "escenas", "graficos", "textos", "sonidos", "musica"];
const COLOR: Record<Carril, string> = {
  corte: "#8e8e93",
  escenas: "#5e5ce6",
  graficos: "#bf5af2",
  textos: "#f5f5f7",
  sonidos: "#30d158",
  musica: "#0a84ff",
};
const VIDEO = { pro: "/caso/video6.mp4", local: "/caso/video6-local.mp4", crudo: "/caso/crudo-gancho.mp4" };
const SUAVE = [0.22, 1, 0.36, 1] as const;

function Segmentado<T extends string>({
  opciones,
  valor,
  cambiar,
  id,
}: {
  opciones: { v: T; texto: string }[];
  valor: T;
  cambiar: (v: T) => void;
  id: string;
}) {
  return (
    <div className="relative flex rounded-full bg-white/10 p-1 text-sm font-medium">
      {opciones.map((o) => (
        <button
          key={o.v}
          type="button"
          onClick={() => {
            clic();
            cambiar(o.v);
          }}
          className={`relative z-10 flex-1 rounded-full px-4 py-2 transition-colors duration-300 ${
            valor === o.v ? "text-black" : "text-white/60 hover:text-white"
          }`}
        >
          {valor === o.v && (
            <motion.span
              layoutId={`seg-${id}`}
              className="absolute inset-0 -z-10 rounded-full bg-white"
              transition={{ duration: 0.5, ease: SUAVE }}
            />
          )}
          {o.texto}
        </button>
      ))}
    </div>
  );
}

export default function CasoCerebro({ t, idioma }: { t: Textos["caso"]; idioma: Idioma }) {
  const [vista, setVista] = useState<"antes" | "despues">("despues");
  const [motor, setMotor] = useState<"pro" | "local">("pro");
  const [mudo, setMudo] = useState(true);
  const [tiempo, setTiempo] = useState(0);
  const [foco, setFoco] = useState<Item | null>(null);
  const [paso, setPaso] = useState(0);
  const [verTecnico, setVerTecnico] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const cabezal = useRef<HTMLDivElement>(null);

  const dur = datos.duracion;
  const conLinea = vista === "despues" && motor === "pro"; // la línea describe el video Pro
  const src = vista === "antes" ? VIDEO.crudo : VIDEO[motor];

  // Cabezal a 60 fps por referencia; el estado (bloques encendidos) a ~12 fps.
  useEffect(() => {
    let raf = 0;
    let ultimo = 0;
    const bucle = (ahora: number) => {
      const v = video.current;
      if (v && cabezal.current) cabezal.current.style.left = `${(v.currentTime / dur) * 100}%`;
      if (v && ahora - ultimo > 80) {
        ultimo = ahora;
        setTiempo(v.currentTime);
      }
      raf = requestAnimationFrame(bucle);
    };
    raf = requestAnimationFrame(bucle);
    return () => cancelAnimationFrame(raf);
  }, [dur]);

  const carriles = datos.carriles as Record<Carril, Item[]>;

  // Lo que está en pantalla ahora: la regla del último elemento que entró.
  const actual = useMemo(() => {
    if (!conLinea) return null;
    let mejor: Item | null = null;
    for (const c of ["graficos", "textos", "escenas"] as Carril[]) {
      for (const x of carriles[c]) {
        if (x.ini <= tiempo && tiempo < x.fin && (!mejor || x.ini > mejor.ini)) mejor = x;
      }
    }
    return mejor;
  }, [tiempo, conLinea, carriles]);

  const mostrado = foco ?? actual;
  const nombre = (x: Item) => (idioma === "es" ? x.es : x.en);
  const regla = (x: Item) => datos.reglas[x.regla as keyof typeof datos.reglas]?.[idioma] ?? "";

  const saltar = (seg: number) => {
    clic();
    setVista("despues");
    setMotor("pro");
    requestAnimationFrame(() => {
      if (video.current) {
        video.current.currentTime = seg;
        video.current.play().catch(() => {});
      }
    });
  };

  const m = t.modos[motor];

  return (
    <div className="mt-16 border-t border-white/10 pt-16">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/50">{t.etiqueta}</p>
      <h4 className="mt-3 max-w-3xl font-display text-2xl font-bold tracking-[-0.03em] sm:text-3xl">{t.titulo}</h4>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/70">{t.bajada}</p>

      <div className="mt-12 grid gap-12 lg:grid-cols-[340px_1fr] lg:items-start">
        {/* ── Celular con el video ── */}
        <div className="mx-auto w-full max-w-[340px]">
          <Segmentado
            id="vista"
            valor={vista}
            cambiar={setVista}
            opciones={[
              { v: "antes", texto: t.antes },
              { v: "despues", texto: t.despues },
            ]}
          />
          <div className="relative mt-4 aspect-[9/16] overflow-hidden rounded-[36px] border border-white/15 bg-neutral-900 shadow-[0_30px_80px_rgb(0_0_0/0.6)]">
            <video
              key={src}
              ref={video}
              src={src}
              poster={src === VIDEO.pro ? "/caso/video6.jpg" : undefined}
              autoPlay
              muted={mudo}
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
            <span className="vidrio absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-medium">
              {vista === "antes" ? t.antes : m.nombre}
            </span>
            <button
              type="button"
              onClick={() => {
                clic();
                setMudo((x) => !x);
              }}
              aria-label={mudo ? "Activar sonido del video" : "Silenciar video"}
              className="vidrio absolute bottom-3 right-3 grid size-10 place-items-center rounded-full"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" stroke="none" />
                {mudo ? <path d="M17 9l5 6M22 9l-5 6" /> : <path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" />}
              </svg>
            </button>
          </div>
        </div>

        {/* ── Cifras + motores ── */}
        <div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            {t.cifras.map((c, i) => (
              <div key={c.texto}>
                <p className="font-display text-4xl font-bold tracking-tighter">
                  <Cifra valor={c.valor} sufijo={c.sufijo} retraso={i * 0.12} />
                </p>
                <p className="mt-2 text-sm leading-snug text-white/60">{c.texto}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-[24px] bg-white/[0.06] p-6 ring-1 ring-white/10 sm:p-8">
            <h5 className="font-display text-xl font-bold tracking-[-0.02em]">{t.modos.titulo}</h5>
            <p className="mt-2 text-white/60">{t.modos.ayuda}</p>
            <div className="mt-6 max-w-sm">
              <Segmentado
                id="motor"
                valor={motor}
                cambiar={(v) => {
                  setMotor(v);
                  setVista("despues");
                }}
                opciones={[
                  { v: "pro", texto: t.modos.pro.nombre },
                  { v: "local", texto: t.modos.local.nombre },
                ]}
              />
            </div>
            {/* entrada con key (sin AnimatePresence "wait": se quedaba invisible) */}
              <div key={motor} className="aparecer">
                <p className="mt-6 font-mono text-sm text-white/50">{m.lema}</p>
                <dl className="mt-4 divide-y divide-white/10">
                  {t.modos.filas.map((fila, i) => (
                    <div key={fila} className="grid grid-cols-[130px_1fr] gap-4 py-3 sm:grid-cols-[160px_1fr]">
                      <dt className="text-white/50">{fila}</dt>
                      <dd className="font-medium">{m.valores[i]}</dd>
                    </div>
                  ))}
                </dl>
                {/* «Cómo funciona»: botón tornasol que despliega los pasos técnicos (para quien quiere el detalle) */}
                <button
                  type="button"
                  aria-expanded={verTecnico}
                  onClick={() => {
                    clic();
                    setVerTecnico((v) => !v);
                  }}
                  className="boton-tornasol mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold"
                >
                  <span className="texto-tornasol color-pleno">{t.modos.tecnico}</span>
                  <svg
                    viewBox="0 0 16 16"
                    className={`h-3.5 w-3.5 text-white/70 transition-transform duration-300 ${verTecnico ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden
                  >
                    <path d="M4 6l4 4 4-4" />
                  </svg>
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                    verTecnico ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <ol className="space-y-2.5 overflow-hidden" key={motor}>
                    {m.tecnico.map((pasoT, i) => (
                      <li
                        key={i}
                        className={`grid grid-cols-[28px_1fr] gap-2 text-[15px] leading-snug text-white/80 ${i === 0 ? "pt-4" : ""}`}
                      >
                        <span className="font-mono text-xs leading-5 text-white/40">0{i + 1}</span>
                        <span>{pasoT}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <p className="mt-5 leading-relaxed text-white/70">{m.nota}</p>
              </div>
          </div>
        </div>
      </div>

      {/* ── Línea de tiempo viva ── */}
      <div className="mt-16">
        <h5 className="font-display text-xl font-bold tracking-[-0.02em]">{t.linea.titulo}</h5>
        <p className="mt-2 text-white/60">{t.linea.ayuda}</p>

        <div
          className={`relative mt-6 space-y-1.5 transition-opacity duration-500 ${conLinea ? "" : "opacity-40"}`}
          onMouseLeave={() => setFoco(null)}
        >
          {CARRILES.map((c) => (
            <div key={c} className="grid grid-cols-[64px_1fr] items-center gap-3 sm:grid-cols-[84px_1fr]">
              <span className="text-xs text-white/50">{t.linea.carriles[c]}</span>
              <div
                className="relative h-6 cursor-pointer rounded-md bg-white/[0.04]"
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  saltar(((e.clientX - r.left) / r.width) * dur);
                }}
              >
                {carriles[c].map((x, i) => {
                  const vivo = conLinea && x.ini <= tiempo && tiempo < x.fin;
                  const enFoco = foco === x;
                  return (
                    <div
                      key={i}
                      onMouseEnter={() => setFoco(x)}
                      onClick={(e) => {
                        e.stopPropagation();
                        setFoco(x);
                        saltar(x.ini);
                      }}
                      title={nombre(x)}
                      className="absolute inset-y-0.5 rounded-[4px] transition-[opacity,transform] duration-200"
                      style={{
                        left: `${(x.ini / dur) * 100}%`,
                        width: `max(3px, ${((x.fin - x.ini) / dur) * 100}%)`,
                        background: COLOR[c],
                        opacity: enFoco || vivo ? 1 : 0.3,
                        transform: enFoco ? "scaleY(1.35)" : undefined,
                      }}
                    />
                  );
                })}
              </div>
            </div>
          ))}
          {/* cabezal */}
          {/* misma columna que los carriles: etiqueta (64/84 px) + espacio (12 px) */}
          <div className="pointer-events-none absolute inset-y-0 left-[76px] right-0 sm:left-[96px]">
            <div
              ref={cabezal}
              className={`absolute -top-1 -bottom-1 w-0.5 -translate-x-1/2 rounded bg-white shadow-[0_0_12px_white] ${conLinea ? "" : "hidden"}`}
            />
          </div>
        </div>

        <div className="mt-5 min-h-[92px] rounded-[20px] bg-white/[0.06] p-5 ring-1 ring-white/10">
          {/* sin AnimatePresence: el contenido cambia muy seguido y la salida dejaba la caja vacía */}
          {mostrado && (
              <div key={nombre(mostrado) + mostrado.ini} className="aparecer">
                <p className="font-medium">
                  <span className="mr-2 font-mono text-xs text-white/40">{mostrado.ini.toFixed(1)} s</span>
                  {nombre(mostrado)}
                </p>
                <p className="mt-1.5 text-white/70">
                  <span className="mr-2 text-xs uppercase tracking-[0.15em] text-white/40">{t.linea.ahora}</span>
                  {regla(mostrado)}
                </p>
              </div>
          )}
        </div>
      </div>

      {/* ── Pipeline ── */}
      <div className="mt-16">
        <h5 className="font-display text-xl font-bold tracking-[-0.02em]">{t.pipeline.titulo}</h5>
        <ol className="-mx-8 mt-6 flex snap-x gap-2 overflow-x-auto px-8 pb-2 sm:mx-0 sm:grid sm:grid-cols-5 sm:overflow-visible sm:px-0">
          {t.pipeline.pasos.map((p, i) => (
            <li key={p.nombre} className="w-40 shrink-0 snap-start sm:w-auto">
              <button
                type="button"
                onClick={() => {
                  clic();
                  setPaso(i);
                }}
                className={`h-full w-full rounded-[18px] p-4 text-left transition-colors duration-300 ${
                  paso === i ? "bg-white text-black" : "bg-white/[0.06] text-white hover:bg-white/10"
                }`}
              >
                <span className={`font-mono text-xs ${paso === i ? "text-black/50" : "text-white/40"}`}>0{i + 1}</span>
                <span className="mt-2 block font-display font-bold tracking-[-0.02em]">{p.nombre}</span>
                <span className={`mt-1 block text-sm ${paso === i ? "text-black/60" : "text-white/50"}`}>{p.corto}</span>
              </button>
            </li>
          ))}
        </ol>
          <p key={paso} className="aparecer mt-5 max-w-3xl text-lg leading-relaxed text-white/75"
          >
            {t.pipeline.pasos[paso].detalle}
          </p>
      </div>

      {/* ── La app por dentro ── (el README de GitHub enlaza a #studio) */}
      <div id="studio" className="mt-16 scroll-mt-40">
        <h5 className="font-display text-xl font-bold tracking-[-0.02em]">{t.app.titulo}</h5>
        <p className="mt-2 max-w-2xl text-white/60">{t.app.bajada}</p>
        <Recorrido
          src="/studio/recorrido.mp4"
          poster="/studio/recorrido.webp"
          forma="aspect-[8/5]"
          lista={recorrido.capitulos}
          duracion={recorrido.duracion}
          vistas={t.app.vistas}
          textos={t.app.video}
        />
      </div>
    </div>
  );
}
