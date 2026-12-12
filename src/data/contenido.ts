// ─────────────────────────────────────────────────────────────
// TODO el texto del portafolio vive aquí, en español e inglés.
// Los componentes solo "pintan" estos datos: para cambiar un texto
// o agregar un proyecto, se edita este archivo y nada más.
// ─────────────────────────────────────────────────────────────

export const IDIOMAS = ["es", "en"] as const;
export type Idioma = (typeof IDIOMAS)[number];

// Qué es el proyecto, dicho sin rodeos. Es lo primero que se lee en la tarjeta.
export type QueEs = { frase: string; pasos: { nombre: string; texto: string }[] };

export type Proyecto = {
  slug: string; // nombre corto para la URL: /es/proyectos/<slug>
  titulo: string;
  que: QueEs;
  resumen: string[]; // uno o varios párrafos
  tecnologias: string[];
  demo?: string; // link a la demo en vivo (opcional)
  codigo?: string; // link al repositorio de GitHub (opcional)
  imagen?: { src: string; alt: string; pie: string }; // foto a la derecha de la tarjeta
};

// Datos que no cambian con el idioma
export const PERFIL = {
  nombre: "Camilo Riaño",
  email: "Camilo52w@gmail.com", // ← pon aquí el correo de contacto que quieras mostrar
  linkedin: "https://www.linkedin.com/in/camilo-rf",
  github: "https://github.com/Camilol52",
  whatsapp: "573508870851", // con indicativo, sin + ni espacios
  // Hojas de vida (PDF en public/cv/). Se regeneran con Cerebro/herramientas/cv.
  cvEs: "/cv/Camilo-Riano-AI-Engineer-CV-ES.pdf",
  cvEn: "/cv/Camilo-Riano-AI-Engineer-CV-EN.pdf",
};

