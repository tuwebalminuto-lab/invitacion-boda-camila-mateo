import {useState, useEffect} from 'react';
import {Menu, X} from 'lucide-react';
import {COUPLE} from '../data/weddingData';

const NAV_LINKS = [
  {href: '#historia', label: 'Historia'},
  {href: '#lugares', label: 'Lugares'},
  {href: '#programa', label: 'Programa'},
  {href: '#detalles', label: 'Detalles'},
  {href: '#regalo', label: 'Regalo'},
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-[var(--paper-bg)]/95 backdrop-blur-md border-b border-[var(--hairline)]'
          : 'bg-[var(--paper-bg)]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#inicio"
          className="font-serif-editorial text-xl sm:text-2xl font-medium tracking-wide text-[var(--ink-primary)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wash-primary)] rounded-sm"
        >
          {COUPLE.monogram}
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-[16px] font-medium text-[var(--ink-secondary)]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[var(--ink-primary)] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[var(--wash-primary)] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wash-primary)] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#rsvp"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-[15px] font-medium text-white rounded-sm whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--wash-primary)]"
            style={{backgroundColor: 'var(--wash-primary-deep)'}}
          >
            Confirmar asistencia
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[var(--ink-primary)] rounded-sm hover:bg-[var(--paper-surface)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wash-primary)]"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen ? (
        <div className="md:hidden bg-[var(--paper-bg)] border-b border-[var(--hairline)] px-5 pb-6 pt-2 animate-soft-in">
          <nav className="flex flex-col divide-y divide-[var(--hairline)]" aria-label="Menú móvil">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3 text-lg text-[var(--ink-primary)] whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#rsvp"
            onClick={handleLinkClick}
            className="mt-4 w-full inline-flex items-center justify-center px-5 py-3 text-[16px] font-medium text-white rounded-sm whitespace-nowrap"
            style={{backgroundColor: 'var(--wash-primary-deep)'}}
          >
            Confirmar asistencia
          </a>
        </div>
      ) : null}
    </header>
  );
}
