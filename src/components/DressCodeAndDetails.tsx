import {useState} from 'react';
import {Check, Copy, MapPin} from 'lucide-react';
import {
  BUS_ROUTES,
  DRESS_CODE_SWATCHES,
  HOTELS,
  PREBODA_INFO,
  WEDDING_IMAGES,
} from '../data/weddingData';
import {SectionHeading} from './BotanicalDividers';
import {SafeImage} from './SafeImage';

type DetailTab = 'autobus' | 'alojamiento' | 'preboda';

export function DressCodeAndDetails() {
  const [activeTab, setActiveTab] = useState<DetailTab>('autobus');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedCode(code);
    window.setTimeout(() => setCopiedCode(null), 2200);
  };

  return (
    <>
      {/* Código de vestimenta */}
      <section id="vestimenta" className="py-20 sm:py-28 px-6 watercolor-wash-band">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <SectionHeading
              align="left"
              kicker="Código de vestimenta"
              title="Etiqueta formal"
            />
            <p className="mt-6 text-[18px] leading-[1.7] text-[var(--ink-secondary)]">
              Sugerimos vestido largo o midi y traje clásico en tejidos ligeros y tonos
              luminosos. Reservamos el blanco y el marfil para la novia.
            </p>
            <p className="mt-3 text-[17px] leading-relaxed text-[var(--ink-secondary)]">
              Tanto la ceremonia como el cóctel se celebran sobre césped natural y piedra
              antigua, por lo que recomendamos tacón ancho, cuña o calzado cómodo para
              disfrutar todo el día.
            </p>

            {/* Color inspiration swatches */}
            <div className="mt-8 pt-6 border-t border-[var(--hairline)]">
              <p className="text-sm text-[var(--ink-muted)] mb-4">
                Tonos sugeridos para quienes queráis inspiraros en la paleta de la boda:
              </p>
              <div className="flex flex-wrap items-center gap-5">
                {DRESS_CODE_SWATCHES.map((swatch) => (
                  <div key={swatch.name} className="flex items-center gap-2.5">
                    <span
                      className="w-6 h-6 rounded-full ring-1 ring-black/10 shrink-0"
                      style={{backgroundColor: swatch.hex}}
                      aria-hidden="true"
                    />
                    <span className="text-[15px] text-[var(--ink-secondary)]">{swatch.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center">
            <div className="w-full max-w-lg overflow-hidden">
              <SafeImage
                src={WEDDING_IMAGES.dressCode}
                alt="Ilustración en acuarela de vestido formal en verde salvia y traje de lino beige"
                wrapperClassName="w-full overflow-hidden"
                className="w-full h-auto scale-[1.12] object-cover aquarelle-blend"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Información útil: Autobús, Alojamiento y Preboda */}
      <section id="detalles" className="py-20 sm:py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            kicker="Información útil"
            title="Autobús, hoteles y preboda"
            subtitle="Todo lo necesario para organizar vuestro fin de semana en Segovia."
          />

          {/* Interactive Tab Selector */}
          <div className="mt-12 flex justify-center">
            <div
              role="tablist"
              aria-label="Detalles logísticos de la boda"
              className="inline-flex items-center p-1 bg-[var(--paper-surface)] border border-[var(--hairline)] rounded-sm gap-1"
            >
              {[
                {id: 'autobus' as const, label: 'Autobús'},
                {id: 'alojamiento' as const, label: 'Alojamiento'},
                {id: 'preboda' as const, label: 'Preboda'},
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-5 sm:px-7 py-2.5 text-[16px] font-medium rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wash-primary)] ${
                      isActive
                        ? 'bg-white text-[var(--ink-primary)] shadow-sm'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Panels */}
          <div className="mt-10 animate-soft-in" key={activeTab}>
            {activeTab === 'autobus' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                {BUS_ROUTES.map((route) => (
                  <div
                    key={route.direction}
                    className="border border-[var(--hairline)] bg-[var(--paper-bg)] p-7 sm:p-8 flex flex-col"
                  >
                    <div className="flex items-baseline justify-between gap-4 border-b border-[var(--hairline)] pb-4">
                      <h3 className="text-2xl font-medium text-[var(--ink-primary)]">
                        Servicio de {route.direction.toLowerCase()}
                      </h3>
                      <span
                        className="tabular-nums text-[15px] font-semibold whitespace-nowrap"
                        style={{color: 'var(--wash-primary-deep)'}}
                      >
                        {route.schedule}
                      </span>
                    </div>

                    <ol className="mt-6 space-y-3.5 text-[17px] text-[var(--ink-secondary)] flex-1">
                      {route.stops.map((stop, idx) => (
                        <li key={stop} className="flex items-baseline gap-3">
                          <span
                            className="tabular-nums text-sm font-semibold shrink-0"
                            style={{color: 'var(--wash-primary-deep)'}}
                          >
                            0{idx + 1}.
                          </span>
                          <span>{stop}</span>
                        </li>
                      ))}
                    </ol>

                    <p className="mt-6 pt-4 border-t border-[var(--hairline)] text-[15px] italic text-[var(--ink-muted)]">
                      {route.note}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}

            {activeTab === 'alojamiento' ? (
              <div className="divide-y divide-[var(--hairline)] border-t border-b border-[var(--hairline)]">
                {HOTELS.map((hotel) => (
                  <div
                    key={hotel.name}
                    className="py-7 grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
                  >
                    <div className="md:col-span-7">
                      <h3 className="text-2xl font-medium text-[var(--ink-primary)]">
                        {hotel.name}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[var(--ink-muted)]">
                        <span>{hotel.distance}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{hotel.priceRange}</span>
                      </div>
                      <p className="mt-2.5 text-[17px] leading-relaxed text-[var(--ink-secondary)]">
                        {hotel.description}
                      </p>
                    </div>

                    <div className="md:col-span-5 flex flex-wrap md:justify-end items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleCopyCode(hotel.promoCode)}
                        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium border border-[var(--hairline)] bg-white rounded-sm hover:border-[var(--wash-primary)] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wash-primary)]"
                      >
                        {copiedCode === hotel.promoCode ? (
                          <>
                            <Check className="w-4 h-4" style={{color: 'var(--wash-primary-deep)'}} />
                            <span>Código copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 text-[var(--ink-muted)]" />
                            <span>{hotel.promoCode}</span>
                          </>
                        )}
                      </button>

                      <a
                        href={hotel.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[15px] font-medium border-b border-[var(--hairline)] pb-0.5 hover:border-[var(--wash-primary)] whitespace-nowrap"
                        style={{color: 'var(--wash-primary-deep)'}}
                      >
                        <MapPin className="w-4 h-4" />
                        Ver ubicación
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}

            {activeTab === 'preboda' ? (
              <div className="border border-[var(--hairline)] bg-[var(--paper-surface)]/50 p-8 sm:p-12 text-center max-w-2xl mx-auto">
                <p
                  className="text-sm tracking-[0.2em] font-medium"
                  style={{color: 'var(--wash-primary-deep)'}}
                >
                  Viernes anterior
                </p>
                <h3 className="mt-2 font-script text-5xl text-[var(--ink-primary)] font-normal">
                  {PREBODA_INFO.title}
                </h3>
                <p className="mt-5 text-[18px] leading-[1.7] text-[var(--ink-secondary)]">
                  {PREBODA_INFO.description}
                </p>
                <div className="mt-7 pt-6 border-t border-[var(--hairline)] space-y-2 text-[17px] text-[var(--ink-primary)]">
                  <p className="font-medium">{PREBODA_INFO.date}</p>
                  <p className="text-[var(--ink-secondary)]">{PREBODA_INFO.place}</p>
                  <p className="text-sm italic text-[var(--ink-muted)] pt-1">
                    {PREBODA_INFO.dress}
                  </p>
                </div>
                <a
                  href="#rsvp"
                  className="mt-7 inline-flex items-center justify-center px-6 py-2.5 text-[15px] font-medium text-white rounded-sm whitespace-nowrap transition-opacity hover:opacity-90"
                  style={{backgroundColor: 'var(--wash-primary-deep)'}}
                >
                  Confirmar preboda en el RSVP
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
