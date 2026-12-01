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
let activo = true; // preferencia de la persona (se guarda)
let desbloqueado = false; // el navegador ya permite sonar (hubo clic o tecla)
let desbloqueadoEn = 0; // momento en que se desbloqueó (para no apagar con el mismo clic)
const ultimo: Record<string, number> = {};
const oyentes = new Set<(a: boolean) => void>();

const CLAVE = "portafolio-sonido";

function avisar() {
  oyentes.forEach((f) => f(sonidoActivo()));
}

// Crea/reanuda el audio. Solo funciona dentro de un clic o tecla (regla del navegador).
function despertar() {
  if (!ctx) {
    ctx = new AudioContext();
    ctx.onstatechange = () => {
      const antes = desbloqueado;
      desbloqueado = ctx!.state === "running";
      if (desbloqueado && !antes) desbloqueadoEn = performance.now();
      avisar();
    };
  }
  if (ctx.state !== "running") ctx.resume().catch(() => {});
  else if (!desbloqueado) {
    desbloqueado = true;
    desbloqueadoEn = performance.now();
    avisar();
  }
}

export function iniciarSonido() {
  if (typeof window === "undefined") return;
  try {
    activo = localStorage.getItem(CLAVE) !== "off";
  } catch {}
  // La rueda del mouse NO cuenta como gesto para el navegador: solo clic, toque o tecla.
  window.addEventListener("pointerdown", despertar, { passive: true });
  window.addEventListener("keydown", despertar);
}

/** Lo que muestra el ícono: suena de verdad (preferencia activa Y audio desbloqueado). */
export function sonidoActivo() {
  return activo && desbloqueado;
}

export function alternarSonido() {
  // Si aún no suena (bloqueado por el navegador), el clic en el parlante lo ACTIVA, no lo apaga.
  // El mismo clic sobre el parlante desbloquea el audio un instante antes de llegar aquí:
  // si se desbloqueó hace < 600 ms, este clic cuenta como "activar".
  const recienDesbloqueado = performance.now() - desbloqueadoEn < 600;
  if (!sonidoActivo() || recienDesbloqueado) {
    activo = true;
    despertar();
    setTimeout(clic, 120);
  } else {
    activo = false;
  }
  try {
    localStorage.setItem(CLAVE, activo ? "on" : "off");
  } catch {}
  avisar();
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

/** Pasar el mouse por un botón: un "tic" de cristal muy suave */
export function hover() {
  if (!puede("hover", 90)) return;
  tono(1700, 0.06, 0.035);
}

/** Presionar un botón: campanita de cristal (dos parciales que se apagan lento) */
export function clic() {
  if (!puede("clic", 120)) return;
  tono(1046, 0.35, 0.06); // do agudo
  tono(1568, 0.25, 0.028); // quinta encima, más bajita: le da brillo "caro"
}

/**
 * Algo que entra a escena al hacer scroll. Estilo CINE, no reel:
 *  - "aire": ruido muy filtrado (solo graves y medios), que respira
 *    lento (entra en 0.35 s, sale en 1 s) y viaja de izquierda a derecha.
 *  - "cuerpo": un tono grave (La de 110 Hz) casi imperceptible debajo,
 *    que da sensación de espacio, como en los tráileres.
 */
export function deslizar() {
  if (!puede("deslizar", 900)) return;
  const c = ctx!;
  const t = c.currentTime;
  const dur = 1.4;

  // Aire
  const buffer = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate);
  const datos = buffer.getChannelData(0);
  let marron = 0; // ruido "marrón": más grave y suave que el ruido blanco
  for (let i = 0; i < datos.length; i++) {
    marron = (marron + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    datos[i] = marron * 3.5;
  }
  const ruido = c.createBufferSource();
  ruido.buffer = buffer;
  const filtro = c.createBiquadFilter();
  filtro.type = "lowpass";
  filtro.Q.value = 0.6;
  // Rango 350–1800 Hz: suave, pero audible en parlantes de portátil y celular
  filtro.frequency.setValueAtTime(350, t);
  filtro.frequency.exponentialRampToValueAtTime(1800, t + 0.45);
  filtro.frequency.exponentialRampToValueAtTime(500, t + dur);
  const paneo = c.createStereoPanner();
  paneo.pan.setValueAtTime(-0.6, t);
  paneo.pan.linearRampToValueAtTime(0.6, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.14, t + 0.35);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  ruido.connect(filtro).connect(paneo).connect(g).connect(c.destination);
  ruido.start(t);

  // Cuerpo grave
  const osc = c.createOscillator();
  const g2 = c.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(220, t); // una octava más arriba: se escucha en portátiles
  osc.frequency.exponentialRampToValueAtTime(196, t + dur);
  g2.gain.setValueAtTime(0.0001, t);
  g2.gain.exponentialRampToValueAtTime(0.03, t + 0.4);
  g2.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g2).connect(c.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}
