import {useMemo, useState} from 'react';
import {Download, Trash2, X} from 'lucide-react';
import type {RsvpEntry} from '../data/weddingData';

interface CoupleSummaryModalProps {
  open: boolean;
  onClose: () => void;
  entries: RsvpEntry[];
  onClearAll: () => void;
}

function downloadCsv(entries: RsvpEntry[]) {
  const headers = [
    'Fecha',
    'Nombre',
    'Correo',
    'Teléfono',
    'Asiste',
    'Total personas',
    'Menú principal',
    'Alergias',
    'Acompañantes',
    'Autobús',
    'Parada',
    'Preboda',
    'Canción',
    'Mensaje',
  ];

  const escapeCsv = (val: string | number | boolean) =>
    `"${String(val).replaceAll('"', '""')}"`;

  const rows = entries.map((e) => [
    new Date(e.submittedAt).toLocaleDateString('es-ES'),
    e.fullName,
    e.email,
    e.phone,
    e.attending ? 'Sí' : 'No',
    e.attending ? 1 + e.companions.length : 0,
    e.attending ? e.menu : '-',
    e.allergies,
    e.companions.map((c) => `${c.name} (${c.menu}${c.allergies ? `, ${c.allergies}` : ''})`).join(' | '),
    e.busNeeded ? 'Sí' : 'No',
    e.busStop,
    e.preboda ? 'Sí' : 'No',
    e.songRequest,
    e.message,
  ]);

  const csv = [headers, ...rows].map((row) => row.map(escapeCsv).join(',')).join('\r\n');
  const blob = new Blob([`\uFEFF${csv}`], {type: 'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'confirmaciones-camila-y-mateo.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function CoupleSummaryModal({
  open,
  onClose,
  entries,
  onClearAll,
}: CoupleSummaryModalProps) {
  const [query, setQuery] = useState('');

  const stats = useMemo(() => {
    let attendingGuests = 0;
    let declinedResponses = 0;
    let busSeats = 0;
    let prebodaGuests = 0;
    const menus: Record<string, number> = {};

    for (const entry of entries) {
      if (!entry.attending) {
        declinedResponses += 1;
        continue;
      }
      const headcount = 1 + entry.companions.length;
      attendingGuests += headcount;
      menus[entry.menu] = (menus[entry.menu] || 0) + 1;
      for (const comp of entry.companions) {
        menus[comp.menu] = (menus[comp.menu] || 0) + 1;
      }
      if (entry.busNeeded) busSeats += headcount;
      if (entry.preboda) prebodaGuests += headcount;
    }

    return {attendingGuests, declinedResponses, busSeats, prebodaGuests, menus};
  }, [entries]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (e) =>
        e.fullName.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.songRequest.toLowerCase().includes(q)
    );
  }, [entries, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 sm:p-6 animate-soft-in"
      role="dialog"
      aria-modal="true"
      aria-label="Resumen de confirmaciones"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[86vh] overflow-y-auto bg-[var(--paper-bg)] border border-[var(--hairline)] p-6 sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--hairline)]">
          <div>
            <p
              className="text-xs tracking-[0.2em] font-medium"
              style={{color: 'var(--wash-primary-deep)'}}
            >
              Panel de novios
            </p>
            <h2 className="mt-1 text-3xl font-medium text-[var(--ink-primary)]">
              Confirmaciones guardadas en este navegador
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 inline-flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer rounded-sm"
            aria-label="Cerrar panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Metrics Row */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 divide-x divide-[var(--hairline)] border border-[var(--hairline)] bg-[var(--paper-surface)]/50">
          <div className="p-4 text-center">
            <div className="tabular-nums text-3xl font-medium text-[var(--ink-primary)]">
              {stats.attendingGuests}
            </div>
            <div className="text-sm text-[var(--ink-muted)] mt-1">Invitados confirmados</div>
          </div>
          <div className="p-4 text-center">
            <div className="tabular-nums text-3xl font-medium text-[var(--ink-primary)]">
              {stats.declinedResponses}
            </div>
            <div className="text-sm text-[var(--ink-muted)] mt-1">No asisten</div>
          </div>
          <div className="p-4 text-center">
            <div className="tabular-nums text-3xl font-medium text-[var(--ink-primary)]">
              {stats.busSeats}
            </div>
            <div className="text-sm text-[var(--ink-muted)] mt-1">Plazas autobús</div>
          </div>
          <div className="p-4 text-center">
            <div className="tabular-nums text-3xl font-medium text-[var(--ink-primary)]">
              {stats.prebodaGuests}
            </div>
            <div className="text-sm text-[var(--ink-muted)] mt-1">Preboda</div>
          </div>
        </div>

        {Object.keys(stats.menus).length > 0 ? (
          <p className="mt-4 text-sm text-[var(--ink-secondary)]">
            Menús:{' '}
            {Object.entries(stats.menus)
              .map(([name, count]) => `${name} (${count})`)
              .join(' · ')}
          </p>
        ) : null}

        {/* Toolbar */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar invitado o canción..."
            className="w-full sm:w-72 px-3.5 py-2 bg-white border border-[var(--hairline)] rounded-sm text-[15px] focus:outline-none focus:border-[var(--wash-primary)]"
          />
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => downloadCsv(entries)}
              disabled={entries.length === 0}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white rounded-sm whitespace-nowrap disabled:opacity-40 cursor-pointer"
              style={{backgroundColor: 'var(--wash-primary-deep)'}}
            >
              <Download className="w-4 h-4" />
              Exportar CSV
            </button>
            {entries.length > 0 ? (
              <button
                type="button"
                onClick={onClearAll}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm text-[var(--ink-secondary)] border border-[var(--hairline)] rounded-sm hover:border-red-300 hover:text-red-700 cursor-pointer whitespace-nowrap"
              >
                <Trash2 className="w-4 h-4" />
                Vaciar lista
              </button>
            ) : null}
          </div>
        </div>

        {/* Entries List */}
        <div className="mt-6 divide-y divide-[var(--hairline)] border-t border-b border-[var(--hairline)]">
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-[17px] italic text-[var(--ink-muted)]">
              {entries.length === 0
                ? 'Todavía no hay confirmaciones guardadas. Completa el formulario RSVP para probarlo.'
                : 'No hay resultados para tu búsqueda.'}
            </p>
          ) : (
            filtered.map((entry) => (
              <div key={entry.id} className="py-4 space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-lg font-semibold text-[var(--ink-primary)]">
                      {entry.fullName}
                    </span>
                    <span className="text-sm text-[var(--ink-muted)]">
                      {entry.attending
                        ? `Asiste (${1 + entry.companions.length})`
                        : 'No asiste'}
                    </span>
                  </div>
                  <span className="text-xs text-[var(--ink-muted)] tabular-nums">
                    {new Date(entry.submittedAt).toLocaleDateString('es-ES')}
                  </span>
                </div>
                <p className="text-sm text-[var(--ink-secondary)]">
                  {entry.email}
                  {entry.phone ? ` · ${entry.phone}` : ''}
                  {entry.attending ? ` · Menú: ${entry.menu}` : ''}
                  {entry.busNeeded ? ` · Autobús: ${entry.busStop}` : ''}
                  {entry.preboda ? ' · Preboda' : ''}
                </p>
                {entry.companions.length > 0 ? (
                  <p className="text-sm text-[var(--ink-secondary)]">
                    Acompañantes:{' '}
                    {entry.companions
                      .map((c) => `${c.name} (${c.menu}${c.allergies ? `, ${c.allergies}` : ''})`)
                      .join(', ')}
                  </p>
                ) : null}
                {entry.allergies ? (
                  <p className="text-sm text-[var(--ink-secondary)]">Alergias: {entry.allergies}</p>
                ) : null}
                {entry.songRequest ? (
                  <p className="text-sm italic text-[var(--ink-muted)]">
                    Canción: «{entry.songRequest}»
                  </p>
                ) : null}
                {entry.message ? (
                  <p className="text-sm italic text-[var(--ink-secondary)]">«{entry.message}»</p>
                ) : null}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
