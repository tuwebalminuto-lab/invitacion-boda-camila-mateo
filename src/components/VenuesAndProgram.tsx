import {CalendarPlus, MapPin} from 'lucide-react';
import {COUPLE, PROGRAM_ITEMS, VENUES, type VenueInfo} from '../data/weddingData';
import {SectionHeading, WatercolorBrushStroke} from './BotanicalDividers';
import {SafeImage} from './SafeImage';

function downloadIcs(venue: VenueInfo) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Camila y Mateo//Boda Acuarela//ES',
    'BEGIN:VEVENT',
    `UID:${venue.id}-camilaymateo-2027@camilaymateo.es`,
    `DTSTAMP:20261227T100000Z`,
    `DTSTART:${venue.icsStart}`,
    `DTEND:${venue.icsEnd}`,
    `SUMMARY:Boda de ${COUPLE.monogram} — ${venue.role}`,
    `DESCRIPTION:${venue.note}`,
    `LOCATION:${venue.name}, ${venue.address}, ${venue.city}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  const blob = new Blob([lines.join('\r\n')], {type: 'text/calendar;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `boda-camila-mateo-${venue.id}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function VenuesAndProgram() {
  return (
    <>
      {/* Dónde y Cuándo */}
      <section id="lugares" className="py-20 sm:py-28 px-6 watercolor-wash-band">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            kicker="Dónde y cuándo"
            title="Ceremonia y celebración"
            subtitle="Dos rincones unidos por un breve paseo en coche entre los campos de Segovia."
          />

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-stretch">
            {VENUES.map((venue) => (
              <article
                key={venue.id}
                className="flex flex-col bg-[var(--paper-bg)]/90 border border-[var(--hairline)] p-6 sm:p-8"
              >
                <div className="overflow-hidden mb-6">
                  <SafeImage
                    src={venue.image}
                    alt={venue.imageAlt}
                    wrapperClassName="w-full"
                    className="w-full aspect-[4/3] object-cover aquarelle-blend aquarelle-vignette"
                  />
                </div>

                <div className="flex items-center gap-2 text-sm text-[var(--ink-muted)] mb-2">
                  <span style={{color: 'var(--wash-primary-deep)'}} className="font-semibold">
                    {venue.role}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{venue.time}</span>
                </div>

                <h3 className="text-3xl font-medium text-[var(--ink-primary)]">
                  {venue.name}
                </h3>

                <p className="mt-2 text-[17px] text-[var(--ink-secondary)]">
                  {venue.address}, {venue.city}
                </p>

                <p className="mt-4 text-[17px] leading-relaxed text-[var(--ink-secondary)] flex-1">
                  {venue.note}
                </p>

                <div className="mt-7 pt-5 border-t border-[var(--hairline)] flex flex-wrap items-center gap-4">
                  <a
                    href={venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-[15px] font-medium text-white rounded-sm whitespace-nowrap transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--wash-primary)]"
                    style={{backgroundColor: 'var(--wash-primary-deep)'}}
                  >
                    <MapPin className="w-4 h-4 shrink-0" />
                    Cómo llegar
                  </a>
                  <button
                    type="button"
                    onClick={() => downloadIcs(venue)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-[15px] font-medium text-[var(--ink-primary)] border border-[var(--hairline)] rounded-sm hover:border-[var(--wash-primary)] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wash-primary)]"
                  >
                    <CalendarPlus className="w-4 h-4 shrink-0" />
                    Guardar en calendario
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Programa del día */}
      <section id="programa" className="py-20 sm:py-28 px-6">
        <div className="max-w-4xl mx-auto">
          <SectionHeading
            kicker="Itinerario"
            title="Programa del día"
            subtitle="Cada instante del sábado, pensado para disfrutarse sin reloj y con calma."
          />

          <div className="mt-14 space-y-2">
            {PROGRAM_ITEMS.map((item, idx) => (
              <div key={item.time} className="group">
                <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                  <div className="sm:col-span-3 flex sm:flex-col sm:items-end gap-2 sm:gap-0.5 text-left sm:text-right">
                    <span
                      className="tabular-nums text-2xl sm:text-[26px] font-medium leading-none"
                      style={{color: 'var(--wash-primary-deep)'}}
                    >
                      {item.time}
                    </span>
                    <span className="text-sm text-[var(--ink-muted)] italic">
                      {item.location}
                    </span>
                  </div>

                  <div className="sm:col-span-9 sm:pl-4">
                    <h3 className="text-2xl font-medium text-[var(--ink-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[17px] leading-relaxed text-[var(--ink-secondary)]">
                      {item.description}
                    </p>
                  </div>
                </div>

                {idx < PROGRAM_ITEMS.length - 1 ? (
                  <div className="flex justify-center" aria-hidden="true">
                    <WatercolorBrushStroke className="w-44 h-4 opacity-55" />
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
