import type { Metadata } from "next";
import { Geist_Mono, Instrument_Serif, Inter_Tight } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import ScrollSuave from "@/components/ScrollSuave";

// Dos tipografías, como en las marcas de lujo:
// - Inter Tight: sans moderna y compacta para el texto.
// - Instrument Serif (itálica): serif editorial para los acentos ("AI Engineer").
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Título y descripción que ven Google y LinkedIn al compartir el link.
export const metadata: Metadata = {
  title: "Camilo Riaño | AI Engineer",
  description: "AI Engineer, Generative AI & Multimedia. Agentes, RAG y flujos de imagen, video y audio con IA.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${interTight.variable} ${instrumentSerif.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ScrollSuave />
        {children}
      </body>
    </html>
  );
}
