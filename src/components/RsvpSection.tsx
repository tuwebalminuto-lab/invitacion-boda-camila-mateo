import {useState, type FormEvent} from 'react';
import {Check, Plus, Trash2} from 'lucide-react';
import {
  BUS_STOP_OPTIONS,
  COUPLE,
  type RsvpCompanion,
  type RsvpEntry,
} from '../data/weddingData';
import {SectionHeading} from './BotanicalDividers';

interface RsvpSectionProps {
  onSaveRsvp: (entry: RsvpEntry) => void;
}

const MENU_OPTIONS: RsvpEntry['menu'][] = [
  'Carne',
  'Pescado',
  'Vegetariano',
  'Vegano',
  'Infantil',
];

export function RsvpSection({onSaveRsvp}: RsvpSectionProps) {
  const [attending, setAttending] = useState<boolean>(true);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [menu, setMenu] = useState<RsvpEntry['menu']>('Carne');
  const [allergies, setAllergies] = useState('');
  const [busNeeded, setBusNeeded] = useState(false);
  const [busStop, setBusStop] = useState(BUS_STOP_OPTIONS[0]);
  const [preboda, setPreboda] = useState(false);
  const [companions, setCompanions] = useState<RsvpCompanion[]>([]);
  const [songRequest, setSongRequest] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedEntry, setSubmittedEntry] = useState<RsvpEntry | null>(null);

  const addCompanion = () => {
    setCompanions((prev) => [...prev, {name: '', menu: 'Carne', allergies: ''}]);
  };

  const updateCompanion = (index: number, patch: Partial<RsvpCompanion>) => {
    setCompanions((prev) =>
      prev.map((comp, idx) => (idx === index ? {...comp, ...patch} : comp))
    );
  };

  const removeCompanion = (index: number) => {
    setCompanions((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setError('Por favor, escribe tu nombre y apellidos.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Por favor, introduce un correo electrónico válido.');
      return;
    }
    if (attending && companions.some((c) => !c.name.trim())) {
      setError('Por favor, indica el nombre de cada acompañante o elimina la fila vacía.');
      return;
    }

    setError(null);
    const entry: RsvpEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      submittedAt: new Date().toISOString(),
      fullName: trimmedName,
      email: trimmedEmail,
      phone: phone.trim(),
      attending,
      preboda: attending ? preboda : false,
      menu: attending ? menu : 'Carne',
      allergies: attending ? allergies.trim() : '',
      busNeeded: attending ? busNeeded : false,
      busStop: attending && busNeeded ? busStop : '',
      companions: attending
        ? companions.map((c) => ({
            name: c.name.trim(),
            menu: c.menu,
            allergies: c.allergies.trim(),
          }))
        : [],
      songRequest: attending ? songRequest.trim() : '',
      message: message.trim(),
    };

    onSaveRsvp(entry);
    setSubmittedEntry(entry);
  };

  const handleReset = () => {
    setSubmittedEntry(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setAllergies('');
    setCompanions([]);
    setSongRequest('');
    setMessage('');
    setBusNeeded(false);
    setPreboda(false);
    setError(null);
  };

  return (
    <section id="rsvp" className="py-20 sm:py-28 px-6 watercolor-wash-band">
      <div className="max-w-2xl mx-auto">
        <SectionHeading
          kicker="Confirmación"
          title="Confirma tu asistencia"
          subtitle={`Agradecemos que nos respondáis antes del ${COUPLE.rsvpDeadline}.`}
        />

        {submittedEntry ? (
          <div className="mt-12 border border-[var(--hairline)] bg-[var(--paper-bg)] p-8 sm:p-12 text-center animate-soft-in">
            <div
              className="w-12 h-12 rounded-full mx-auto flex items-center justify-center mb-5"
              style={{backgroundColor: 'var(--wash-primary-soft)', color: 'var(--wash-primary-deep)'}}
            >
              <Check className="w-6 h-6" />
            </div>
            <h3 className="font-script text-5xl text-[var(--ink-primary)] font-normal">
              {submittedEntry.attending ? '¡Gracias por acompañarnos!' : 'Te echaremos de menos'}
            </h3>
            <p className="mt-4 text-[18px] leading-relaxed text-[var(--ink-secondary)] max-w-md mx-auto">
              {submittedEntry.attending
                ? `Hemos registrado tu confirmación para ${1 + submittedEntry.companions.length} ${
                    submittedEntry.companions.length === 0 ? 'persona' : 'personas'
                  }, ${submittedEntry.fullName}.`
                : `Gracias por avisarnos con tiempo, ${submittedEntry.fullName}. ¡Brindaremos a tu salud!`}
            </p>
            <div className="mt-6 pt-5 border-t border-[var(--hairline)] text-sm text-[var(--ink-muted)] space-y-1">
              {submittedEntry.attending ? (
                <>
                  <p>Menú principal: {submittedEntry.menu}</p>
                  {submittedEntry.busNeeded ? <p>Autobús: {submittedEntry.busStop}</p> : null}
                  {submittedEntry.preboda ? <p>Preboda confirmada (viernes 20:00 h)</p> : null}
                  {submittedEntry.songRequest ? (
                    <p>Canción sugerida: «{submittedEntry.songRequest}»</p>
                  ) : null}
                </>
              ) : null}
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="mt-8 inline-flex items-center justify-center px-6 py-2.5 text-[15px] font-medium border border-[var(--hairline)] rounded-sm hover:border-[var(--wash-primary)] transition-colors cursor-pointer"
            >
              Enviar otra confirmación
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-12 border border-[var(--hairline)] bg-[var(--paper-bg)]/95 p-6 sm:p-10 space-y-7"
          >
            {/* Attendance segmented selector */}
            <div>
              <span className="block text-[15px] font-medium text-[var(--ink-primary)] mb-2.5">
                ¿Podrás acompañarnos?
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="group" aria-label="Asistencia">
                <button
                  type="button"
                  onClick={() => setAttending(true)}
                  className={`px-4 py-3 text-[16px] font-medium border rounded-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wash-primary)] ${
                    attending
                      ? 'text-white border-transparent'
                      : 'bg-white text-[var(--ink-secondary)] border-[var(--hairline)] hover:border-[var(--wash-primary)]'
                  }`}
                  style={attending ? {backgroundColor: 'var(--wash-primary-deep)'} : undefined}
                  aria-pressed={attending}
                >
                  Sí, allí estaré
                </button>
                <button
                  type="button"
                  onClick={() => setAttending(false)}
                  className={`px-4 py-3 text-[16px] font-medium border rounded-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wash-primary)] ${
                    !attending
                      ? 'text-white border-transparent'
                      : 'bg-white text-[var(--ink-secondary)] border-[var(--hairline)] hover:border-[var(--wash-primary)]'
                  }`}
                  style={!attending ? {backgroundColor: 'var(--wash-primary-deep)'} : undefined}
                  aria-pressed={!attending}
                >
                  No podré asistir
                </button>
              </div>
            </div>

            {/* Primary guest info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label
                  htmlFor="rsvp-name"
                  className="block text-[15px] font-medium text-[var(--ink-primary)] mb-1.5"
                >
                  Nombre y apellidos *
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ej. Lucía Fernández García"
                  className="w-full px-4 py-2.5 bg-white border border-[var(--hairline)] rounded-sm text-[17px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:border-[var(--wash-primary)]"
                />
              </div>

              <div>
                <label
                  htmlFor="rsvp-email"
                  className="block text-[15px] font-medium text-[var(--ink-primary)] mb-1.5"
                >
                  Correo electrónico *
                </label>
                <input
                  id="rsvp-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@correo.com"
                  className="w-full px-4 py-2.5 bg-white border border-[var(--hairline)] rounded-sm text-[17px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:border-[var(--wash-primary)]"
                />
              </div>

              <div>
                <label
                  htmlFor="rsvp-phone"
                  className="block text-[15px] font-medium text-[var(--ink-primary)] mb-1.5"
                >
                  Teléfono (opcional)
                </label>
                <input
                  id="rsvp-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+34 000 000 000"
                  className="w-full px-4 py-2.5 bg-white border border-[var(--hairline)] rounded-sm text-[17px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:border-[var(--wash-primary)]"
                />
              </div>
            </div>

            {attending ? (
              <>
                {/* Main guest menu & allergies */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[var(--hairline)]">
                  <div>
                    <label
                      htmlFor="rsvp-menu"
                      className="block text-[15px] font-medium text-[var(--ink-primary)] mb-1.5"
                    >
                      Preferencia de menú
                    </label>
                    <select
                      id="rsvp-menu"
                      value={menu}
                      onChange={(e) => setMenu(e.target.value as RsvpEntry['menu'])}
                      className="w-full px-4 py-2.5 bg-white border border-[var(--hairline)] rounded-sm text-[17px] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--wash-primary)]"
                    >
                      {MENU_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-allergies"
                      className="block text-[15px] font-medium text-[var(--ink-primary)] mb-1.5"
                    >
                      Alergias o intolerancias
                    </label>
                    <input
                      id="rsvp-allergies"
                      type="text"
                      value={allergies}
                      onChange={(e) => setAllergies(e.target.value)}
                      placeholder="Ninguna, gluten, frutos secos…"
                      className="w-full px-4 py-2.5 bg-white border border-[var(--hairline)] rounded-sm text-[17px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:border-[var(--wash-primary)]"
                    />
                  </div>
                </div>

                {/* Companions (+1 or children) */}
                <div className="pt-2 border-t border-[var(--hairline)]">
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="text-[15px] font-medium text-[var(--ink-primary)]">
                      Acompañantes o niños
                    </span>
                    <button
                      type="button"
                      onClick={addCompanion}
                      className="inline-flex items-center gap-1.5 text-sm font-medium border-b border-[var(--wash-primary)] pb-0.5 cursor-pointer hover:opacity-80"
                      style={{color: 'var(--wash-primary-deep)'}}
                    >
                      <Plus className="w-4 h-4" />
                      Añadir acompañante
                    </button>
                  </div>

                  {companions.length > 0 ? (
                    <div className="space-y-4">
                      {companions.map((comp, index) => (
                        <div
                          key={index}
                          className="p-4 bg-[var(--paper-surface)]/65 border border-[var(--hairline)] space-y-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-medium text-[var(--ink-secondary)]">
                              Acompañante {index + 1}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeCompanion(index)}
                              className="inline-flex items-center gap-1 text-xs text-[var(--ink-muted)] hover:text-red-700 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Quitar
                            </button>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <input
                              type="text"
                              value={comp.name}
                              onChange={(e) => updateCompanion(index, {name: e.target.value})}
                              placeholder="Nombre completo"
                              className="sm:col-span-2 px-3 py-2 bg-white border border-[var(--hairline)] rounded-sm text-[16px] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--wash-primary)]"
                            />
                            <select
                              value={comp.menu}
                              onChange={(e) =>
                                updateCompanion(index, {
                                  menu: e.target.value as RsvpEntry['menu'],
                                })
                              }
                              className="px-3 py-2 bg-white border border-[var(--hairline)] rounded-sm text-[16px] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--wash-primary)]"
                            >
                              {MENU_OPTIONS.map((option) => (
                                <option key={option} value={option}>
                                  {option}
                                </option>
                              ))}
                            </select>
                          </div>
                          <input
                            type="text"
                            value={comp.allergies}
                            onChange={(e) => updateCompanion(index, {allergies: e.target.value})}
                            placeholder="Alergias o intolerancias (opcional)"
                            className="w-full px-3 py-2 bg-white border border-[var(--hairline)] rounded-sm text-[16px] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--wash-primary)]"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm italic text-[var(--ink-muted)]">
                      Si vienes con pareja o familia, añádelos aquí para reservar su sitio y menú.
                    </p>
                  )}
                </div>

                {/* Bus & Preboda */}
                <div className="pt-2 border-t border-[var(--hairline)] space-y-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={busNeeded}
                      onChange={(e) => setBusNeeded(e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[var(--wash-primary-deep)]"
                    />
                    <span className="text-[17px] text-[var(--ink-primary)]">
                      Necesito plaza en el autobús de la boda
                    </span>
                  </label>

                  {busNeeded ? (
                    <div className="pl-7">
                      <label
                        htmlFor="rsvp-bus-stop"
                        className="block text-sm text-[var(--ink-secondary)] mb-1.5"
                      >
                        Parada preferida
                      </label>
                      <select
                        id="rsvp-bus-stop"
                        value={busStop}
                        onChange={(e) => setBusStop(e.target.value)}
                        className="w-full px-4 py-2.5 bg-white border border-[var(--hairline)] rounded-sm text-[16px] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--wash-primary)]"
                      >
                        {BUS_STOP_OPTIONS.map((stop) => (
                          <option key={stop} value={stop}>
                            {stop}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : null}

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preboda}
                      onChange={(e) => setPreboda(e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[var(--wash-primary-deep)]"
                    />
                    <span className="text-[17px] text-[var(--ink-primary)]">
                      Me apunto a las copas de preboda el viernes a las 20:00 h
                    </span>
                  </label>
                </div>

                {/* Song request */}
                <div className="pt-2 border-t border-[var(--hairline)]">
                  <label
                    htmlFor="rsvp-song"
                    className="block text-[15px] font-medium text-[var(--ink-primary)] mb-1.5"
                  >
                    ¿Qué canción no puede faltar en la pista?
                  </label>
                  <input
                    id="rsvp-song"
                    type="text"
                    value={songRequest}
                    onChange={(e) => setSongRequest(e.target.value)}
                    placeholder="Artista y título de la canción"
                    className="w-full px-4 py-2.5 bg-white border border-[var(--hairline)] rounded-sm text-[17px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:border-[var(--wash-primary)]"
                  />
                </div>
              </>
            ) : null}

            {/* Personal note */}
            <div>
              <label
                htmlFor="rsvp-message"
                className="block text-[15px] font-medium text-[var(--ink-primary)] mb-1.5"
              >
                Un mensaje para nosotros (opcional)
              </label>
              <textarea
                id="rsvp-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Escríbenos lo que te apetezca..."
                className="w-full px-4 py-2.5 bg-white border border-[var(--hairline)] rounded-sm text-[17px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:border-[var(--wash-primary)] resize-y"
              />
            </div>

            {error ? (
              <p
                role="alert"
                className="text-[15px] text-red-800 bg-red-50 border border-red-200 px-4 py-2.5 rounded-sm"
              >
                {error}
              </p>
            ) : null}

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 text-[16px] font-medium text-white rounded-sm transition-opacity hover:opacity-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--wash-primary)]"
                style={{backgroundColor: 'var(--wash-primary-deep)'}}
              >
                {attending ? 'Enviar confirmación' : 'Enviar respuesta'}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
