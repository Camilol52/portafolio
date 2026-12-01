// ─────────────────────────────────────────────────────────────
// Sonidos de la interfaz, GENERADOS con la Web Audio API.
// No hay archivos de audio: cada sonido se "sintetiza" en el
// momento con osciladores y ruido, como un sintetizador.
// Ventajas: pesa 0 KB y se puede afinar para que sea suave.
//
// Regla de los navegadores: el audio solo puede empezar después
// de que la persona toque algo (clic, tecla). Por eso el
// AudioContext se crea en el primer gesto.
// ─────────────────────────────────────────────────────────────

let ctx: AudioContext | null = null;
let activo = true;
const ultimo: Record<string, number> = {};
const oyentes = new Set<(a: boolean) => void>();

const CLAVE = "portafolio-sonido";

export function iniciarSonido() {
  if (typeof window === "undefined") return;
  try {
    activo = localStorage.getItem(CLAVE) !== "off";
  } catch {}
  const despertar = () => {
    if (!ctx) ctx = new AudioContext();
    if (ctx.state === "suspended") ctx.resume();
  };
  window.addEventListener("pointerdown", despertar, { once: false, passive: true });
  window.addEventListener("keydown", despertar, { once: false });
  window.addEventListener("wheel", despertar, { once: true, passive: true });
}

export function sonidoActivo() {
  return activo;
}

export function alternarSonido() {
  activo = !activo;
  try {
    localStorage.setItem(CLAVE, activo ? "on" : "off");
  } catch {}
  oyentes.forEach((f) => f(activo));
  if (activo) clic();
}

export function alCambiar(f: (a: boolean) => void) {
  oyentes.add(f);
  return () => {
    oyentes.delete(f);
  };
}

// Evita que un mismo sonido se repita muy seguido (que no fastidie)
function puede(nombre: string, ms: number) {
  if (!activo || !ctx || ctx.state !== "running") return false;
  const ahora = performance.now();
  if (ahora - (ultimo[nombre] ?? 0) < ms) return false;
  ultimo[nombre] = ahora;
  return true;
}

// Tono corto con caída suave (envolvente) → "tic" de cristal
function tono(frec: number, dur: number, vol: number, tipo: OscillatorType = "sine") {
  const c = ctx!;
  const t = c.currentTime;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = tipo;
  osc.frequency.setValueAtTime(frec, t);
  osc.frequency.exponentialRampToValueAtTime(frec * 0.85, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(c.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

/** Pasar el mouse por un botón: un "tic" muy suave y agudo */
export function hover() {
  if (!puede("hover", 70)) return;
  tono(2200, 0.06, 0.025);
}

/** Presionar un botón: dos tonos cortos, como un clic de cristal */
export function clic() {
  if (!puede("clic", 90)) return;
  tono(880, 0.09, 0.05, "triangle");
  setTimeout(() => ctx && tono(1320, 0.07, 0.03), 35);
}

/** Algo que entra a escena al hacer scroll: ruido filtrado que "barre" de grave a agudo */
export function deslizar() {
  if (!puede("deslizar", 450)) return;
  const c = ctx!;
  const t = c.currentTime;
  const dur = 0.45;
  const buffer = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate);
  const datos = buffer.getChannelData(0);
  for (let i = 0; i < datos.length; i++) datos[i] = Math.random() * 2 - 1;
  const ruido = c.createBufferSource();
  ruido.buffer = buffer;
  const filtro = c.createBiquadFilter();
  filtro.type = "bandpass";
  filtro.Q.value = 1.2;
  filtro.frequency.setValueAtTime(350, t);
  filtro.frequency.exponentialRampToValueAtTime(2400, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.035, t + 0.12);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  ruido.connect(filtro).connect(g).connect(c.destination);
  ruido.start(t);
}
