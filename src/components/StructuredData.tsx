import JsonLd from "@/components/JsonLd";
import { SITE_URL, SITE_NAME, BUSINESS, AREA_SERVED } from "@/lib/site";

// Único JSON-LD del negocio en todo el sitio (ProfessionalService es un subtipo de
// LocalBusiness). Otros bloques lo referencian por su @id en vez de repetirlo.

export default function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#business`,
    name: BUSINESS.legalName,
    alternateName: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/og-image.png`,
    // PNG para fondo claro: Google muestra el logo sobre blanco.
    logo: `${SITE_URL}/assets/img/logo/dys-logo-para-fondo-claro.png`,
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: BUSINESS.addressLocality,
      addressRegion: BUSINESS.addressRegion,
      addressCountry: BUSINESS.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.latitude,
      longitude: BUSINESS.geo.longitude,
    },
    areaServed: [
      ...AREA_SERVED.map((name) => ({ "@type": "City", name })),
      { "@type": "AdministrativeArea", name: "Región de Los Lagos" },
      { "@type": "Country", name: "Chile" },
    ],
    knowsAbout: [
      "Diseño web",
      "Desarrollo web",
      "Landing pages",
      "Tiendas online",
      "Desarrollo de aplicaciones a medida",
      "Soporte y mantención de sitios web",
      "SEO",
      "React",
      "Next.js",
    ],
    sameAs: [BUSINESS.instagram, BUSINESS.googleMaps],
    description:
      "Diseño y desarrollo de sitios web, landing pages, tiendas online y apps a medida en Puerto Varas, para pymes de la Región de Los Lagos y todo Chile, con soporte después de la entrega.",
  };

  return <JsonLd data={data} />;
}

// JSON-LD Service de una página de servicio; el proveedor es el negocio de arriba, por su @id.
export function ServiceJsonLd({ name, description, path }: { name: string; description: string; path: string }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name,
        description,
        url: `${SITE_URL}${path}`,
        provider: { "@id": `${SITE_URL}/#business` },
        areaServed: [
          ...AREA_SERVED.map((city) => ({ "@type": "City", name: city })),
          { "@type": "AdministrativeArea", name: "Región de Los Lagos" },
          { "@type": "Country", name: "Chile" },
        ],
      }}
    />
  );
}
