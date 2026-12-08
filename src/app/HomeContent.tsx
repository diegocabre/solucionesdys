import Link from 'next/link';
import AgentesIATeaser from '@/components/AgentesIATeaser';
import Button from '@/components/Button';
import FeaturedCase from '@/components/FeaturedCase';
import ProductChooser from '@/components/ProductChooser';
import RutaDysTeaser from '@/components/RutaDysTeaser';
import SitiosReales from '@/components/SitiosReales';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { PARTNER_PROJECTS } from '@/lib/partners';
import { AREA_SERVED, BUSINESS } from '@/lib/site';
import type { ReactNode } from 'react';

// "A, B, C y D"
const enumerar = (items: readonly string[]) => items.join(', ').replace(/, ([^,]*)$/, ' y $1');

// Respaldo del llamado final: solo hechos confirmados; comunas y clientes salen de sus fuentes únicas.
const RESPALDO = [
  'Hablas directo con quien diseña y programa tu sitio.',
  `Nos juntamos en persona en ${enumerar(AREA_SERVED)}.`,
  `Sitios reales para ${enumerar(PARTNER_PROJECTS.map((p) => p.name))}.`,
];

// Líneas de producto: cada una resume su página y enlaza a ella, sin repetir su contenido.
const LINEAS = [
  {
    title: 'Sitios web a medida',
    description: 'Landing pages, sitios corporativos y tiendas online hechos a medida, con soporte después de la entrega.',
    href: '/webs',
    enlace: 'Ver diseño web',
  },
  {
    title: 'Mesonero para restaurantes',
    description: 'Tus clientes llaman al mesonero, piden la cuenta y ven la carta desde el celular, con un tag NFC o un QR en la mesa.',
    href: '/restaurantes',
    enlace: 'Ver Mesonero',
  },
  {
    title: 'Agentes con IA',
    description: 'Asistentes entrenados con la información de tu negocio que atienden en tu web o Telegram y agendan en tu calendario.',
    href: '/agentes',
    enlace: 'Ver agentes con IA',
  },
  {
    title: 'Reservas directas para cabañas',
    description: 'Tu propia página de reservas: el huésped ve fechas y precio y paga el abono con Mercado Pago, sin comisión de plataforma.',
    href: '/cabanas',
    enlace: 'Ver reservas para cabañas',
  },
];

// Opiniones reales de Google, copiadas tal cual (noviembre 2026). Sin AggregateRating: son pocas y propias.
const OPINIONES = [
  {
    texto: 'Excelente servicio y atención. Entendió exactamente lo que queríamos y lo reflejo en nuestra página web. Súper recomendado!',
    autor: 'Carolina Cosentino, Caroline Magic',
  },
  {
    texto: 'Muy buen servicio, siempre dispuestos a resolver dudas y a dar nuevas ideas. Los recomiendo',
    autor: 'Equipo de Dogtoralia Vet',
  },
];

