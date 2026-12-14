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
          codigo: "https://github.com/Camilol52/riano-studio",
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
          codigo: "https://github.com/Camilol52/p2p-copilot",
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
      app: {
        titulo: "Riaño Studio, la app de escritorio",
        bajada: "Grabación real del Modo Local en mi computador. Solo recorté las esperas mientras la IA edita.",
        video: { alt: "Recorrido en video por Riaño Studio", reproducir: "Reproducir el video", pausar: "Pausar el video" },
        vistas: [
          { id: "subir", nombre: "Subir", texto: "Sueltas los clips, cuentas de qué trata y pegas el guion si lo tienes. La IA edita y ves cada fase." },
          { id: "resultado", nombre: "Resultado", texto: "El reel sale cortado, con textos, emojis, escenas y sonidos, listo para publicar." },
          { id: "estilos", nombre: "Estilos", texto: "Once estilos armados. También puedes combinar tipografía, animación, acabado y sonidos a tu gusto." },
          { id: "comparar", nombre: "Comparar", texto: "El mismo anuncio en cuatro estilos distintos." },
          { id: "chat", nombre: "Chat", texto: "Pides un cambio con tus palabras. La app toca solo eso y vuelve a armar el video." },
          { id: "cine", nombre: "Cine", texto: "Con tomas sin voz arma una pieza cinematográfica: elige los momentos, corta con la música y aplica el color." },
          { id: "formatos", nombre: "Formatos", texto: "Las mismas tomas salen en vertical y en horizontal, con su propio encuadre." },
          { id: "biblioteca", nombre: "Biblioteca", texto: "Música libre, efectos, emojis y logos. También descarga videos desde un link." },
        ],
      },
    },
    riano: {
      titulo: "Mírala funcionar",
      bajada: "Grabación real de la app con una tienda de café inventada. Solo recorté las esperas mientras la IA responde.",
      vistas: [
        {
          id: "datos",
          nombre: "Sube tus datos",
          texto: "Descargas la plantilla de Excel, la llenas con tus ventas y la subes. En segundos toda la app habla de tu empresa.",
          puntos: ["Solo las ventas son obligatorias. Inventario, proveedores y órdenes suman más análisis.", "Si una fila tiene un error, te dice cuál es y no guarda nada hasta que la corrijas.", "Trabaja en tu moneda y se puede borrar todo con un botón."],
          alt: "Pantalla para subir el Excel de una empresa, con la plantilla y los pasos",
        },
        {
          id: "resumen",
          nombre: "Resumen",
          texto: "Cuánto vendiste, cuánto ganaste y qué está por agotarse, en una sola pantalla.",
          puntos: ["Compara cada cifra con el mismo periodo del año anterior.", "Muestra la ganancia mes a mes.", "Avisa cuántos productos se pueden agotar antes del próximo pedido."],
          alt: "Pantalla de resumen con ventas, ganancia bruta, margen y una gráfica por mes",
        },
        {
          id: "facturas",
          nombre: "Facturas",
          texto: "Sueltas la factura de un proveedor y la compara con lo que se pidió y lo que llegó. Si cobran de más, lo dice.",
          puntos: ["Lee facturas electrónicas (XML) y facturas en PDF.", "Detecta cobros dobles, precios por encima de lo pactado, cantidades que no llegaron e impuestos mal calculados.", "Suma cuánto dinero está en riesgo."],
          alt: "Pantalla para subir facturas, con los problemas encontrados en cada una",
        },
        {
          id: "planeacion",
          nombre: "Qué comprar",
          texto: "Pronostica cuánto se va a vender de cada producto y calcula cuánto pedir y a quién.",
          puntos: ["Prueba seis modelos de pronóstico y se queda con el que menos falla en cada producto.", "Tiene en cuenta lo que hay en bodega, lo ya pedido y los días de entrega.", "Crea los borradores de las órdenes de compra con un clic."],
          alt: "Gráfica de ventas con su pronóstico y la lista de compras sugeridas",
        },
        {
          id: "aprobaciones",
          nombre: "Aprobaciones",
          texto: "Las órdenes esperan a una persona. La IA las prepara, pero nunca puede aprobarlas.",
          puntos: ["Según el monto, aprueba la gerencia de la sede, el jefe de compras o la dirección financiera.", "Quien crea una orden no puede aprobarla.", "Cada decisión queda registrada con su responsable."],
          alt: "Lista de órdenes de compra con los botones de aprobar y rechazar",
        },
        {
          id: "contratos",
          nombre: "Contratos",
          texto: "Subes un contrato en PDF y le preguntas. Responde citando la cláusula exacta.",
          puntos: ["Sirve para proveedores, arriendos o servicios.", "Puedes preguntar en español por un contrato en inglés, y al revés.", "Si la respuesta no está en el documento, lo dice."],
          alt: "Pregunta sobre cómo terminar un contrato de arriendo, respondida con la cláusula citada",
        },
        {
          id: "copiloto",
          nombre: "Copiloto",
          texto: "Le preguntas con tus palabras. Busca en los datos, responde y deja ver los pasos que siguió.",
          puntos: ["Cruza ventas, inventario, facturas y contratos en una misma respuesta.", "Comprueba que cada cifra exista en los datos antes de mostrarla.", "También prepara borradores de compra si se lo pides."],
          alt: "Chat donde el copiloto responde qué productos se pueden agotar",
        },
        {
          id: "reportes",
          nombre: "Reportes",
          texto: "Seis reportes listos para tu jefe, con gráficas, en PDF o Excel.",
          puntos: ["Resumen ejecutivo, ventas y ganancias, compras, control de facturas, proveedores e inventario.", "Escoges las fechas, la sede y la categoría.", "Se calculan sin IA, así que con las mismas fechas sale siempre el mismo resultado."],
          alt: "Pantalla de reportes con las opciones, los filtros y el botón para descargar el PDF",
        },
      ],
      video: { alt: "Recorrido en video por Riaño Intelligence", reproducir: "Reproducir el video", pausar: "Pausar el video" },
      documentos: {
        titulo: "Qué documentos recibe",
        lista: [
          { vista: "datos", nombre: "Ventas", formato: "Excel o CSV", texto: "De aquí salen las ganancias, los pronósticos y los reportes." },
          { vista: "facturas", nombre: "Facturas", formato: "PDF o XML", texto: "Las revisa contra tus órdenes de compra." },
          { vista: "contratos", nombre: "Contratos", formato: "PDF", texto: "Los lee para responder con la cláusula." },
        ],
      },
      pantallas: "Pantalla por pantalla",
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
      nota: "Resultados medidos con datos de prueba. La app se instala en el computador de quien la usa, por eso aquí se muestra en video y capturas. Si quieres verla en vivo, escríbeme.",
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
      usado: "Aplicado en",
      principal: {
        nombre: "IA aplicada",
        frase: "Conecto modelos de lenguaje con datos y herramientas reales, y mido si responden bien.",
        areas: [
          { nombre: "Modelos y agentes", items: ["APIs de LLM (Claude, OpenAI)", "Modelos locales (Ollama, Qwen)", "Agentes con herramientas", "Prompt engineering", "Salidas estructuradas (JSON Schema)"] },
          { nombre: "RAG y búsqueda", items: ["Embeddings (bge-m3)", "Búsqueda híbrida", "pgvector", "Respuestas con fuente"] },
          { nombre: "Calidad y seguridad", items: ["Evaluaciones (evals)", "Guardrails", "Verificación de cifras", "Aprobación humana"] },
          { nombre: "Voz, imagen y video", items: ["Transcripción (Whisper)", "Segmentación (SAM, rembg)", "Voz con IA (ElevenLabs)", "Video generativo (Kling, Veo, Higgsfield)"] },
        ],
        usos: [
          { texto: "Riaño Intelligence", href: "#riano-intelligence" },
          { texto: "Edición automatizada", href: "#edicion-automatizada" },
        ],
      },
      grupos: [
        {
          icono: "datos",
          nombre: "Backend y datos",
          frase: "La base que hace confiable a la IA.",
          items: ["Python", "FastAPI", "SQL y PostgreSQL", "pandas", "Pronóstico de demanda", "Lectura de PDF, XML y Excel", "Pruebas con pytest"],
        },
        {
          icono: "codigo",
          nombre: "Frontend y despliegue",
          frase: "Interfaces claras para que cualquiera use la herramienta.",
          items: ["TypeScript", "React / Next.js", "HTML, CSS y JavaScript", "Tailwind CSS", "Shaders WebGL", "Diseño UX/UI (Figma)", "Git y GitHub", "Vercel"],
        },
        {
          icono: "video",
          nombre: "Video, imagen y 3D",
          frase: "Producción completa, a mano o automatizada por código.",
          items: ["Automatización con FFmpeg", "OpenCV", "Edición (Premiere Pro)", "Motion graphics (After Effects)", "Color grading (DaVinci Resolve)", "Animación 3D (Blender)", "4K, HDR y códecs", "Iluminación y multicámara"],
        },
        {
          icono: "equipo",
          nombre: "Audio, producto y equipo",
          frase: "Criterio creativo y de negocio para construir lo que sirve.",
          items: ["Liderazgo de equipos creativos", "Performance creative y hooks", "Storytelling", "Audio y mezcla (Audition)", "Producción de podcast", "Inglés B2"],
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
          codigo: "https://github.com/Camilol52/riano-studio",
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
          codigo: "https://github.com/Camilol52/p2p-copilot",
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
      app: {
        titulo: "Riaño Studio, the desktop app",
        bajada: "A real recording of Local Mode on my computer, with the interface in Spanish. I only cut the waits while the AI edits.",
        video: { alt: "Video tour of Riaño Studio", reproducir: "Play the video", pausar: "Pause the video" },
        vistas: [
          { id: "subir", nombre: "Upload", texto: "Drop the clips, say what they're about and paste the script if you have one. The AI edits and shows every stage." },
          { id: "resultado", nombre: "Result", texto: "The reel comes out cut, with captions, emojis, scenes and sounds, ready to publish." },
          { id: "estilos", nombre: "Styles", texto: "Eleven ready-made styles. You can also mix typeface, animation, finish and sounds your own way." },
          { id: "comparar", nombre: "Compare", texto: "The same ad in four different styles." },
          { id: "chat", nombre: "Chat", texto: "Ask for a change in your own words. The app touches only that and rebuilds the video." },
          { id: "cine", nombre: "Cinema", texto: "With footage that has no speech it builds a cinematic piece: picks the moments, cuts to the music and grades the color." },
          { id: "formatos", nombre: "Formats", texto: "The same shots come out vertical and horizontal, each with its own framing." },
          { id: "biblioteca", nombre: "Library", texto: "Free music, effects, emojis and logos. It also downloads videos from a link." },
        ],
      },
    },
    riano: {
      titulo: "See it in action",
      bajada: "A real recording of the app with an invented coffee shop. I only cut the waits while the AI answers.",
      vistas: [
        {
          id: "datos",
          nombre: "Upload your data",
          texto: "Download the Excel template, fill it with your sales and upload it. In seconds the whole app is about your company.",
          puntos: ["Only sales are required. Inventory, suppliers and orders add more analysis.", "If a row has an error, it tells you which one and saves nothing until you fix it.", "It works in your currency and everything can be deleted with one button."],
          alt: "Screen to upload a company's Excel file, with the template and the steps",
        },
        {
          id: "resumen",
          nombre: "Overview",
          texto: "How much you sold, how much you earned and what is about to run out, on one screen.",
          puntos: ["Compares every figure with the same period last year.", "Shows profit month by month.", "Tells you how many products may run out before the next order arrives."],
          alt: "Overview screen with sales, gross profit, margin and a monthly chart",
        },
        {
          id: "facturas",
          nombre: "Invoices",
          texto: "Drop a supplier's invoice and it is compared with what was ordered and what arrived. If they overcharge, it says so.",
          puntos: ["Reads electronic invoices (XML) and PDF invoices.", "Catches double charges, prices above the agreed ones, quantities that never arrived and wrong taxes.", "Adds up how much money is at risk."],
          alt: "Screen to upload invoices, with the problems found in each one",
        },
        {
          id: "planeacion",
          nombre: "What to buy",
          texto: "It forecasts how much of each product will sell, then works out how much to order and from whom.",
          puntos: ["Tests six forecasting models and keeps the one that misses least for each product.", "Takes into account stock, open orders and delivery times.", "Creates the draft purchase orders with one click."],
          alt: "Sales chart with its forecast and the list of suggested purchases",
        },
        {
          id: "aprobaciones",
          nombre: "Approvals",
          texto: "Orders wait for a person. The AI prepares them but can never approve them.",
          puntos: ["Depending on the amount, the site manager, the head of procurement or the CFO approves.", "Whoever creates an order can't approve it.", "Every decision is logged with the person responsible."],
          alt: "List of purchase orders with approve and reject buttons",
        },
        {
          id: "contratos",
          nombre: "Contracts",
          texto: "Upload a contract as a PDF and ask about it. It answers citing the exact clause.",
          puntos: ["Works for suppliers, leases or services.", "You can ask in English about a contract in Spanish, and the other way around.", "If the answer isn't in the document, it says so."],
          alt: "Question about ending a lease, answered with the cited clause",
        },
        {
          id: "copiloto",
          nombre: "Copilot",
          texto: "Ask in your own words. It looks in the data, answers and lets you see the steps it took.",
          puntos: ["Combines sales, stock, invoices and contracts in one answer.", "Checks that every figure exists in the data before showing it.", "It also drafts purchase orders if you ask."],
          alt: "Chat where the copilot answers which products may run out",
        },
        {
          id: "reportes",
          nombre: "Reports",
          texto: "Six reports ready for your boss, with charts, in PDF or Excel.",
          puntos: ["Executive summary, sales and profit, purchases, invoice control, suppliers and stock.", "You choose the dates, the site and the category.", "They are computed without AI, so the same dates always give the same result."],
          alt: "Reports screen with the options, the filters and the button to download the PDF",
        },
      ],
      video: { alt: "Video tour of Riaño Intelligence", reproducir: "Play the video", pausar: "Pause the video" },
      documentos: {
        titulo: "What documents it takes",
        lista: [
          { vista: "datos", nombre: "Sales", formato: "Excel or CSV", texto: "Profit, forecasts and reports come from here." },
          { vista: "facturas", nombre: "Invoices", formato: "PDF or XML", texto: "It checks them against your purchase orders." },
          { vista: "contratos", nombre: "Contracts", formato: "PDF", texto: "It reads them to answer with the exact clause." },
        ],
      },
      pantallas: "Screen by screen",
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
      nota: "Results measured on test data. The app is installed on the user's computer, which is why it's shown here in video and screenshots. If you'd like to see it live, message me.",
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
      usado: "Applied in",
      principal: {
        nombre: "Applied AI",
        frase: "I connect language models to real data and tools, and measure whether they answer well.",
        areas: [
          { nombre: "Models and agents", items: ["LLM APIs (Claude, OpenAI)", "Local models (Ollama, Qwen)", "Tool-calling agents", "Prompt engineering", "Structured outputs (JSON Schema)"] },
          { nombre: "RAG and search", items: ["Embeddings (bge-m3)", "Hybrid search", "pgvector", "Answers with sources"] },
          { nombre: "Quality and safety", items: ["Evals", "Guardrails", "Number verification", "Human approval"] },
          { nombre: "Voice, image and video", items: ["Transcription (Whisper)", "Segmentation (SAM, rembg)", "AI voice (ElevenLabs)", "Generative video (Kling, Veo, Higgsfield)"] },
        ],
        usos: [
          { texto: "Riaño Intelligence", href: "#riano-intelligence" },
          { texto: "Automated editing", href: "#edicion-automatizada" },
        ],
      },
      grupos: [
        {
          icono: "datos",
          nombre: "Backend and data",
          frase: "The foundation that makes AI reliable.",
          items: ["Python", "FastAPI", "SQL and PostgreSQL", "pandas", "Demand forecasting", "PDF, XML and Excel parsing", "Testing with pytest"],
        },
        {
          icono: "codigo",
          nombre: "Frontend and deployment",
          frase: "Clear interfaces, so anyone can use the tool.",
          items: ["TypeScript", "React / Next.js", "HTML, CSS and JavaScript", "Tailwind CSS", "WebGL shaders", "UX/UI design (Figma)", "Git and GitHub", "Vercel"],
        },
        {
          icono: "video",
          nombre: "Video, image and 3D",
          frase: "Full production, by hand or automated with code.",
          items: ["FFmpeg automation", "OpenCV", "Editing (Premiere Pro)", "Motion graphics (After Effects)", "Color grading (DaVinci Resolve)", "3D animation (Blender)", "4K, HDR and codecs", "Lighting and multicam"],
        },
        {
          icono: "equipo",
          nombre: "Audio, product and team",
          frase: "Creative and business judgment to build what is useful.",
          items: ["Leading creative teams", "Performance creative and hooks", "Storytelling", "Audio and mixing (Audition)", "Podcast production", "English B2"],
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
