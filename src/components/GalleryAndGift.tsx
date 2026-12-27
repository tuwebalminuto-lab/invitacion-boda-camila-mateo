import {useState} from 'react';
import {Check, Copy, X} from 'lucide-react';
import {GALLERY_ITEMS, GIFT_INFO, type GalleryItem} from '../data/weddingData';
import {OliveSprigDivider, SectionHeading} from './BotanicalDividers';
import {SafeImage} from './SafeImage';

export function GalleryAndGift() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [copiedField, setCopiedField] = useState<'iban' | 'bizum' | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  const handleCopy = async (value: string, field: 'iban' | 'bizum') => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2400);
  };

  return (
    <>
      {/* Galería de acuarelas */}
      <section className="py-20 sm:py-24 px-6 watercolor-wash-band">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            kicker="Cuaderno de bocetos"
            title="Nuestra galería"
            subtitle="Pequeñas láminas pintadas para guardar el recuerdo de este día."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
            {GALLERY_ITEMS.map((item, index) => {
              const colSpan =
                index === 0
                  ? 'md:col-span-7'
                  : index === 1
                    ? 'md:col-span-5'
                    : 'md:col-span-6';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className={`${colSpan} group text-left bg-[var(--paper-bg)] border border-[var(--hairline)] p-4 sm:p-5 transition-colors hover:border-[var(--wash-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wash-primary)]`}
                >
                  <div className="overflow-hidden bg-[var(--paper-surface)]/40">
                    <SafeImage
                      src={item.image}
                      alt={item.alt}
                      wrapperClassName="w-full"
                      className="w-full h-64 sm:h-72 object-cover aquarelle-blend transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <h3 className="text-xl font-medium text-[var(--ink-primary)]">
                      {item.title}
                    </h3>
                    <span className="text-sm text-[var(--ink-muted)] shrink-0">Ampliar</span>
                  </div>
                  <p className="mt-1 text-[16px] text-[var(--ink-secondary)]">
                    {item.caption}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedItem ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4 sm:p-6 animate-soft-in"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-[var(--paper-bg)] p-5 sm:p-8 border border-[var(--hairline)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 w-10 h-10 inline-flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wash-primary)]"
              aria-label="Cerrar vista ampliada"
            >
              <X className="w-5 h-5" />
            </button>
            <SafeImage
              src={selectedItem.image}
              alt={selectedItem.alt}
              wrapperClassName="w-full"
              className="w-full max-h-[65vh] object-contain mx-auto aquarelle-blend"
            />
            <div className="mt-5 text-center">
              <h3 className="text-2xl font-medium text-[var(--ink-primary)]">
                {selectedItem.title}
              </h3>
              <p className="mt-1 text-[17px] text-[var(--ink-secondary)]">
                {selectedItem.caption}
              </p>
            </div>
          </div>
        </div>
      ) : null}

      {/* Lista de bodas / Regalo */}
      <section id="regalo" className="py-20 sm:py-28 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <SectionHeading
            kicker="Lista de bodas"
            title="Nuestro viaje"
            subtitle={GIFT_INFO.message}
          />

          <div className="mt-10">
            <button
              type="button"
              onClick={() => setShowDetails((prev) => !prev)}
              className="text-[15px] font-medium border-b border-[var(--wash-primary)] pb-0.5 cursor-pointer transition-opacity hover:opacity-80"
              style={{color: 'var(--wash-primary-deep)'}}
            >
              {showDetails ? 'Ocultar datos bancarios' : 'Ver datos bancarios'}
            </button>
          </div>

          {showDetails ? (
            <div className="mt-8 border border-[var(--hairline)] bg-[var(--paper-surface)]/55 p-7 sm:p-10 text-left animate-soft-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-[var(--hairline)]">
                <div>
                  <p className="text-sm text-[var(--ink-muted)]">Destino de luna de miel</p>
                  <p className="text-xl font-medium text-[var(--ink-primary)]">
                    {GIFT_INFO.honeymoon}
                  </p>
                </div>
                <p className="text-sm text-[var(--ink-secondary)]">{GIFT_INFO.bank}</p>
              </div>

              <div className="py-6 space-y-5">
                {/* IBAN row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-[var(--ink-muted)]">Número de cuenta (IBAN)</p>
                    <p className="tabular-nums text-lg sm:text-xl font-medium text-[var(--ink-primary)] tracking-wide mt-0.5">
                      {GIFT_INFO.iban}
                    </p>
                    <p className="text-sm text-[var(--ink-secondary)] mt-0.5">
                      Titulares: {GIFT_INFO.holder}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(GIFT_INFO.iban.replace(/\s+/g, ''), 'iban')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium border border-[var(--hairline)] bg-white rounded-sm hover:border-[var(--wash-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wash-primary)]"
                  >
                    {copiedField === 'iban' ? (
                      <>
                        <Check className="w-4 h-4" style={{color: 'var(--wash-primary-deep)'}} />
                        <span>IBAN copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[var(--ink-muted)]" />
                        <span>Copiar IBAN</span>
                      </>
                    )}
                  </button>
                </div>

                <OliveSprigDivider />

                {/* Bizum row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-[var(--ink-muted)]">Bizum</p>
                    <p className="tabular-nums text-lg sm:text-xl font-medium text-[var(--ink-primary)] mt-0.5">
                      {GIFT_INFO.bizum}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(GIFT_INFO.bizum.replace(/\s+/g, ''), 'bizum')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium border border-[var(--hairline)] bg-white rounded-sm hover:border-[var(--wash-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wash-primary)]"
                  >
                    {copiedField === 'bizum' ? (
                      <>
                        <Check className="w-4 h-4" style={{color: 'var(--wash-primary-deep)'}} />
                        <span>Bizum copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[var(--ink-muted)]" />
                        <span>Copiar Bizum</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
