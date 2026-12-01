// ─────────────────────────────────────────────────────────────
// TODO el texto del portafolio vive aquí, en español e inglés.
// Los componentes solo "pintan" estos datos: para cambiar un texto
// o agregar un proyecto, se edita este archivo y nada más.
// ─────────────────────────────────────────────────────────────

export const IDIOMAS = ["es", "en"] as const;
export type Idioma = (typeof IDIOMAS)[number];

export type Proyecto = {
  slug: string; // nombre corto para la URL: /es/proyectos/<slug>
  titulo: string;
  resumen: string;
  tecnologias: string[];
  demo?: string; // link a la demo en vivo (opcional)
  codigo?: string; // link al repositorio de GitHub (opcional)
};

// Datos que no cambian con el idioma
export const PERFIL = {
  nombre: "Camilo Riaño",
  email: "Camilo52w@gmail.com", // ← pon aquí el correo de contacto que quieras mostrar
  linkedin:
    "https://www.linkedin.com/in/camilo-alejandro-ria%C3%B1o-fonseca-6994b0208/",
  github: "https://github.com/Camilol52",
  cv: "/cv.pdf", // ← el PDF va en la carpeta public/
};

export const CONTENIDO = {
  es: {
    nav: { proyectos: "Proyectos", sobreMi: "Sobre mí", habilidades: "Habilidades", contacto: "Contacto" },
    hero: {
      saludo: "Hola, soy",
      cargo: "AI Engineer",
      especialidad: "Generative AI & Multimedia",
      frase:
        "Construyo aplicaciones con IA generativa, como agentes, RAG y modelos de lenguaje, y flujos de imagen, video y audio impulsados por IA.",
      ctaProyectos: "Ver proyectos",
      ctaCv: "Descargar CV",
    },
    proyectos: {
      titulo: "Proyectos",
      vacio: "Próximamente: casos de estudio con código, demo y resultados.",
      verDemo: "Demo",
      verCodigo: "Código",
      lista: [] as Proyecto[],
    },
    sobreMi: {
      titulo: "Sobre mí",
      texto: [
        "Soy Ingeniero Multimedia de la Universidad de San Buenaventura. Durante años creé contenido, piezas gráficas y audiovisuales para marcas.",
        "Hoy uno esa base de imagen, video, audio y producto visual con la ingeniería de IA. Construyo sistemas que entienden, generan y automatizan contenido.",
      ],
    },
    habilidades: {
      titulo: "Habilidades",
      grupos: [
        { nombre: "IA", items: ["LLM APIs", "RAG", "Agentes", "Prompt engineering", "Evaluaciones"] },
        { nombre: "Ingeniería", items: ["Python", "TypeScript", "React / Next.js", "Git", "Docker", "SQL"] },
        { nombre: "Multimedia", items: ["Video", "Audio", "Visión por computador", "Diseño UX/UI", "FFmpeg"] },
      ],
    },
    formacion: {
      titulo: "Formación",
      items: [{ titulo: "Ingeniería Multimedia", lugar: "Universidad de San Buenaventura", fecha: "" }],
    },
    sonido: { activar: "Activar sonido", desactivar: "Silenciar" },
    contacto: {
      titulo: "Hablemos",
      texto: "Busco mi primer rol como AI Engineer. Si tienes un proyecto o una vacante, escríbeme.",
    },
  },
  en: {
    nav: { proyectos: "Projects", sobreMi: "About", habilidades: "Skills", contacto: "Contact" },
    hero: {
      saludo: "Hi, I'm",
      cargo: "AI Engineer",
      especialidad: "Generative AI & Multimedia",
      frase:
        "I build generative AI applications, like agents, RAG and language models, plus AI-powered image, video and audio pipelines.",
      ctaProyectos: "View projects",
      ctaCv: "Download CV",
    },
    proyectos: {
      titulo: "Projects",
      vacio: "Coming soon: case studies with code, demos and results.",
      verDemo: "Demo",
      verCodigo: "Code",
      lista: [] as Proyecto[],
    },
    sobreMi: {
      titulo: "About",
      texto: [
        "I'm a Multimedia Engineer from Universidad de San Buenaventura. For years I created content, graphics and video for brands.",
        "Today I combine that foundation in image, video, audio and visual product with AI engineering. I build systems that understand, generate and automate content.",
      ],
    },
    habilidades: {
      titulo: "Skills",
      grupos: [
        { nombre: "AI", items: ["LLM APIs", "RAG", "Agents", "Prompt engineering", "Evals"] },
        { nombre: "Engineering", items: ["Python", "TypeScript", "React / Next.js", "Git", "Docker", "SQL"] },
        { nombre: "Multimedia", items: ["Video", "Audio", "Computer vision", "UX/UI design", "FFmpeg"] },
      ],
    },
    formacion: {
      titulo: "Education",
      items: [{ titulo: "Multimedia Engineering", lugar: "Universidad de San Buenaventura", fecha: "" }],
    },
    sonido: { activar: "Turn sound on", desactivar: "Mute" },
    contacto: {
      titulo: "Let's talk",
      texto: "I'm looking for my first AI Engineer role. If you have a project or an opening, reach out.",
    },
  },
};

export type Textos = (typeof CONTENIDO)["es"];
