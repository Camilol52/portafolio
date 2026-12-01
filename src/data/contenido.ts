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
        "Soy Ingeniero Multimedia de la Universidad de San Buenaventura, con más de 4 años en producción audiovisual, contenido digital y performance creative.",
        "He liderado equipos de filmmakers, coordinado estudios de producción y creado campañas para marcas que buscan vender, no solo verse bien. Desde hace tiempo uso IA generativa para producir más rápido y con más posibilidades creativas.",
        "Hoy llevo esa experiencia a la ingeniería de IA. Construyo sistemas que entienden, generan y automatizan imagen, video y audio, con el criterio de alguien que conoce el producto final.",
      ],
      // Cifras reales de la hoja de vida (se animan al aparecer)
      cifras: [
        { valor: 4, prefijo: "", sufijo: "+", decimales: 0, texto: "años en producción audiovisual" },
        { valor: 1.7, prefijo: "", sufijo: "M", decimales: 1, texto: "reproducciones en un solo contenido orgánico" },
        { valor: 5, prefijo: "$", sufijo: "M+", decimales: 0, texto: "USD de facturación en el ecosistema donde lideré producción" },
        { valor: 25, prefijo: "", sufijo: "", decimales: 0, texto: "creativos publicitarios producidos en 3 días" },
      ],
    },
    habilidades: {
      titulo: "Habilidades",
      grupos: [
        {
          nombre: "IA",
          items: ["APIs de LLM (Claude, OpenAI)", "Agentes y RAG", "Prompt engineering", "Video generativo (Kling, Veo, Higgsfield)", "Voz con IA (ElevenLabs)", "Transcripción (Whisper)", "Segmentación de imagen (SAM, rembg)"],
        },
        {
          nombre: "Ingeniería",
          items: ["Python", "TypeScript", "React / Next.js", "HTML, CSS y JavaScript", "Git y GitHub", "Automatización con FFmpeg", "Shaders WebGL", "Despliegue en Vercel"],
        },
        {
          nombre: "Video e imagen",
          items: ["4K, HDR y códecs (H.264, H.265, ProRes)", "Color grading (DaVinci Resolve)", "Edición (Premiere Pro)", "Motion graphics (After Effects)", "Animación 3D (Blender)", "Formatos 9:16 para Reels y Ads", "Iluminación y multicámara"],
        },
        {
          nombre: "Audio y producto",
          items: ["Audio profesional y mezcla (Audition)", "Producción de podcast", "Performance creative y hooks", "Storytelling", "Diseño UX/UI (Figma)", "Liderazgo de equipos creativos"],
        },
      ],
    },
    formacion: {
      titulo: "Formación",
      items: [
        { titulo: "Ingeniería Multimedia", lugar: "Universidad de San Buenaventura", fecha: "2024" },
        { titulo: "Diplomado en Animación 3D Avanzada", lugar: "Universidad Nacional de Colombia", fecha: "2024" },
        { titulo: "Diplomado en Arte y Comunicación Visual", lugar: "Universidad de San Buenaventura", fecha: "2021 a 2023" },
        { titulo: "Diplomado en Habilidades Gerenciales", lugar: "Universidad de San Buenaventura", fecha: "2021 a 2023" },
        { titulo: "Inglés B2", lugar: "Idioma", fecha: "" },
      ],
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
        "I'm a Multimedia Engineer from Universidad de San Buenaventura, with 4+ years in video production, digital content and performance creative.",
        "I've led teams of filmmakers, coordinated production studios and built campaigns for brands that need to sell, not just look good. I've been using generative AI for a while to produce faster and with more creative range.",
        "Now I'm bringing that experience to AI engineering. I build systems that understand, generate and automate image, video and audio, with the eye of someone who knows the final product.",
      ],
      cifras: [
        { valor: 4, prefijo: "", sufijo: "+", decimales: 0, texto: "years in video production" },
        { valor: 1.7, prefijo: "", sufijo: "M", decimales: 1, texto: "views on a single organic piece" },
        { valor: 5, prefijo: "$", sufijo: "M+", decimales: 0, texto: "USD in revenue across the ecosystem where I led production" },
        { valor: 25, prefijo: "", sufijo: "", decimales: 0, texto: "ad creatives produced in 3 days" },
      ],
    },
    habilidades: {
      titulo: "Skills",
      grupos: [
        {
          nombre: "AI",
          items: ["LLM APIs (Claude, OpenAI)", "Agents and RAG", "Prompt engineering", "Generative video (Kling, Veo, Higgsfield)", "AI voice (ElevenLabs)", "Transcription (Whisper)", "Image segmentation (SAM, rembg)"],
        },
        {
          nombre: "Engineering",
          items: ["Python", "TypeScript", "React / Next.js", "HTML, CSS and JavaScript", "Git and GitHub", "FFmpeg automation", "WebGL shaders", "Deploying on Vercel"],
        },
        {
          nombre: "Video and image",
          items: ["4K, HDR and codecs (H.264, H.265, ProRes)", "Color grading (DaVinci Resolve)", "Editing (Premiere Pro)", "Motion graphics (After Effects)", "3D animation (Blender)", "9:16 formats for Reels and Ads", "Lighting and multicam"],
        },
        {
          nombre: "Audio and product",
          items: ["Pro audio and mixing (Audition)", "Podcast production", "Performance creative and hooks", "Storytelling", "UX/UI design (Figma)", "Leading creative teams"],
        },
      ],
    },
    formacion: {
      titulo: "Education",
      items: [
        { titulo: "Multimedia Engineering", lugar: "Universidad de San Buenaventura", fecha: "2024" },
        { titulo: "Diploma in Advanced 3D Animation", lugar: "Universidad Nacional de Colombia", fecha: "2024" },
        { titulo: "Diploma in Art and Visual Communication", lugar: "Universidad de San Buenaventura", fecha: "2021 to 2023" },
        { titulo: "Diploma in Management Skills", lugar: "Universidad de San Buenaventura", fecha: "2021 to 2023" },
        { titulo: "English B2", lugar: "Language", fecha: "" },
      ],
    },
    sonido: { activar: "Turn sound on", desactivar: "Mute" },
    contacto: {
      titulo: "Let's talk",
      texto: "I'm looking for my first AI Engineer role. If you have a project or an opening, reach out.",
    },
  },
};

export type Textos = (typeof CONTENIDO)["es"];
