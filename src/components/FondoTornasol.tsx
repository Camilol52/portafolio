"use client";
// ─────────────────────────────────────────────────────────────
// Fondo de metal líquido tornasolado + ONDAS DE PISCINA con el cursor.
// Hecho con un SHADER de WebGL: un programita que corre en la tarjeta
// de video y calcula el color de CADA píxel, 60 veces por segundo.
//
// Cómo funcionan las ondas:
//  - Al mover el cursor, guardamos "gotas" (posición + momento en que cayeron).
//  - El shader dibuja, para cada gota, un anillo que crece y se apaga,
//    igual que cuando cae algo al agua.
//  - Ese anillo modifica la "altura" del líquido, y como el brillo depende
//    de la inclinación de la superficie, la luz y el tornasol se ondulan.
// ─────────────────────────────────────────────────────────────
import { useEffect, useRef } from "react";

const MAX_GOTAS = 14;

const VERTICES = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAGMENTOS = `
precision highp float;
uniform vec2 res;
uniform float t;
uniform vec2 mouse;
uniform float viveza; // 0 = normal; más = tornasol más visible
uniform vec3 gotas[${MAX_GOTAS}]; // x, y, momento en que cayó (-1 = vacía)

// Azar por celda SOLO con enteros (permutación módulo 289): da exactamente el mismo valor en cualquier
// tarjeta gráfica. El clásico fract(sin(...) * 43758.5) redondeaba distinto a cada lado de una celda y dibujaba una cuadrícula.
float mod289(float x){ return x - floor((x + 0.5) / 289.0) * 289.0; }
float permutar(float x){ return mod289((34.0 * x + 1.0) * x); }
float hash(vec2 p){ return permutar(permutar(mod289(p.x)) + mod289(p.y)) / 289.0; }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1,0)), u.x),
             mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int k = 0; k < 5; k++){ v += a * noise(p); p *= 2.0; a *= 0.5; }
  return v;
}
// el líquido de fondo (ruido que se deforma a sí mismo)
float liquido(vec2 p){
  vec2 q = vec2(fbm(p + t * 0.04), fbm(p + vec2(5.2, 1.3) - t * 0.03));
  vec2 r = vec2(fbm(p + 2.2 * q + vec2(1.7, 9.2) + t * 0.03), fbm(p + 2.2 * q + vec2(8.3, 2.8)));
  return fbm(p + 2.2 * r);
}
// suma de los anillos de todas las gotas
float ondas(vec2 uv){
  float h = 0.0;
  for (int i = 0; i < ${MAX_GOTAS}; i++){
    vec3 g = gotas[i];
    if (g.z < 0.0) continue;
    float edad = t - g.z;
    if (edad < 0.0 || edad > 2.6) continue;
    float r = length(uv - g.xy);
    float frente = r - edad * 0.32;                 // el anillo se expande
    float anillo = sin(frente * 52.0) * exp(-frente * frente * 90.0);
    h += anillo * exp(-edad * 1.3) * 0.04;          // y se apaga con el tiempo
  }
  return h;
}
float campo(vec2 uv){
  return liquido(uv * 0.55 + mouse * 0.08) + ondas(uv);
}
vec3 tornasol(float x){
  return 0.5 + 0.5 * cos(6.2831 * (x + vec3(0.0, 0.33, 0.67)));
}
void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5 * res) / res.y;
  float e = 0.0036;
  float h = campo(uv);
  vec3 n = normalize(vec3(campo(uv + vec2(e,0)) - h, campo(uv + vec2(0,e)) - h, 0.0012));
  vec3 luz = normalize(vec3(-0.4, 0.6, 0.7));
  float dif = clamp(dot(n, luz), 0.0, 1.0);
  float esp = pow(clamp(dot(reflect(-luz, n), vec3(0,0,1)), 0.0, 1.0), 24.0);
  float fresnel = pow(1.0 - n.z, 2.0);
  vec3 metal = vec3(0.03, 0.03, 0.04) + dif * vec3(0.30);   // metal más oscuro
  vec3 iri = tornasol(h * 1.2 + fresnel * 1.2 + t * 0.02);
  iri = mix(vec3(dot(iri, vec3(0.333))), iri, 0.7);
  vec3 col = mix(metal, metal * 0.5 + iri * (0.55 + viveza * 0.35), clamp(0.2 + fresnel * 0.45 + viveza * 0.25, 0.0, 1.0));
  col += esp * 0.45;
  col *= 1.0 - 0.65 * length(uv * vec2(0.8, 1.1));            // viñeta más marcada
  gl_FragColor = vec4(col, 1.0);
}
`;

