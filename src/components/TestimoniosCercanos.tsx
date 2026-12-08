'use client';

// Testimonios reales de Google (noviembre 2026).
// Mismo contenido que en home: fuente única para coherencia.
const TESTIMONIOS_GOOGLE = [
  {
    texto: 'Excelente servicio y atención. Entendió exactamente lo que queríamos y lo reflejo en nuestra página web. Súper recomendado!',
    autor: 'Carolina Cosentino',
    negocio: 'Caroline Magic',
  },
  {
    texto: 'Muy buen servicio, siempre dispuestos a resolver dudas y a dar nuevas ideas. Los recomiendo',
    autor: 'Equipo de Dogtoralia Vet',
    negocio: 'Dogtoralia Vet',
  },
] as const;

interface TestimoniosCercanosProps {
  /** Máximo de testimonios a mostrar (default: 2) */
  max?: number;
}

/**
 * Variante compacta para usar cerca de CTAs/precios en páginas de servicio.
 * Muestra 1-2 testimonios + enlace a Google Maps.
 */
export default function TestimoniosCercanos({ max = 2 }: TestimoniosCercanosProps) {
  const items = TESTIMONIOS_GOOGLE.slice(0, max);
  return (
    <ul className="border-t border-dys-border pt-6 space-y-5" role="list" aria-label="Opiniones de clientes en Google">
      {items.map((t, i) => (
        <li key={i} className="border-b border-dys-border/30 pb-5 last:border-0 last:pb-0">
          <blockquote className="text-dys-text leading-relaxed">“{t.texto}”</blockquote>
          <footer className="mt-2 flex items-center gap-2 text-sm text-dys-muted">
            <span aria-hidden="true" className="text-dys-accent">★★★★★</span>
            <cite className="not-italic font-medium text-dys-text">{t.autor}</cite>
            <span aria-hidden="true">·</span>
            <span>{t.negocio}</span>
          </footer>
        </li>
      ))}
      <li className="border-0 pt-2">
        <a
          href="https://maps.google.com/?cid=4928313683893335653"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-dys-link underline underline-offset-4 hover:text-dys-text"
        >
          Ver todas las opiniones en Google
          <span aria-hidden="true">→</span>
        </a>
      </li>
    </ul>
  );
}