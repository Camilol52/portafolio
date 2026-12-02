import type { Metadata } from "next";
import { Geist_Mono, Inter_Tight, Unbounded } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import ScrollSuave from "@/components/ScrollSuave";

// Dos tipografías:
// - Unbounded: "display" ancha y contundente, de alto impacto, para el cargo,
//   los títulos y los números. Es variable: se puede usar de 200 a 900 de grosor.
// - Inter Tight: sans moderna y compacta para el texto.
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Título y descripción que ven Google y LinkedIn al compartir el link.
export const metadata: Metadata = {
  title: "Camilo Riaño | AI Engineer",
  description: "AI Engineer. Automatización de procesos, agentes, RAG y aplicaciones con modelos de lenguaje.",
  // Open Graph: lo que leen LinkedIn, WhatsApp y otras redes para la vista previa del link.
  // La imagen sale de src/app/opengraph-image.png (convención de Next.js).
  metadataBase: new URL("https://ing-camilo.vercel.app"),
  openGraph: {
    title: "Camilo Riaño | AI Engineer · Ingeniero Multimedia",
    description:
      "AI Automation & LLM Applications. Ingeniero Multimedia que construye soluciones con Python, agentes, RAG y automatización de procesos.",
    url: "https://ing-camilo.vercel.app/es",
    siteName: "Camilo Riaño",
    locale: "es_CO",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${interTight.variable} ${unbounded.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ScrollSuave />
        {children}
      </body>
    </html>
  );
}
