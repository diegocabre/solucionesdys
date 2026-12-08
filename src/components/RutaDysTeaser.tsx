import Link from 'next/link';
import Button from '@/components/Button';
import { BUSINESS } from '@/lib/site';

// Teaser compacto para la home: resumen + enlaces a la web de Ruta DyS
const RUTA_DYS_URL = 'https://rutario.solucionesdys.cl';

export default function RutaDysTeaser() {
  return (
    <section
      id="ruta-dys"
      aria-labelledby="ruta-dys-teaser-titulo"
      className="scroll-mt-20 py-16 bg-dys-bg border-b border-dys-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[7fr_5fr] gap-8 lg:gap-12 items-start">
        <div className="space-y-5">
          <p className="text-sm font-semibold text-dys-muted">Ejemplo de app a medida</p>
          <h2 id="ruta-dys-teaser-titulo" className="text-titular-2 font-bold text-dys-text">
            Ruta DyS: la ruta del día para tus vendedores en terreno
          </h2>
          <p className="text-lg text-dys-muted leading-relaxed max-w-2xl">
            Un panel web y una app Android para empresas con vendedores que visitan clientes. Tú asignas la cartera,
            ellos siguen su ruta y tú ves cada visita y cada kilómetro.
          </p>

          <div>
            <h3 className="text-base font-semibold text-dys-text">Planes</h3>
            <p className="mt-2 text-dys-muted leading-relaxed">
              Partes con el plan demo sin costo y pasas a un plan pagado cuando tu equipo lo necesite.
            </p>
          </div>

          <ul className="space-y-3 border-t border-dys-border pt-4">
            {[
              'Registras tu empresa con plan demo: 2 clientes y 1 vendedor',
              'Importas tu cartera desde CSV y la asignas a tus vendedores',
              'Cada vendedor vincula la app escaneando un QR',
              'La app arma la ruta del día, funciona sin señal, registra visitas y km',
              'En el panel ves el recorrido en mapa con reportes descargables en CSV',
            ].map((item, i) => (
              <li key={i} className="flex gap-3 text-dys-text">
                <span className="font-display font-semibold text-dys-muted tabular-nums shrink-0" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button size="lg" href={RUTA_DYS_URL} external>
              Probar Ruta DyS
            </Button>
            <Button size="lg" variant="outline" href={`${RUTA_DYS_URL}/descargar`} external>
              Descargar la app
            </Button>
          </div>

          <p className="text-sm text-dys-muted">
            ¿Dudas? Escríbenos a{' '}
            <a href={`mailto:${BUSINESS.email}`} className="text-dys-link underline underline-offset-4 hover:text-dys-text">
              {BUSINESS.email}
            </a>
            . Cumple con leyes 19.628 y 21.719, solo cookies de sesión.
          </p>
          <p className="text-dys-text">
            ¿Necesitas una app para tu negocio? La adaptamos a tu equipo o la hacemos desde cero.{' '}
            <Link
              href={`/contacto?motivo=${encodeURIComponent('App a medida')}#formulario`}
              className="font-semibold text-dys-link underline underline-offset-4 hover:text-dys-text"
            >
              Cotizar una app
            </Link>
          </p>
        </div>

        {/* Mini preview visual: mapa simplificado */}
        <div className="dys-light rounded-xl border border-dys-border p-4 min-h-[16rem] hidden lg:block">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-dys-text">
              <span className="w-2 h-2 rounded-full bg-red-500" aria-hidden="true"></span>
              Urgentes (30+ días sin visita)
            </div>
            <div className="flex items-center gap-2 text-sm font-semibold text-dys-text">
              <span className="w-2 h-2 rounded-full bg-orange-500" aria-hidden="true"></span>
              En alerta (15-30 días)
            </div>
            <div className="flex items-center gap-2 text-sm font-semibold text-dys-text">
              <span className="w-2 h-2 rounded-full bg-green-500" aria-hidden="true"></span>
              Al día
            </div>
            <div className="mt-4 space-y-2 text-sm text-dys-text">
              <div className="flex justify-between p-2 rounded border border-dys-border bg-dys-bg">
                <span>Ferretería Los Alerces</span>
                <span className="text-red-400 font-semibold">41 d</span>
              </div>
              <div className="flex justify-between p-2 rounded border border-dys-border bg-dys-bg">
                <span>Botillería El Lago</span>
                <span className="text-red-400 font-semibold">35 d</span>
              </div>
              <div className="flex justify-between p-2 rounded border border-dys-border bg-dys-bg">
                <span>Distribuidora Sur</span>
                <span className="text-red-400 font-semibold">52 d</span>
              </div>
              <div className="flex justify-between p-2 rounded border border-dys-border bg-dys-bg">
                <span>Minimarket Don Lucho</span>
                <span className="text-orange-400 font-semibold">22 d</span>
              </div>
              <div className="flex justify-between p-2 rounded border border-dys-border bg-dys-bg">
                <span>Almacén Doña Rosa</span>
                <span className="text-orange-400 font-semibold">17 d</span>
              </div>
              <div className="flex justify-between p-2 rounded border border-dys-border bg-dys-bg">
                <span>Panadería La Espiga</span>
                <span className="text-green-400 font-semibold">8 d</span>
              </div>
            </div>
            <p className="mt-4 text-xs text-dys-muted text-center">Demo interactiva completa en rutario.solucionesdys.cl →</p>
          </div>
        </div>
      </div>
    </section>
  );
}