// Home. Recibe desde page.tsx las secciones que leen datos en el servidor, como los últimos artículos del blog.
export default function HomeContent({ serverSections }: { serverSections?: ReactNode }) {
  return (
    <div className="flex flex-col bg-dys-bg">
      {/* Hero: el titular solo, en grande; el punto amarillo del logo lo cierra (único gesto animado del sitio). */}
      <section className="pt-10 pb-20 sm:pt-24 sm:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="mb-4 text-sm sm:text-base font-semibold text-dys-muted">
            Soluciones DyS · Puerto Varas
          </p>
          <h1 className="firma-punto firma-punto-entrada max-w-[28ch] text-titular-1 font-bold text-dys-text">
            Soluciones digitales para pymes de Los Lagos
          </h1>

          <div className="mt-6 sm:mt-10 lg:grid lg:grid-cols-[1fr_auto] lg:gap-8 lg:gap-12 items-start">
            <div className="space-y-6">
              <p className="max-w-[52ch] text-lg sm:text-xl text-dys-muted leading-relaxed">
                Sitios web, sistemas para restaurantes y cabañas, y agentes con IA, hechos en Puerto Varas. Hablas directo
                con quien los construye y te acompañamos después de la entrega.
              </p>
              <div className="flex flex-col sm:flex-row lg:justify-end gap-4">
                {/* Móvil: un solo CTA principal → WhatsApp con texto pre-rellenado.
                    Desktop: dos botones (formulario + WhatsApp). */}
                <Button
                  size="lg"
                  href={BUSINESS.whatsapp + "?text=Hola, quiero cotizar mi proyecto"}
                  external
                  className="whitespace-nowrap sm:hidden"
                >
                  <WhatsAppIcon className="size-5 mr-2" />
                  Cotizar por WhatsApp
                </Button>
                <div className="hidden sm:flex sm:flex-row gap-4">
                  <Button size="lg" href="/contacto" className="whitespace-nowrap">
                    Cotizar mi proyecto
                  </Button>
                  <Button size="lg" variant="outline" href={BUSINESS.whatsapp} external className="whitespace-nowrap">
                    <WhatsAppIcon className="size-5" />
                    Escribir por WhatsApp
                  </Button>
                </div>
              </div>
            </div>

            {/* Demo 3D interactiva: teléfono con Mesonero real dentro (solo lg+) */}
          </div>
          <p className="mt-8 text-dys-muted">
            <a href="#opiniones" className="underline underline-offset-4 decoration-dys-border hover:text-dys-text">
              <span aria-hidden="true" className="text-dys-accent">★★★★★</span>
              <span className="sr-only">5 de 5 estrellas en Google:</span>{' '}
              “Entendió exactamente lo que queríamos” · Caroline Magic
            </a>
          </p>
        </div>
      </section>

      <ProductChooser />

      {/* Trabajo real en vez de un carrusel: los cuatro sitios, cada uno enlazado a su web.
          En móvil es una fila que se desliza; desde lg, una grilla de 2 × 2. */}
      <section aria-labelledby="sitios-reales" className="dys-light bg-dys-bg py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="sitios-reales" className="max-w-2xl text-titular-3 font-semibold text-dys-text">
            Sitios reales hechos por nosotros. Entra y míralos funcionando.
          </h2>
          <p className="mt-3 text-dys-muted">
            <span className="hidden [@media(hover:hover)]:inline">Pasa el cursor sobre un sitio para recorrerlo entero.</span>
            <span className="[@media(hover:hover)]:hidden">Desliza la fila y cada sitio se recorre entero.</span>
          </p>

          <SitiosReales />

          <div id="opiniones" className="scroll-mt-24 mt-16">
            <h3 className="text-titular-3 font-semibold text-dys-text">Lo que dicen en Google</h3>
            <ul className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
              {OPINIONES.map((o) => (
                <li key={o.autor} className="border-t border-dys-border pt-6">
                  <figure>
                    <blockquote className="text-lg text-dys-text leading-relaxed">“{o.texto}”</blockquote>
                    <figcaption className="mt-3 text-sm text-dys-muted">{o.autor} · 5 estrellas en Google</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
            <a
              href={BUSINESS.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block font-semibold text-dys-link underline underline-offset-4 hover:text-dys-text"
            >
              Ver todas las opiniones en Google<span className="sr-only"> (abre en una pestaña nueva)</span>
            </a>
            <p className="mt-8 text-sm text-dys-muted">Hechos a medida con Next.js y React, sin plantillas ni WordPress.</p>
          </div>
        </div>
      </section>

      {/* Líneas de producto como lista tipográfica: cada fila lleva a su página. */}
      <section id="servicios" aria-labelledby="servicios-titulo" className="scroll-mt-20 py-24 bg-dys-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-12">
          <div className="space-y-5">
            <h2 id="servicios-titulo" className="text-titular-2 font-bold text-dys-text">
              Lo que hacemos
            </h2>
            <p className="max-w-md text-lg text-dys-muted leading-relaxed">
              Cuatro líneas de trabajo para pymes de Puerto Varas, la Región de Los Lagos y el resto de Chile.
            </p>
          </div>

          <ul className="border-t border-dys-border">
            {LINEAS.map((linea) => (
              <li key={linea.href} className="relative border-b border-dys-border py-8">
                <h3 className="text-titular-3 font-semibold text-dys-text">{linea.title}</h3>
                <p className="mt-3 max-w-[60ch] text-dys-muted leading-relaxed">{linea.description}</p>
                {/* after: extiende el clic a toda la fila. */}
                <Link
                  href={linea.href}
                  className="mt-4 inline-block font-semibold text-dys-link underline underline-offset-4 hover:text-dys-text after:absolute after:inset-0"
                >
                  {linea.enlace}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FeaturedCase />

      <RutaDysTeaser />

      <AgentesIATeaser />

      {serverSections}

      {/* Cierre: sin animación de entrada, para que se vea aunque no cargue el JavaScript. */}
      <section aria-labelledby="cierre-titulo" className="py-24 bg-dys-bg text-dys-text">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[7fr_5fr] gap-12 lg:gap-16 items-end">
          <div className="space-y-8">
            <h2 id="cierre-titulo" className="max-w-2xl text-titular-2 font-bold">
              ¿Hablamos sobre tu proyecto?
            </h2>
            <p className="max-w-2xl text-xl text-dys-muted">
              Cuéntanos qué necesita tu negocio y te respondemos con una propuesta clara, sin compromiso.
            </p>
            <Button size="lg" href="/contacto">
              Cotizar mi proyecto
            </Button>
          </div>

          {/* Respaldo concreto: hechos confirmados (PRODUCT.md) y casos reales de partners.ts */}
          <ul className="border-t border-dys-border text-lg text-dys-text">
            {RESPALDO.map((hecho) => (
              <li key={hecho} className="border-b border-dys-border py-4">
                {hecho}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
