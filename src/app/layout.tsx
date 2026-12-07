import type { Metadata } from "next";
import {
  Archivo,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Syne,
} from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

const syne = Syne({
  variable: "--font-brand",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Hemanathan A S — Full Stack Developer (MERN Stack & AI)",
  description:
    "Full Stack Developer specializing in the MERN Stack, TypeScript, React 19, Next.js 16, Python/FastAPI, and multi-LLM workflows across scalable AI-powered EdTech, talent-assessment, and ERP SaaS platforms.",
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem("color-scheme");
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (meta && (saved === "light" || saved === "dark")) {
      meta.setAttribute("content", saved);
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivo.variable} ${syne.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans selection:bg-amber-300/60 selection:text-stone-950">
        {children}
      </body>
    </html>
  );
}
