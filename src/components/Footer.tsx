import {COUPLE} from '../data/weddingData';
import {OliveSprigDivider} from './BotanicalDividers';

interface FooterProps {
  rsvpCount: number;
  onOpenSummary: () => void;
}

export function Footer({rsvpCount, onOpenSummary}: FooterProps) {
  return (
    <footer className="py-16 px-6 border-t border-[var(--hairline)] bg-[var(--paper-bg)]">
      <div className="max-w-4xl mx-auto text-center">
        <p className="font-script text-5xl sm:text-6xl text-[var(--ink-primary)] font-normal">
          {COUPLE.bride} &amp; {COUPLE.groom}
        </p>
        <p className="mt-2 text-lg text-[var(--ink-secondary)]">
          {COUPLE.dateReadable} · {COUPLE.venueShort} · {COUPLE.city}
        </p>

        <OliveSprigDivider className="my-8" />

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[15px] text-[var(--ink-secondary)]">
          <a href="#historia" className="hover:text-[var(--ink-primary)] whitespace-nowrap">
            Historia
          </a>
          <a href="#lugares" className="hover:text-[var(--ink-primary)] whitespace-nowrap">
            Lugares
          </a>
          <a href="#programa" className="hover:text-[var(--ink-primary)] whitespace-nowrap">
            Programa
          </a>
          <a href="#detalles" className="hover:text-[var(--ink-primary)] whitespace-nowrap">
            Detalles
          </a>
          <a href="#regalo" className="hover:text-[var(--ink-primary)] whitespace-nowrap">
            Regalo
          </a>
          <a href="#rsvp" className="hover:text-[var(--ink-primary)] whitespace-nowrap">
            RSVP
          </a>
        </div>

        <div className="mt-8 space-y-2 text-sm text-[var(--ink-muted)]">
          <p>
            ¿Dudas o preguntas? Escríbenos a{' '}
            <a
              href={`mailto:${COUPLE.contactEmail}`}
              className="underline decoration-[var(--hairline)] hover:text-[var(--ink-primary)]"
            >
              {COUPLE.contactEmail}
            </a>{' '}
            o llama al {COUPLE.contactPhoneBride} / {COUPLE.contactPhoneGroom}.
          </p>
          <p className="pt-2">
            <button
              type="button"
              onClick={onOpenSummary}
              className="border-b border-[var(--hairline)] pb-0.5 hover:border-[var(--wash-primary)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer tabular-nums"
            >
              Panel de novios ({rsvpCount})
            </button>
          </p>
        </div>
      </div>
    </footer>
  );
}
