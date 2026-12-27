import {PALETTE_OPTIONS, type PaletteId} from '../data/weddingData';

interface PaletteBarProps {
  activePalette: PaletteId;
  onChange: (palette: PaletteId) => void;
}

export function PaletteBar({activePalette, onChange}: PaletteBarProps) {
  return (
    <div className="border-y border-[var(--hairline)] bg-[var(--paper-surface)]/70">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
        <span className="text-sm text-[var(--ink-secondary)] whitespace-nowrap">
          Paleta de acuarela:
        </span>
        <div
          className="flex flex-wrap items-center justify-center gap-2"
          role="group"
          aria-label="Seleccionar paleta de colores acuarela"
        >
          {PALETTE_OPTIONS.map((palette) => {
            const isActive = palette.id === activePalette;
            return (
              <button
                key={palette.id}
                type="button"
                onClick={() => onChange(palette.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-sm rounded-sm border transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wash-primary)] ${
                  isActive
                    ? 'bg-white border-[var(--wash-primary)] text-[var(--ink-primary)] font-semibold'
                    : 'bg-transparent border-[var(--hairline)] text-[var(--ink-secondary)] hover:border-[var(--wash-primary)]/50 hover:text-[var(--ink-primary)]'
                }`}
                aria-pressed={isActive}
              >
                <span className="inline-flex items-center -space-x-1" aria-hidden="true">
                  {palette.swatches.map((hex) => (
                    <span
                      key={hex}
                      className="w-2.5 h-2.5 rounded-full ring-1 ring-white"
                      style={{backgroundColor: hex}}
                    />
                  ))}
                </span>
                <span>{palette.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
