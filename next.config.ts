import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const securityHeaders = [
  // Evita que el sitio sea embebido en un iframe ajeno (protección contra clickjacking)
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Evita que el navegador intente "adivinar" tipos MIME (protección XSS/mime-sniffing)
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Limita cuánta información de la URL de origen se envía al navegar a otros sitios
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Desactiva APIs sensibles del navegador que este sitio no usa
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // Fuerza HTTPS en visitas futuras (una vez desplegado con certificado válido)
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  // CSP en modo Report-Only: el navegador solo avisa en consola, no bloquea. Cuando no haya
  // avisos en producción, cambiar la clave a "Content-Security-Policy" para que se aplique.
  { key: "Content-Security-Policy-Report-Only", value: contentSecurityPolicy() },
  // Destino de report-to (Reporting API); report-uri queda para Firefox y Safari.
  { key: "Reporting-Endpoints", value: 'csp-endpoint="/api/csp-report"' },
];

// 'unsafe-inline' en scripts: Next.js, el JSON-LD y el arranque de Clarity usan scripts
// en línea y el sitio no usa nonces. 'unsafe-eval' solo en desarrollo (recarga en caliente).
function contentSecurityPolicy(): string {
  const dev = process.env.NODE_ENV !== "production";
  // La Vercel Toolbar (comentarios) solo se inyecta en los deploys de preview; producción no la permite.
  const preview = process.env.VERCEL_ENV === "preview";
  const toolbar = {
    script: preview ? " https://vercel.live" : "",
    style: preview ? " https://vercel.live https://fonts.googleapis.com" : "",
    font: preview ? " https://vercel.live https://assets.vercel.com https://fonts.gstatic.com" : "",
    img: preview ? " https://vercel.live https://vercel.com" : "",
    connect: preview ? " https://vercel.live wss://ws-us3.pusher.com" : "",
    frame: preview ? " https://vercel.live" : "",
  };
  // Chat de agendamiento: el navegador llama directo al webhook de n8n.
  let chat = "";
  try {
    chat = ` ${new URL(process.env.NEXT_PUBLIC_CHAT_WEBHOOK_URL ?? "").origin}`;
  } catch {}
  return [
    "default-src 'self'",
    // Turnstile (formulario de contacto) y Microsoft Clarity (solo con cookies aceptadas):
    // www.clarity.ms/tag/<id> carga el script real desde scripts.clarity.ms.
    `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""} https://challenges.cloudflare.com https://www.clarity.ms https://scripts.clarity.ms${toolbar.script}`,
    `style-src 'self' 'unsafe-inline'${toolbar.style}`,
    // Fuentes de next/font/google se sirven desde el propio sitio.
    `font-src 'self' data:${toolbar.font}`,
    // next/image se sirve desde /_next/image (self). Clarity envía su píxel a c.clarity.ms y c.bing.com.
    `img-src 'self' data: blob: https://c.clarity.ms https://c.bing.com${toolbar.img}`,
    // Respaldo de farmacias desde el navegador (MINSAL), Turnstile y Clarity. Clarity reparte
    // la recolección entre subdominios de una letra (a.clarity.ms, k.clarity.ms…), por eso
    // *.clarity.ms es el valor que documenta Microsoft; se limita a connect-src.
    `connect-src 'self' https://midas.minsal.cl https://challenges.cloudflare.com https://*.clarity.ms${chat}${toolbar.connect}`,
    // Mapa de farmacias (OpenStreetMap), Turnstile y embeds propios (demo 3D).
    `frame-src 'self' https://challenges.cloudflare.com https://www.openstreetmap.org${toolbar.frame}`,
    "frame-ancestors 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "report-uri /api/csp-report",
    "report-to csp-endpoint",
  ].join("; ");
}

const nextConfig: NextConfig = {
  // AVIF pesa menos que WebP en las capturas del carrusel (LCP en móvil); WebP queda de respaldo.
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      {
        // Artículo de precios retirado del blog: quien llegue desde Google va a la guía más cercana.
        source: "/blog/diseno-web-puerto-varas-cuanto-cuesta",
        destination: "/blog/landing-page-vs-sitio-corporativo-vs-tienda-online",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

// Artículos del blog en content/blog/*.mdx. Los plugins van como texto para que
// funcionen con Turbopack: frontmatter YAML (se lee aparte en src/lib/blog.ts) y
// tablas estilo GitHub.
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-frontmatter", "remark-gfm"],
  },
});

export default withMDX(nextConfig);
