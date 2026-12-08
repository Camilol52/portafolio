"use client";
// Botón flotante de WhatsApp (abajo a la derecha), con el mensaje ya escrito
// en el idioma de la página. Entra después de la animación del inicio.
import { motion } from "motion/react";
import { PERFIL, type Textos } from "@/data/contenido";
import { clic, hover } from "@/lib/sonido";

export default function BotonWhatsApp({ t }: { t: Textos }) {
  const href = `https://wa.me/${PERFIL.whatsapp}?text=${encodeURIComponent(t.whatsapp.mensaje)}`;
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      onPointerEnter={hover}
      onClick={clic}
      aria-label={`${t.whatsapp.boton} (WhatsApp)`}
      initial={{ opacity: 0, y: 40, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 2.4, ease: [0.22, 1, 0.36, 1] }}
      className="boton fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-[#25D366] py-3 pl-3 pr-3 text-sm font-semibold text-white shadow-[0_12px_35px_rgb(37_211_102/0.45)] sm:pr-5"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01Zm-7.01 15.24h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.24 8.22Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
      </svg>
      <span className="hidden sm:inline">{t.whatsapp.boton}</span>
    </motion.a>
  );
}