export const CONTENIDO = {
  es: {
    nav: { proyectos: "Proyectos", sobreMi: "Sobre mí", habilidades: "Habilidades", contacto: "Contacto" },
    hero: {
      titulo: "Ingeniero Multimedia",
      saludo: "Hola, soy",
      cargo: "AI Engineer",
      especialidad: "AI Automation & LLM Applications",
      frase:
        "Construyo soluciones con IA que automatizan procesos y ahorran tiempo: agentes, RAG y aplicaciones con modelos de lenguaje, de la idea a producción.",
      ctaProyectos: "Ver proyectos",
      ctaCv: "Descargar CV",
      ctaCvOtro: "CV en inglés",
    },
    proyectos: {
      titulo: "Proyectos",
      vacio: "Próximamente: casos de estudio con código, demo y resultados.",
      verDemo: "Demo",
      verCodigo: "Código",
      lista: [
        {
          slug: "edicion-automatizada",
          titulo: "Edición de video automatizada con IA",
          que: {
            frase: "Es un sistema que crea y edita videos por su cuenta. Recibe las grabaciones sin editar y entrega el Reel o el anuncio terminado.",
            pasos: [
              { nombre: "Le das", texto: "Los clips crudos y, si lo tienes, el guion." },
              { nombre: "Él hace", texto: "Elige las tomas, corta, y pone textos, gráficos, 3D, sonidos y música." },
              { nombre: "Recibes", texto: "Un video vertical listo para publicar." },
            ],
          },
          resumen: [
            "Como Filmmaker Team Lead dirigí un equipo de 5 filmmakers y 3 estudios en las campañas y lanzamientos de un ecosistema que alcanzó el reconocimiento Hotmart Black Sun. Escalar ese volumen de contenido y publicidad me mostró dónde se perdía el tiempo: cortar, buscar tomas, sonorizar y repetir cada versión.",
            "De ahí nació este sistema en Python. Transcribe con Whisper, detecta quién habla, corta sin partir palabras, recorta personas con IA, genera elementos 3D y renderiza el video completo por código. Hoy un Reel que tomaba 3 horas sale en una, y ya está validado en producción con un cliente real.",
          ],
          tecnologias: ["Python", "Whisper", "FFmpeg", "SAM", "rembg", "OpenCV", "Blender", "Claude", "CapCut", "After Effects", "Premiere Pro"],
          imagen: {
            src: "/reconocimiento-black-sun.webp",
            alt: "Camilo Riaño recibiendo el reconocimiento Hotmart Black Sun",
            pie: "Reconocimiento Hotmart Black Sun · +5M USD en ventas",
          },
        },
        {
          slug: "riano-intelligence",
          titulo: "Riaño Intelligence: copiloto de compras con IA",
          que: {
            frase: "Es un asistente de IA para el área de compras de una empresa. Revisa las facturas antes de pagarlas, avisa qué se va a agotar y responde preguntas sobre ventas y contratos.",
            pasos: [
              { nombre: "Le das", texto: "Tus ventas en Excel, y tus facturas y contratos en PDF." },
              { nombre: "Él hace", texto: "Busca cobros errados, pronostica la demanda y lee los contratos." },
              { nombre: "Recibes", texto: "Respuestas con su fuente, órdenes de compra por aprobar y reportes en PDF o Excel." },
            ],
          },
          resumen: [
            "Lo construí para un problema común: la información de compras vive repartida entre hojas de cálculo, PDF y contratos, y nadie alcanza a cruzarla toda. Una factura cobrada dos veces pasa sin que nadie la vea.",
            "Funciona en el computador de la empresa, con un modelo de lenguaje local. Los datos no salen de ahí y no hay que pagar por cada consulta.",
          ],
          tecnologias: ["Python", "FastAPI", "Ollama", "Qwen 3.5 9B", "RAG", "PostgreSQL + pgvector", "Agentes", "Next.js", "TypeScript"],
        },
      ] as Proyecto[],
    },
    caso: {
      etiqueta: "Míralo funcionar",
      titulo: "Un anuncio real, editado por el sistema",
      bajada: "Publicidad para Whatsfy, un cliente real. Cada texto, sonido, escena 3D y transición la puso el código.",
      antes: "Crudo",
      despues: "Editado",
      cifras: [
        { valor: 221, sufijo: "", texto: "elementos colocados por código" },
        { valor: 109, sufijo: "", texto: "sonidos sincronizados" },
        { valor: 62, sufijo: "", texto: "palabras animadas" },
        { valor: 3, sufijo: "×", texto: "más rápido que editar a mano" },
      ],
      modos: {
        titulo: "Dos motores, un mismo cerebro",
        ayuda: "Mismo crudo, mismas reglas. Cambia el motor y mira la diferencia.",
        filas: ["Quién decide", "Armado", "Licencias", "Costo", "Calidad"],
        tecnico: "Cómo funciona",
        pro: {
          nombre: "Modo Pro",
          lema: "Claude Code + CapCut",
          valores: ["Agente de IA (Claude)", "Proyecto de CapCut escrito por código", "Claude y CapCut", "Suscripciones", "Máxima"],
          nota: "El agente lee todas las reglas acumuladas y arma el proyecto completo. Yo solo doy el toque final.",
          tecnico: [
            "Claude Code trabaja como agente: lee el CLAUDE.md y las reglas del estilo, una por cada feedback recibido.",
            "faster-whisper transcribe palabra por palabra y OpenCV mira la boca para descartar la voz de quien guía.",
            "El agente escribe un script en Python que genera el proyecto de CapCut (JSON) con claves, curvas y sonidos.",
            "Los gráficos salen por código: 3D con Blender sin ventana y recortes de la persona con rembg.",
            "Dos auditorías automáticas (rostro y reglas) revisan todo antes de abrirlo en CapCut.",
          ],
        },
        local: {
          nombre: "Modo Local",
          lema: "Riaño Studio · Ollama + Qwen 2.5 7B",
          valores: ["Modelo pequeño en la GPU", "Motor de render propio (Python + FFmpeg)", "Ninguna", "$0", "Menor, pero edita sola"],
          nota: "Un modelo de 7B no edita bien solo. Por eso solo llena un plan JSON con esquema fijo, y las reglas y el validador hacen el resto. Corre sin internet, en una app de escritorio que se instala con un clic.",
          tecnico: [
            "faster-whisper transcribe en la GPU, palabra por palabra y con sus tiempos.",
            "Visión por computador (OpenCV): boca en movimiento más voz dice quién habla; se queda la mejor toma por puntaje.",
            "Ollama corre Qwen 2.5 7B en la GPU y devuelve un plan JSON obligado por un esquema (salida estructurada).",
            "Guardrails en Python corrigen o descartan lo inventado: textos que no se dicen, emojis fuera de una lista cerrada.",
            "Motor de render propio en Python + FFmpeg: curvas, capas y mezcla a −13 LUFS, con dos auditorías al final.",
          ],
        },
      },
      linea: {
        titulo: "Cada capa tiene una razón",
        ayuda: "Toca o pasa el mouse por cualquier bloque para ver la regla que lo puso ahí.",
        ahora: "Regla",
        carriles: { corte: "Corte", escenas: "Escenas", graficos: "Gráficos", textos: "Textos", sonidos: "Sonidos", musica: "Música" },
      },
      pipeline: {
        titulo: "Del crudo al video final",
        pasos: [
          { nombre: "Transcribir", corto: "Whisper, palabra por palabra", detalle: "Transcribe por islas de voz para que ninguna palabra quede estirada y cada corte caiga en un silencio real." },
          { nombre: "Elegir tomas", corto: "La mejor, no la última", detalle: "Detecta la voz de quien guía fuera de cámara (voz sin boca en movimiento), descarta ensayos y elige la mejor toma por puntaje. Coincide con mi corte manual con ±0,2 s de diferencia." },
          { nombre: "Planear", corto: "El LLM escribe un plan JSON", detalle: "El modelo convierte el guion en un plan con escenas, textos, emojis y sonidos, siempre dentro de un esquema fijo." },
          { nombre: "Validar", corto: "Reglas que nunca se rompen", detalle: "Nunca tapar el rostro, lista cerrada de emojis y reglas de \"siempre\" y \"nunca\" aprendidas de cada feedback. Cada corrección mía se volvió una regla y una revisión automática." },
          { nombre: "Renderizar", corto: "Motor propio por código", detalle: "Curvas de animación, sombras, 3D con Blender, recortes de persona con rembg y audio nivelado a −13 LUFS. Sale un .mp4 listo para publicar." },
        ],
      },
    },
    riano: {
      titulo: "Recórrela por dentro",
      bajada: "Capturas reales de la app. La tienda de café y la empresa de las facturas son inventadas.",
      vistas: [
        { id: "resumen", nombre: "Tu empresa", texto: "Subes un Excel con tus ventas y en segundos ves cuánto vendiste, cuánto ganaste y qué está por agotarse.", alt: "Pantalla de resumen con ventas, ganancia bruta, margen y una gráfica por mes" },
        { id: "facturas", nombre: "Facturas", texto: "Compara cada factura con lo que se pidió y lo que llegó. Si algo no cuadra, dice qué es y cuánto dinero está en juego.", alt: "Lista de facturas con problemas: duplicadas, impuestos errados y el dinero en riesgo" },
        { id: "copiloto", nombre: "Copiloto", texto: "Le preguntas con tus palabras. Busca en los datos, responde y deja ver los pasos que siguió.", alt: "Chat donde el copiloto responde qué productos se pueden agotar" },
        { id: "contratos", nombre: "Contratos", texto: "Subes un contrato en PDF y le preguntas. Cita la cláusula, y si la respuesta no está, lo dice.", alt: "Pregunta sobre cómo terminar un contrato de arriendo, respondida con la cláusula citada" },
      ],
      cifras: [
        { valor: 51, prefijo: "", sufijo: "/51", texto: "errores sembrados en 302 facturas de prueba, todos detectados" },
        { valor: 17, prefijo: "", sufijo: "/17", texto: "pruebas del copiloto superadas, 4 de ellas de seguridad" },
        { valor: 42, prefijo: "", sufijo: " %", texto: "menos error al pronosticar ventas que repetir la semana anterior" },
        { valor: 0, prefijo: "$", sufijo: "", texto: "por consulta: el modelo corre en el propio equipo" },
      ],
      como: {
        titulo: "Cómo evito que la IA invente",
        puntos: [
          { nombre: "La IA no calcula", texto: "Las cifras salen de SQL y de código. El modelo entiende la pregunta, escoge la herramienta y redacta." },
          { nombre: "Cada número se revisa", texto: "Un verificador comprueba que la cifra exista en los datos. Si no aparece, la respuesta vuelve a hacerse o sale marcada." },
          { nombre: "Una persona aprueba", texto: "Prepara borradores de órdenes, pero nunca aprueba, paga ni borra. El servidor aplica los límites por cargo." },
          { nombre: "Un documento no da órdenes", texto: "Escondí instrucciones falsas en 12 facturas para engañarla. Al principio 3 pasaron. Cerré ese hueco y ahora no pasa ninguna." },
        ],
      },
      nota: "Resultados medidos con datos de prueba. La app se instala en el computador de quien la usa, por eso aquí se muestra en capturas. Si quieres verla en vivo, escríbeme.",
    },
    sobreMi: {
      titulo: "Sobre mí",
      texto: [
        "Soy Ingeniero Multimedia de la Universidad de San Buenaventura, con más de 4 años en producción audiovisual, contenido digital y performance creative.",
        "He liderado equipos de filmmakers, coordinado estudios de producción y creado campañas para marcas que buscan vender, no solo verse bien. En el camino empecé a construir mis propias herramientas con IA para automatizar la edición, y hoy un video que me tomaba 3 horas lo resuelvo en una.",
        "Hoy llevo esa experiencia a la ingeniería de IA. Construyo sistemas que procesan información, generan contenido y automatizan tareas, con el criterio de alguien que conoce el producto final.",
      ],
      // Cifras reales (se animan al aparecer). Las de producción audiovisual
      // (1,7M reproducciones, 25 creativos en 3 días) irán en /audiovisual.
      cifras: [
        { valor: 3, prefijo: "", sufijo: "×", decimales: 0, texto: "más rápido editando cada video con mi sistema de IA" },
        { valor: 8, prefijo: "", sufijo: "", decimales: 0, texto: "videos al día con mi sistema, revisiones incluidas" },
        { valor: 9, prefijo: "", sufijo: "K+", decimales: 0, texto: "líneas de Python en automatización de video" },
        { valor: 5, prefijo: "$", sufijo: "M+", decimales: 0, texto: "USD en ventas del ecosistema donde lideré producción" },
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
    whatsapp: {
      boton: "Escríbeme",
      mensaje: "Hola Camilo, vi tu portafolio de AI Engineer y me gustaría hablar contigo.",
    },
    contacto: {
      titulo: "Hablemos",
      texto: "Busco mi primer rol como AI Engineer. Si tienes un proyecto o una vacante, escríbeme.",
    },
  },
  en: {
    nav: { proyectos: "Projects", sobreMi: "About", habilidades: "Skills", contacto: "Contact" },
    hero: {
      titulo: "Multimedia Engineer",
      saludo: "Hi, I'm",
      cargo: "AI Engineer",
      especialidad: "AI Automation & LLM Applications",
      frase:
        "I build AI solutions that automate processes and save time: agents, RAG and language model applications, from idea to production.",
      ctaProyectos: "View projects",
      ctaCv: "Download CV",
      ctaCvOtro: "CV in Spanish",
    },
    proyectos: {
      titulo: "Projects",
      vacio: "Coming soon: case studies with code, demos and results.",
      verDemo: "Demo",
      verCodigo: "Code",
      lista: [
        {
          slug: "edicion-automatizada",
          titulo: "AI-automated video editing",
          que: {
            frase: "It's a system that creates and edits videos on its own. It takes raw footage and delivers the finished Reel or ad.",
            pasos: [
              { nombre: "You give it", texto: "The raw clips and, if you have one, the script." },
              { nombre: "It does", texto: "Picks the takes, cuts, and adds captions, graphics, 3D, sounds and music." },
              { nombre: "You get", texto: "A vertical video, ready to publish." },
            ],
          },
          resumen: [
            "As Filmmaker Team Lead I ran a team of 5 filmmakers and 3 studios on the campaigns and launches of an ecosystem that earned the Hotmart Black Sun award. Scaling that volume of content and ads showed me where the time went: cutting, finding shots, sound design and redoing every version.",
            "That's where this Python system came from. It transcribes with Whisper, detects who is speaking, cuts without splitting words, segments people with AI, generates 3D elements and renders the whole video from code. A Reel that took 3 hours now takes one, and it's validated in production with a real client.",
          ],
          tecnologias: ["Python", "Whisper", "FFmpeg", "SAM", "rembg", "OpenCV", "Blender", "Claude", "CapCut", "After Effects", "Premiere Pro"],
          imagen: {
            src: "/reconocimiento-black-sun.webp",
            alt: "Camilo Riaño receiving the Hotmart Black Sun award",
            pie: "Hotmart Black Sun award · $5M+ USD in sales",
          },
        },
        {
          slug: "riano-intelligence",
          titulo: "Riaño Intelligence: an AI purchasing copilot",
          que: {
            frase: "It's an AI assistant for a company's purchasing team. It checks invoices before they're paid, warns what is about to run out and answers questions about sales and contracts.",
            pasos: [
              { nombre: "You give it", texto: "Your sales in Excel, and your invoices and contracts as PDFs." },
              { nombre: "It does", texto: "Finds wrong charges, forecasts demand and reads the contracts." },
              { nombre: "You get", texto: "Answers with their source, purchase orders to approve and reports in PDF or Excel." },
            ],
          },
          resumen: [
            "I built it for a common problem: purchasing data is scattered across spreadsheets, PDFs and contracts, and nobody has time to cross-check it all. An invoice charged twice goes through without anyone noticing.",
            "It runs on the company's own computer with a local language model. The data never leaves it and there is no cost per question.",
          ],
          tecnologias: ["Python", "FastAPI", "Ollama", "Qwen 3.5 9B", "RAG", "PostgreSQL + pgvector", "Agents", "Next.js", "TypeScript"],
        },
      ] as Proyecto[],
    },
    caso: {
      etiqueta: "See it work",
      titulo: "A real ad, edited by the system",
      bajada: "An ad for Whatsfy, a real client. Every caption, sound, 3D scene and transition was placed by code.",
      antes: "Raw",
      despues: "Edited",
      cifras: [
        { valor: 221, sufijo: "", texto: "elements placed by code" },
        { valor: 109, sufijo: "", texto: "synced sound effects" },
        { valor: 62, sufijo: "", texto: "animated words" },
        { valor: 3, sufijo: "×", texto: "faster than editing by hand" },
      ],
      modos: {
        titulo: "Two engines, one brain",
        ayuda: "Same footage, same rules. Switch the engine and see the difference.",
        filas: ["Who decides", "Assembly", "Licenses", "Cost", "Quality"],
        tecnico: "How it works",
        pro: {
          nombre: "Pro mode",
          lema: "Claude Code + CapCut",
          valores: ["AI agent (Claude)", "CapCut project written by code", "Claude and CapCut", "Subscriptions", "Highest"],
          nota: "The agent reads every accumulated rule and builds the full project. I only add the final touch.",
          tecnico: [
            "Claude Code runs as an agent: it reads the CLAUDE.md and the style rules, one per piece of feedback received.",
            "faster-whisper transcribes word by word and OpenCV watches the mouth to drop the off-camera director's voice.",
            "The agent writes a Python script that generates the CapCut project (JSON) with keyframes, easing and sounds.",
            "Graphics come from code: 3D with headless Blender and person cut-outs with rembg.",
            "Two automated audits (face and rules) check everything before it opens in CapCut.",
          ],
        },
        local: {
          nombre: "Local mode",
          lema: "Riaño Studio · Ollama + Qwen 2.5 7B",
          valores: ["Small model on the GPU", "Custom render engine (Python + FFmpeg)", "None", "$0", "Lower, but fully autonomous"],
          nota: "A 7B model can't edit well on its own. So it only fills a JSON plan with a fixed schema, and the rules and validator do the rest. It runs offline, in a desktop app with one-click install.",
          tecnico: [
            "faster-whisper transcribes on the GPU, word by word with timestamps.",
            "Computer vision (OpenCV): moving mouth plus voice tells who is speaking; the best take wins by score.",
            "Ollama runs Qwen 2.5 7B on the GPU and returns a JSON plan forced by a schema (structured output).",
            "Python guardrails fix or drop anything invented: captions never said, emojis outside a closed list.",
            "Custom render engine in Python + FFmpeg: easing, layers and a mix at −13 LUFS, with two audits at the end.",
          ],
        },
      },
      linea: {
        titulo: "Every layer has a reason",
        ayuda: "Tap or hover any block to see the rule that put it there.",
        ahora: "Rule",
        carriles: { corte: "Cut", escenas: "Scenes", graficos: "Graphics", textos: "Captions", sonidos: "Sounds", musica: "Music" },
      },
      pipeline: {
        titulo: "From raw footage to final video",
        pasos: [
          { nombre: "Transcribe", corto: "Whisper, word by word", detalle: "Transcribes by voice islands so no word gets stretched and every cut lands on real silence." },
          { nombre: "Pick takes", corto: "The best one, not the last", detalle: "Detects the off-camera director's voice (voice with no moving mouth), drops rehearsals and picks the best take by score. Matches my manual cut within ±0.2 s." },
          { nombre: "Plan", corto: "The LLM writes a JSON plan", detalle: "The model turns the script into a plan of scenes, captions, emojis and sounds, always inside a fixed schema." },
          { nombre: "Validate", corto: "Rules that never break", detalle: "Never cover the face, a closed emoji list, and \"always\" and \"never\" rules learned from every round of feedback. Each correction became a rule and an automated check." },
          { nombre: "Render", corto: "Custom engine, all code", detalle: "Easing curves, shadows, 3D with Blender, person cut-outs with rembg and audio leveled to −13 LUFS. Out comes an .mp4 ready to publish." },
        ],
      },
    },
    riano: {
      titulo: "Take a look inside",
      bajada: "Real screenshots of the app. The coffee shop and the company behind the invoices are invented.",
      vistas: [
        { id: "resumen", nombre: "Your company", texto: "Upload an Excel file with your sales and in seconds you see how much you sold, how much you earned and what is about to run out.", alt: "Overview screen with sales, gross profit, margin and a monthly chart" },
        { id: "facturas", nombre: "Invoices", texto: "It compares every invoice with what was ordered and what arrived. If something doesn't match, it says what and how much money is at stake.", alt: "List of invoices with problems: duplicates, wrong taxes and the money at risk" },
        { id: "copiloto", nombre: "Copilot", texto: "Ask in your own words. It looks in the data, answers and lets you see the steps it took.", alt: "Chat where the copilot answers which products may run out" },
        { id: "contratos", nombre: "Contracts", texto: "Upload a contract as a PDF and ask about it. It cites the clause, and if the answer isn't there, it says so.", alt: "Question about ending a lease, answered with the cited clause" },
      ],
      cifras: [
        { valor: 51, prefijo: "", sufijo: "/51", texto: "errors planted in 302 test invoices, all of them caught" },
        { valor: 17, prefijo: "", sufijo: "/17", texto: "copilot tests passed, 4 of them about safety" },
        { valor: 42, prefijo: "", sufijo: "%", texto: "less error forecasting sales than repeating last week" },
        { valor: 0, prefijo: "$", sufijo: "", texto: "per question: the model runs on the computer itself" },
      ],
      como: {
        titulo: "How I keep the AI from making things up",
        puntos: [
          { nombre: "The AI doesn't do the math", texto: "Figures come from SQL and code. The model understands the question, picks the tool and writes the answer." },
          { nombre: "Every number is checked", texto: "A verifier confirms the figure exists in the data. If it doesn't, the answer is redone or shown with a warning." },
          { nombre: "A person approves", texto: "It drafts purchase orders but never approves, pays or deletes. The server enforces limits by role." },
          { nombre: "Documents can't give orders", texto: "I hid fake instructions in 12 invoices to trick it. At first 3 got through. I closed that gap and now none of them do." },
        ],
      },
      nota: "Results measured on test data. The app is installed on the user's computer, which is why it's shown here in screenshots. If you'd like to see it live, message me.",
    },
    sobreMi: {
      titulo: "About",
      texto: [
        "I'm a Multimedia Engineer from Universidad de San Buenaventura, with 4+ years in video production, digital content and performance creative.",
        "I've led teams of filmmakers, coordinated production studios and built campaigns for brands that need to sell, not just look good. Along the way I started building my own AI tools to automate editing, and a video that used to take me 3 hours now takes one.",
        "Now I'm bringing that experience to AI engineering. I build systems that process information, generate content and automate tasks, with the eye of someone who knows the final product.",
      ],
      cifras: [
        { valor: 3, prefijo: "", sufijo: "×", decimales: 0, texto: "faster editing per video with my AI system" },
        { valor: 8, prefijo: "", sufijo: "", decimales: 0, texto: "videos a day with my system, revisions included" },
        { valor: 9, prefijo: "", sufijo: "K+", decimales: 0, texto: "lines of Python in video automation" },
        { valor: 5, prefijo: "$", sufijo: "M+", decimales: 0, texto: "USD in sales across the ecosystem where I led production" },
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
    whatsapp: {
      boton: "Message me",
      mensaje: "Hi Camilo, I saw your AI Engineer portfolio and would like to talk.",
    },
    contacto: {
      titulo: "Let's talk",
      texto: "I'm looking for my first AI Engineer role. If you have a project or an opening, reach out.",
    },
  },
};

export type Textos = (typeof CONTENIDO)["es"];
