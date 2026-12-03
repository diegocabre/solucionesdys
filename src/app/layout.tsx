import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import ChatFlotante from "@/components/ChatFlotante";
import Analytics from "@/components/Analytics";
import StructuredData from "@/components/StructuredData";
import AttributionTracker from "@/components/AttributionTracker";
import { SITE_URL, SITE_NAME } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
// Fuente de titulares (h1–h3), elegida en la fase 0 del rediseño (docs/rediseno-plan.md). Es variable.
const titulares = Familjen_Grotesk({ subsets: ["latin"], variable: "--font-titulares" });

// Título y descripción de la portada; también son el respaldo de páginas sin metadata propia.
const title = "Soluciones DyS: soluciones digitales para pymes en Puerto Varas";
const description =
  "Desde Puerto Varas hacemos sitios web, Mesonero para restaurantes, reservas directas para cabañas y agentes con IA para pymes de la Región de Los Lagos.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s | ${SITE_NAME}`,
  },
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "es_CL",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: SITE_NAME,
      },
    ],
  },
  // Sin title ni description: las páginas los heredaban todas. X usa los de Open Graph de cada página.
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
  // Íconos del kit de marca (dys-brand-kit/favicon), servidos desde public/.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${titulares.variable} scroll-smooth`}>
      <body className="antialiased min-h-screen flex flex-col">
        <StructuredData />
        <Navbar />
        {/* Compensa la barra fija (h-20 + borde) para que no tape el inicio de cada página. */}
        <main className="grow pt-20">
          {children}
        </main>
        <Footer />
        <ChatFlotante />
        <CookieConsent />
        <Analytics />
        <AttributionTracker />
      </body>
    </html>
  );
}