// automatico = suelta ondas solas (para la imagen de vista previa, donde no hay cursor)
// desfase = segundos que se adelanta el líquido (otra forma de las ondas)
// viveza = cuánto se ve el tornasol (0 = como en el inicio del portafolio)
// nitido = resolución completa (para imágenes; en la web se dibuja al 60 % para ahorrar batería)
export default function FondoTornasol({
  automatico = false,
  desfase = 0,
  viveza = 0,
  nitido = false,
}: {
  automatico?: boolean;
  desfase?: number;
  viveza?: number;
  nitido?: boolean;
}) {
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = lienzo.current;
    const gl = canvas?.getContext("webgl");
    if (!canvas || !gl) return;

    const compilar = (tipo: number, codigo: string) => {
      const s = gl.createShader(tipo)!;
      gl.shaderSource(s, codigo);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compilar(gl.VERTEX_SHADER, VERTICES));
    gl.attachShader(prog, compilar(gl.FRAGMENT_SHADER, FRAGMENTOS));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "res");
    const uT = gl.getUniformLocation(prog, "t");
    const uMouse = gl.getUniformLocation(prog, "mouse");
    const uGotas = gl.getUniformLocation(prog, "gotas");
    const uViveza = gl.getUniformLocation(prog, "viveza");

    const ajustar = () => {
      const escala = nitido ? window.devicePixelRatio : Math.min(window.devicePixelRatio, 1.5) * 0.6;
      canvas.width = canvas.clientWidth * escala;
      canvas.height = canvas.clientHeight * escala;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    ajustar();
    window.addEventListener("resize", ajustar);

    const inicio = performance.now();
    const ahora = () => (performance.now() - inicio) / 1000 + desfase;

    // Gotas: lista circular de [x, y, momento]
    const gotas = new Float32Array(MAX_GOTAS * 3).fill(-1);
    let siguiente = 0;
    let ultima = { x: 99, y: 99, t: -1 };
    const soltarGota = (clientX: number, clientY: number, forzar = false) => {
      const r = canvas.getBoundingClientRect();
      if (clientY > r.bottom) return; // cursor fuera del inicio
      // mismas coordenadas que usa el shader (centro = 0, alto = 1)
      const x = (clientX - r.left - r.width / 2) / r.height;
      const y = (r.height / 2 - (clientY - r.top)) / r.height;
      const tt = ahora();
      const dist = Math.hypot(x - ultima.x, y - ultima.y);
      if (!forzar && (tt - ultima.t < 0.07 || dist < 0.03)) return; // no saturar
      gotas.set([x, y, tt], siguiente * 3);
      siguiente = (siguiente + 1) % MAX_GOTAS;
      ultima = { x, y, t: tt };
    };

    const objetivo = { x: 0, y: 0 };
    const actual = { x: 0, y: 0 };
    const alMover = (e: PointerEvent) => {
      objetivo.x = e.clientX / window.innerWidth - 0.5;
      objetivo.y = 0.5 - e.clientY / window.innerHeight;
      soltarGota(e.clientX, e.clientY);
    };
    const alTocar = (e: PointerEvent) => soltarGota(e.clientX, e.clientY, true);
    window.addEventListener("pointermove", alMover);
    window.addEventListener("pointerdown", alTocar);
    // Modo automático: gotas cerca del centro cada 0,45 s
    const r0 = canvas.getBoundingClientRect();
    const auto = automatico
      ? window.setInterval(() => {
          const x = r0.left + r0.width * (0.3 + Math.random() * 0.4);
          const y = r0.top + r0.height * (0.25 + Math.random() * 0.5);
          soltarGota(x, y, true);
        }, 450)
      : 0;

    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Solo animar mientras el inicio está en pantalla (ahorra batería)
    let visible = true;
    const obs = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !quieto) id = requestAnimationFrame(dibujar);
    });
    obs.observe(canvas);

    let id = 0;
    const dibujar = () => {
      actual.x += (objetivo.x - actual.x) * 0.04;
      actual.y += (objetivo.y - actual.y) * 0.04;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uT, quieto ? 12 : ahora());
      gl.uniform2f(uMouse, actual.x, actual.y);
      gl.uniform3fv(uGotas, gotas);
      gl.uniform1f(uViveza, viveza);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      cancelAnimationFrame(id);
      if (!quieto && visible) id = requestAnimationFrame(dibujar);
    };
    dibujar();

    return () => {
      cancelAnimationFrame(id);
      obs.disconnect();
      window.removeEventListener("resize", ajustar);
      window.removeEventListener("pointermove", alMover);
      window.removeEventListener("pointerdown", alTocar);
      if (auto) window.clearInterval(auto);
    };
  }, [automatico, desfase, viveza, nitido]);

  return (
    <canvas
      ref={lienzo}
      aria-hidden
      className="absolute inset-0 h-full w-full bg-[radial-gradient(circle_at_30%_30%,#3b3f5c,#4a2f5c_35%,#1f4a48_65%,#0b0b0c)]"
    />
  );
}
