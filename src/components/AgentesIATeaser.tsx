import Button from '@/components/Button';
import { whatsappLink } from '@/lib/dys-links';

// Teaser compacto para la home: resumen + enlace a /agentes
export default function AgentesIATeaser() {
  const wsp = whatsappLink('Hola, quiero un agente con IA para mi empresa');

  return (
    <section id="agentes" aria-labelledby="agentes-teaser-titulo" className="scroll-mt-20 py-16 bg-dys-bg border-b border-dys-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[7fr_5fr] gap-8 lg:gap-12 items-start">
        <div className="space-y-5">
          <h2 id="agentes-teaser-titulo" className="text-titular-2 font-bold text-dys-text">
            Agentes con IA que atienden y agendan por ti
          </h2>
          <p className="text-lg text-dys-muted leading-relaxed max-w-2xl">
            Un asistente entrenado con la información de tu negocio, conectado a tu calendario y canales.
            El mismo que atiende el chat de esta web.
          </p>
          <ul className="space-y-3 border-t border-dys-border pt-4">
            {[
              'Atiende a cualquier hora en tu web o Telegram',
              'Revisa tu Google Calendar y agenda solo horas libres',
              'Te avisa si una cita queda sin teléfono ni correo',
            ].map((item) => (
              <li key={item} className="flex gap-3 text-dys-text">
                <span className="text-dys-primary shrink-0" aria-hidden="true">→</span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button size="lg" href={wsp} external rel="noopener noreferrer">
              Quiero un agente
            </Button>
            <Button size="lg" variant="outline" href="/agentes">
              Ver demo completo y detalles
            </Button>
          </div>
        </div>

        {/* Mini preview visual: burbuja de chat estática */}
        <div className="dys-light rounded-xl border border-dys-border p-4 min-h-[16rem] hidden lg:block">
          <p className="font-semibold text-dys-text mb-3">Asistente de Kine Sur</p>
          <div className="space-y-2 text-sm">
            <div className="bg-dys-primary text-dys-on-primary rounded-lg px-3 py-2 max-w-[85%] self-start">
              ¡Hola! Soy el asistente de Kine Sur. ¿Te ayudo a tomar una hora?
            </div>
            <div className="bg-dys-text/10 text-dys-text rounded-lg px-3 py-2 max-w-[85%] self-end">
              Quiero una hora para el jueves
            </div>
            <div className="bg-dys-primary text-dys-on-primary rounded-lg px-3 py-2 max-w-[85%] self-start">
              El jueves tengo libre a las 10:00, 12:00 o 17:00. ¿Cuál te acomoda?
            </div>
            <div className="bg-dys-text/10 text-dys-text rounded-lg px-3 py-2 max-w-[85%] self-end">
              10:00
            </div>
            <div className="bg-dys-primary text-dys-on-primary rounded-lg px-3 py-2 max-w-[85%] self-start">
              Perfecto. ¿Me dejas un WhatsApp para confirmarte?
            </div>
          </div>
          <p className="mt-4 text-xs text-dys-muted text-center">Demo interactiva completa en la página de Agentes IA →</p>
        </div>
      </div>
    </section>
  );
}