"use client";
// ─────────────────────────────────────────────────────────────
// Fondo de metal líquido tornasolado, hecho con un SHADER de WebGL.
//
// Qué es un shader: un programita que corre en la tarjeta de video
// y decide el color de CADA píxel, 60 veces por segundo. Por eso
// se ve fluido sin pesar nada (no hay video ni imágenes).
//
// "use client" = este componente corre en el navegador (necesita
// <canvas> y animación), no en el servidor.
// ─────────────────────────────────────────────────────────────
import { useEffect, useRef } from "react";

// Vértices: solo dibuja un rectángulo que cubre toda la pantalla.
const VERTICES = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

// Fragmentos: aquí está el efecto.
// 1) "ruido" suave que se deforma a sí mismo (domain warping) → forma de líquido
// 2) se calcula cómo le pegaría la luz a esa superficie → brillo metálico
// 3) el ángulo de la superficie se convierte en un arcoíris suave
//    (como una pompa de jabón o el aceite sobre el agua) → tornasol
const FRAGMENTOS = `
precision highp float;
uniform vec2 res;
uniform float t;
uniform vec2 mouse;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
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
// altura del "líquido" en cada punto
float altura(vec2 p){
  vec2 q = vec2(fbm(p + t * 0.05), fbm(p + vec2(5.2, 1.3) - t * 0.04));
  vec2 r = vec2(fbm(p + 2.2 * q + vec2(1.7, 9.2) + t * 0.03), fbm(p + 2.2 * q + vec2(8.3, 2.8)));
  return fbm(p + 2.2 * r);
}
// paleta tornasol (cosenos desfasados = arcoíris suave)
vec3 tornasol(float x){
  return 0.5 + 0.5 * cos(6.2831 * (x + vec3(0.0, 0.33, 0.67)));
}
void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5 * res) / res.y;
  vec2 p = uv * 0.55 + mouse * 0.08; // número menor = ondas más grandes y calmadas
  float e = 0.002;
  float h = altura(p);
  // normal de la superficie (hacia dónde "mira" cada punto)
  vec3 n = normalize(vec3(altura(p + vec2(e,0)) - h, altura(p + vec2(0,e)) - h, e * 0.6));
  vec3 luz = normalize(vec3(-0.4, 0.6, 0.7));
  float dif = clamp(dot(n, luz), 0.0, 1.0);
  float esp = pow(clamp(dot(reflect(-luz, n), vec3(0,0,1)), 0.0, 1.0), 24.0);
  float fresnel = pow(1.0 - n.z, 2.0);
  vec3 metal = vec3(0.06, 0.06, 0.08) + dif * vec3(0.42);   // base cromada oscura
  vec3 iri = tornasol(h * 1.2 + fresnel * 1.2 + t * 0.02);
  iri = mix(vec3(dot(iri, vec3(0.333))), iri, 0.7);          // arcoíris menos saturado
  vec3 col = mix(metal, metal * 0.5 + iri * 0.7, 0.25 + fresnel * 0.5); // el color aparece sobre todo en los bordes
  col += esp * 0.6;
  // viñeta para que el texto se lea
  col *= 1.0 - 0.55 * length(uv * vec2(0.8, 1.1));
  gl_FragColor = vec4(col, 1.0);
}
`;

export default function FondoTornasol() {
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = lienzo.current;
    const gl = canvas?.getContext("webgl");
    if (!canvas || !gl) return; // navegador sin WebGL → queda el degradado de respaldo (CSS)

    // Compilar los dos shaders y unirlos en un "programa"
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

    // Rectángulo de pantalla completa (dos triángulos)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "res");
    const uT = gl.getUniformLocation(prog, "t");
    const uMouse = gl.getUniformLocation(prog, "mouse");

    // Resolución reducida (×0.6): el efecto es suave, no necesita más,
    // y así va fluido incluso en celulares.
    const ajustar = () => {
      const escala = Math.min(window.devicePixelRatio, 1.5) * 0.6;
      canvas.width = canvas.clientWidth * escala;
      canvas.height = canvas.clientHeight * escala;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    ajustar();
    window.addEventListener("resize", ajustar);

    // El mouse mueve el líquido un poquito (con suavizado)
    const objetivo = { x: 0, y: 0 };
    const actual = { x: 0, y: 0 };
    const alMover = (e: PointerEvent) => {
      objetivo.x = e.clientX / window.innerWidth - 0.5;
      objetivo.y = 0.5 - e.clientY / window.innerHeight;
    };
    window.addEventListener("pointermove", alMover);

    // Accesibilidad: si la persona pidió "reducir movimiento" en su sistema,
    // se dibuja un solo cuadro quieto.
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let id = 0;
    const inicio = performance.now();
    const dibujar = () => {
      actual.x += (objetivo.x - actual.x) * 0.04;
      actual.y += (objetivo.y - actual.y) * 0.04;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uT, quieto ? 12 : (performance.now() - inicio) / 1000);
      gl.uniform2f(uMouse, actual.x, actual.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!quieto) id = requestAnimationFrame(dibujar);
    };
    dibujar();

    // Limpieza al salir de la página
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", ajustar);
      window.removeEventListener("pointermove", alMover);
    };
  }, []);

  return (
    <canvas
      ref={lienzo}
      aria-hidden
      className="absolute inset-0 h-full w-full bg-[radial-gradient(circle_at_30%_30%,#5b6cff,#c06cff_35%,#2bd4c4_65%,#0b0b0c)]"
    />
  );
}
