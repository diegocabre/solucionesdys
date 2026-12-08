import Button from '@/components/Button';
import Link from 'next/link';
import type { Metadata } from 'next';
import CasosDeExito from '@/components/CasosDeExito';
import ZonaAtencion from '@/components/ZonaAtencion';
import JsonLd from '@/components/JsonLd';
import Cotizador from '@/components/Cotizador';
import FaqSection from '@/components/FaqSection';
import { ServiceJsonLd } from '@/components/StructuredData';
import { getTestimoniosPublicados } from '@/lib/casos';
import { PRECIO_DESDE, SITE_URL } from '@/lib/site';
import TestimoniosCercanos from '@/components/TestimoniosCercanos';

const description =
  "Diseño de sitios web, landing pages y tiendas online en Puerto Varas: rápidos en el celular, preparados para Google y con soporte después de la entrega.";

export const metadata: Metadata = {
  title: "Diseño web en Puerto Varas: sitios a medida para pymes",
  description,
  alternates: { canonical: "/webs" },
  openGraph: {
    title: "Diseño web en Puerto Varas: sitios a medida para pymes | Soluciones DyS",
    description,
    url: "/webs",
    siteName: "Soluciones DyS",
    locale: "es_CL",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Soluciones DyS" }],
  }
};

export default function WebsPage() {
  // Lo que gana el negocio: beneficios concretos, sin íconos de relleno.
  const beneficios = [
    {
      title: "Carga rápida en el celular",
      description: "Si tu sitio demora, la visita se va a la competencia. Optimizamos cada imagen y cada línea de código.",
    },
    {
      title: "Se ve bien en cualquier pantalla",
      description: "La mayoría de tus clientes te encontrará desde el celular.",
    },
    {
      title: "Aparecer en Google",
      description: "Preparado para que te encuentren quienes buscan lo que ofreces en tu zona.",
    },
    {
      title: "Más consultas",
      description: "Botones de WhatsApp y formularios a la vista para que contactarte sea fácil.",
    },
  ];

  const webServices = [
    {
      title: "Landing pages",
      description: "Páginas de un solo scroll diseñadas específicamente para convertir visitas en clientes potenciales. Perfectas para promocionar un servicio o campaña en redes sociales.",
    },
    {
      title: "Sitios corporativos",
      description: "Sitios profesionales multipáginas para constructoras, talleres, oficinas y comercios que desean transmitir confianza y establecer una sólida presencia de marca.",
    },
    {
      title: "Tiendas online y catálogos",
      description: "Tiendas virtuales completas con carrito de compras, catálogos enlazados a bases de datos y pasarela de pagos integrada para vender tus productos online sin esfuerzo.",
    },
  ];

  // El proceso sí es una secuencia: aquí los números tienen sentido.
  const processSteps = [
    {
      title: "Planificación",
      desc: "Analizamos tu negocio y definimos el mapa del sitio junto con los objetivos clave de conversión.",
    },
    {
      title: "Diseño",
      desc: "Creamos la maqueta visual alineada a los colores e identidad corporativa de tu marca.",
    },
    {
      title: "Desarrollo",
      desc: "Construimos tu sitio para que cargue rápido en cualquier celular y Google lo entienda desde el primer día.",
    },
    {
      title: "Lanzamiento",
      desc: "Realizamos pruebas de usabilidad, conectamos tu dominio y publicamos tu sitio.",
    },
  ];

  // Qué trae cada sitio, con lo que ya publicamos en las preguntas frecuentes.
  const incluye = [
    "Diseño adaptado al celular y a cualquier pantalla",
    "SEO base: títulos, descripciones y datos estructurados",
    "Botón de WhatsApp y formulario de contacto",
    "Conexión de tu dominio y publicación",
  ];

  // Guías del blog que ayudan a decidir antes de cotizar.
  const guias = [
    { href: "/blog/landing-page-vs-sitio-corporativo-vs-tienda-online", title: "Landing page, sitio corporativo o tienda online: cuál necesita tu negocio" },
    { href: "/blog/aparecer-en-google-maps-puerto-varas", title: "Cómo aparecer en Google Maps y Google en Puerto Varas" },
  ];

  // AggregateRating solo con reseñas reales publicadas que tengan calificación.
  const calificaciones = getTestimoniosPublicados()
    .map((c) => c.testimonio.calificacion)
    .filter((n): n is number => typeof n === 'number');
  const ratingJsonLd =
    calificaciones.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'ProfessionalService',
          '@id': `${SITE_URL}/#business`,
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: (calificaciones.reduce((a, b) => a + b, 0) / calificaciones.length).toFixed(1),
            reviewCount: calificaciones.length,
            bestRating: 5,
          },
        }
      : null;

  return (
    <div className="flex flex-col bg-dys-bg">
      {ratingJsonLd && <JsonLd data={ratingJsonLd} />}
      <ServiceJsonLd name="Diseño web en Puerto Varas" description={description} path="/webs" />

      {/* Hero: el titular solo, cerrado con el punto del logo, como en la home. */}
      <section className="pt-16 pb-20 sm:pt-24 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="firma-punto max-w-[14ch] text-titular-1 font-bold text-dys-text">
            Diseño web en Puerto Varas
          </h1>
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-[7fr_5fr] gap-8 lg:gap-12 items-end">
            <p className="max-w-[56ch] text-lg sm:text-xl text-dys-muted leading-relaxed">
              Diseñamos y programamos sitios web a medida para pymes de Puerto Varas y la Región de Los Lagos: cargan
              rápido en el celular, Google los entiende desde el primer día y es fácil escribirte por WhatsApp.
            </p>
            <div className="lg:flex lg:justify-end">
              <Button size="lg" href="/contacto">
                Cotizar mi sitio
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Beneficios en lista de dos columnas con divisores */}
      <section aria-labelledby="beneficios" className="dys-light bg-dys-bg py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-12">
          <h2 id="beneficios" className="text-titular-2 font-bold text-dys-text">
            Lo que gana tu negocio
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 border-t border-dys-border">
            {beneficios.map((b) => (
              <li key={b.title} className="border-b border-dys-border py-6">
                <h3 className="text-xl font-semibold text-dys-text">{b.title}</h3>
                <p className="mt-2 text-dys-muted leading-relaxed">{b.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tipos de sitio: misma lista tipográfica que en la home */}
      <section aria-labelledby="tipos-de-sitio" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-12">
          <div className="space-y-5">
            <h2 id="tipos-de-sitio" className="text-titular-2 font-bold text-dys-text">
              ¿Qué tipo de sitio web necesitas?
            </h2>
            <p className="max-w-md text-lg text-dys-muted leading-relaxed">
              Elige la estructura que mejor calza con lo que quieres lograr.
            </p>
            <p className="text-lg text-dys-text">
              Desde <strong className="font-semibold">{PRECIO_DESDE}</strong> por una página estática.
            </p>
          </div>

          <ul className="border-t border-dys-border">
            {webServices.map((service) => (
              <li key={service.title} className="border-b border-dys-border py-8">
                <h3 className="text-titular-3 font-semibold text-dys-text">{service.title}</h3>
                <p className="mt-3 max-w-[60ch] text-dys-muted leading-relaxed">{service.description}</p>
                <Link
                  href="/contacto"
                  className="mt-4 inline-block font-semibold text-dys-link underline underline-offset-4 hover:text-dys-text"
                >
                  Cotizar {service.title.toLowerCase()}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CasosDeExito />

      {/* Proceso: una secuencia real, por eso va numerada */}
      <section aria-labelledby="proceso" className="dys-light bg-dys-bg py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-4">
            <h2 id="proceso" className="text-titular-2 font-bold text-dys-text">
              Cómo trabajamos
            </h2>
            <p className="text-lg text-dys-muted leading-relaxed">
              De la idea a la pantalla, en cuatro pasos y hablando siempre con quien construye tu sitio.
            </p>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 border-t border-dys-border">
            {processSteps.map((step, idx) => (
              <li key={step.title} className="border-b border-dys-border lg:border-b-0 py-8">
                <span className="block font-display text-titular-2 font-bold text-dys-muted" aria-hidden="true">
                  {idx + 1}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-dys-text">{step.title}</h3>
                <p className="mt-2 text-dys-muted leading-relaxed">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Qué incluye, tecnología y postventa: lista con divisores, como el resto de la página */}
      <section aria-labelledby="que-incluye" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-12">
          <h2 id="que-incluye" className="text-titular-2 font-bold text-dys-text">
            Qué incluye tu sitio
          </h2>
          <div>
            <ul className="border-t border-dys-border">
              {incluye.map((item) => (
                <li key={item} className="border-b border-dys-border py-4 text-lg text-dys-text">
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-10 border-t border-dys-border">
              <div className="border-b border-dys-border py-6">
                <h3 className="text-xl font-semibold text-dys-text">Tecnología</h3>
                <p className="mt-2 text-dys-muted leading-relaxed">
                  Hecho a medida con Next.js y React, sin plantillas ni WordPress. Así carga más rápido, es más seguro y
                  es más fácil de posicionar en Google.
                </p>
              </div>
              <div className="border-b border-dys-border py-6">
                <h3 className="text-xl font-semibold text-dys-text">Después de la entrega</h3>
                <p className="mt-2 text-dys-muted leading-relaxed">
                  Tu sitio queda con actualizaciones, respaldos y soporte. Si necesitas un cambio, hablas directo con
                  quien lo construyó.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Cotizador />

      <FaqSection />

      {/* Prueba social junto al cotizador: 2 testimonios reales + enlace a Google */}
      <section aria-labelledby="testimonios-webs" className="dys-light bg-dys-bg py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="testimonios-webs" className="sr-only">Opiniones de clientes</h2>
          <TestimoniosCercanos max={2} />
        </div>
      </section>

      {/* Guías del blog para decidir qué sitio conviene y cómo aparecer en Google */}
      <section aria-labelledby="guias" className="dys-light bg-dys-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-12">
          <h2 id="guias" className="text-titular-2 font-bold text-dys-text">
            Antes de cotizar, lee esto
          </h2>
          <ul className="border-t border-dys-border">
            {guias.map((g) => (
              <li key={g.href} className="border-b border-dys-border py-6">
                <Link href={g.href} className="text-lg font-semibold text-dys-link underline underline-offset-4 hover:text-dys-text">
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ZonaAtencion />
    </div>
  );
}
