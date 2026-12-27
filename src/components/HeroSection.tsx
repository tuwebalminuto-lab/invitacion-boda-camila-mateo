import {useEffect, useState} from 'react';
import {Mail, RotateCcw} from 'lucide-react';
import {COUPLE, WEDDING_IMAGES} from '../data/weddingData';
import {OliveSprigDivider} from './BotanicalDividers';
import {SafeImage} from './SafeImage';

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function getCountdown(targetIso: string): CountdownParts {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return {days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true};
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return {days, hours, minutes, seconds, arrived: false};
}

interface HeroSectionProps {
  revealActive?: boolean;
  onReplayEnvelope?: () => void;
}

export function HeroSection({revealActive = true, onReplayEnvelope}: HeroSectionProps) {
  const [countdown, setCountdown] = useState<CountdownParts>(() => getCountdown(COUPLE.dateISO));
  const [photoFailed, setPhotoFailed] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getCountdown(COUPLE.dateISO));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      id="inicio"
      className="relative overflow-hidden paper-grain pt-2 pb-16 sm:pt-4 sm:pb-24"
    >
      {/* Main portada canvas: live watercolor explosion + gradually revealed couple photo + overlapping calligraphic names */}
      <div className="relative z-10 max-w-6xl mx-auto px-3 sm:px-6">
        {!revealActive ? (
          <div className="relative w-full max-w-5xl mx-auto aspect-[4/3] sm:aspect-[16/10]" aria-hidden="true" />
        ) : (
        <div key={replayKey} className="relative w-full max-w-5xl mx-auto">
          {/* Dynamic palette-tinted watercolor explosion clouds blooming outward */}
          <div
            className="pointer-events-none select-none absolute -inset-x-6 -inset-y-4 sm:-inset-x-10 sm:-inset-y-8 animate-splash-drift"
            aria-hidden="true"
          >
            <svg viewBox="0 0 1200 760" fill="none" className="w-full h-full overflow-visible">
              <defs>
                <filter id="splash-bleed" x="-20%" y="-20%" width="140%" height="140%">
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.014"
                    numOctaves="4"
                    seed="19"
                    result="turbulence"
                  />
                  <feDisplacementMap
                    in="SourceGraphic"
                    in2="turbulence"
                    scale="54"
                    xChannelSelector="R"
                    yChannelSelector="G"
                  />
                </filter>
              </defs>
              <g filter="url(#splash-bleed)">
                <ellipse
                  cx="290"
                  cy="275"
                  rx="245"
                  ry="185"
                  fill="var(--wash-primary)"
                  fillOpacity="0.32"
                />
                <ellipse
                  cx="910"
                  cy="315"
                  rx="255"
                  ry="195"
                  fill="var(--wash-secondary)"
                  fillOpacity="0.28"
                />
                <ellipse
                  cx="610"
                  cy="545"
                  rx="365"
                  ry="145"
                  fill="var(--wash-primary)"
                  fillOpacity="0.24"
                />
                <ellipse
                  cx="420"
                  cy="525"
                  rx="215"
                  ry="125"
                  fill="var(--wash-accent)"
                  fillOpacity="0.32"
                />
                <ellipse
                  cx="780"
                  cy="170"
                  rx="190"
                  ry="125"
                  fill="var(--wash-blush)"
                  fillOpacity="0.95"
                />
              </g>
              {/* Crisp delicate watercolor splatter droplets reacting to active palette */}
              <g fill="var(--wash-primary)" className="brush-reveal-drop">
                <circle cx="96" cy="242" r="7.5" fillOpacity="0.4" />
                <circle cx="132" cy="196" r="4.5" fillOpacity="0.48" />
                <circle cx="116" cy="488" r="8" fillOpacity="0.34" />
                <circle cx="88" cy="516" r="3.5" fillOpacity="0.45" />
                <circle cx="1086" cy="212" r="6.5" fillOpacity="0.38" />
                <circle cx="1058" cy="166" r="3.8" fillOpacity="0.46" />
                <circle cx="1094" cy="492" r="7.5" fillOpacity="0.34" />
                <circle cx="1032" cy="542" r="4.2" fillOpacity="0.44" />
                <circle cx="240" cy="112" r="5.5" fillOpacity="0.36" />
                <circle cx="948" cy="108" r="5.5" fillOpacity="0.34" />
              </g>
              <g fill="var(--wash-secondary)" className="brush-reveal-drop">
                <circle cx="164" cy="566" r="6.5" fillOpacity="0.38" />
                <circle cx="204" cy="596" r="3.8" fillOpacity="0.42" />
                <circle cx="1008" cy="598" r="5.5" fillOpacity="0.38" />
                <circle cx="1056" cy="396" r="4.2" fillOpacity="0.36" />
                <circle cx="144" cy="368" r="4.5" fillOpacity="0.36" />
                <circle cx="342" cy="96" r="4.2" fillOpacity="0.38" />
                <circle cx="852" cy="88" r="4.5" fillOpacity="0.35" />
              </g>
            </svg>
          </div>

          {/* Watercolor explosion wash texture subtly blended underneath */}
          <div
            className="pointer-events-none select-none absolute -inset-4 sm:-inset-8 flex items-center justify-center opacity-50 animate-splash-drift"
            aria-hidden="true"
          >
            <img
              src={WEDDING_IMAGES.watercolorBurst}
              alt=""
              loading="eager"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover aquarelle-blend"
            />
          </div>

          {/* Gradually revealed couple photo masked in expanding wet watercolor brushstrokes */}
          <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden">
            {photoFailed ? (
              <div
                className="w-full h-full flex items-center justify-center"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, var(--wash-primary-soft), var(--wash-secondary-soft), transparent)',
                }}
              />
            ) : (
              <svg
                viewBox="0 0 1200 760"
                className="w-full h-full block"
                role="img"
                aria-label="Fotografía de Camila y Mateo abrazados y riendo entre olivos al atardecer rodeados de pinceladas de acuarela"
              >
                <defs>
                  <filter id="aquarelle-edge-filter" x="-15%" y="-15%" width="130%" height="130%">
                    <feTurbulence
                      type="fractalNoise"
                      baseFrequency="0.015 0.018"
                      numOctaves="4"
                      seed="7"
                      result="noise"
                    />
                    <feDisplacementMap
                      in="SourceGraphic"
                      in2="noise"
                      scale="58"
                      xChannelSelector="R"
                      yChannelSelector="G"
                      result="displaced"
                    />
                    <feGaussianBlur in="displaced" stdDeviation="2.2" />
                  </filter>

                  <mask id="aquarelle-brush-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="760">
                    <rect width="1200" height="760" fill="black" />
                    <g filter="url(#aquarelle-edge-filter)">
                      {/* Center blooms first revealing the embracing couple, then surrounding washes spread outward */}
                      <ellipse cx="600" cy="365" rx="485" ry="295" fill="white" className="brush-reveal-1" />
                      <ellipse
                        cx="345"
                        cy="340"
                        rx="235"
                        ry="195"
                        fill="white"
                        transform="rotate(-14 345 340)"
                        className="brush-reveal-2"
                      />
                      <ellipse
                        cx="860"
                        cy="355"
                        rx="240"
                        ry="190"
                        fill="white"
                        transform="rotate(12 860 355)"
                        className="brush-reveal-3"
                      />
                      <ellipse cx="595" cy="185" rx="300" ry="118" fill="white" className="brush-reveal-4" />
                      <ellipse cx="600" cy="565" rx="360" ry="110" fill="white" className="brush-reveal-4" />
                      {/* Outer delicate paint splash droplets appearing last */}
                      <circle cx="118" cy="245" r="24" fill="white" className="brush-reveal-drop" />
                      <circle cx="165" cy="535" r="20" fill="white" className="brush-reveal-drop" />
                      <circle cx="1082" cy="260" r="22" fill="white" className="brush-reveal-drop" />
                      <circle cx="1028" cy="548" r="19" fill="white" className="brush-reveal-drop" />
                      <circle cx="272" cy="128" r="16" fill="white" className="brush-reveal-drop" />
                      <circle cx="932" cy="134" r="17" fill="white" className="brush-reveal-drop" />
                      <circle cx="88" cy="398" r="11" fill="white" className="brush-reveal-drop" />
                      <circle cx="1114" cy="410" r="12" fill="white" className="brush-reveal-drop" />
                    </g>
                  </mask>

                  <linearGradient id="aquarelle-bottom-veil" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FAF8F4" stopOpacity="0" />
                    <stop offset="38%" stopColor="#FAF8F4" stopOpacity="0.28" />
                    <stop offset="72%" stopColor="#FAF8F4" stopOpacity="0.82" />
                    <stop offset="100%" stopColor="#FAF8F4" stopOpacity="0.98" />
                  </linearGradient>
                </defs>

                <g mask="url(#aquarelle-brush-mask)">
                  <image
                    href={WEDDING_IMAGES.heroCouplePhoto}
                    x="0"
                    y="0"
                    width="1200"
                    height="760"
                    preserveAspectRatio="xMidYMin slice"
                    className="animate-gentle-zoom"
                    style={{transformBox: 'fill-box', transformOrigin: '50% 35%'}}
                    onError={() => setPhotoFailed(true)}
                  />
                  {/* Luminous feathered veil beneath the couple names */}
                  <rect x="0" y="390" width="1200" height="370" fill="url(#aquarelle-bottom-veil)" />
                </g>
              </svg>
            )}

            {/* Overlaid calligraphic names emerging softly after the couple appears */}
            <div className="absolute inset-x-0 bottom-4 sm:bottom-9 lg:bottom-11 px-4 text-center">
              <p
                className="text-xs sm:text-[15px] tracking-[0.28em] font-semibold mb-1.5 sm:mb-2 animate-text-reveal"
                style={{color: 'var(--wash-primary-deep)'}}
              >
                Nos casamos
              </p>

              <h1 className="font-script text-[52px] sm:text-[84px] lg:text-[106px] leading-[0.94] font-normal text-[var(--ink-primary)] tracking-normal animate-text-reveal">
                <span className="inline">{COUPLE.bride}</span>
                <span
                  className="font-serif-editorial italic text-3xl sm:text-5xl lg:text-6xl mx-2 sm:mx-4 align-middle font-light"
                  style={{color: 'var(--wash-primary-deep)'}}
                >
                  &amp;
                </span>
                <span className="inline">{COUPLE.groom}</span>
              </h1>

              <div className="mt-2 sm:mt-3 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 text-[15px] sm:text-xl font-medium text-[var(--ink-primary)]/85 animate-meta-reveal">
                <span>{COUPLE.dayOfWeek}, {COUPLE.dateReadable}</span>
                <span aria-hidden="true" className="opacity-50">·</span>
                <span>{COUPLE.venueShort}</span>
                <span aria-hidden="true" className="opacity-50">·</span>
                <span>{COUPLE.city}</span>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* Countdown, CTA & Finca watercolor resting cleanly beneath the portada */}
        <div className="mt-3 sm:mt-5 text-center max-w-3xl mx-auto px-4">
          <div className="mb-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {onReplayEnvelope ? (
              <button
                type="button"
                onClick={onReplayEnvelope}
                className="inline-flex items-center gap-1.5 text-sm text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5" />
                Ver sobre vintage
              </button>
            ) : null}
            {onReplayEnvelope ? (
              <span aria-hidden="true" className="text-[var(--hairline)] hidden sm:inline">·</span>
            ) : null}
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              className="inline-flex items-center gap-1.5 text-sm text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Repetir aparición en acuarela
            </button>
          </div>

          <OliveSprigDivider className="mb-7" />

          {/* Live countdown in clean tabular serif numerals */}
          <div
            aria-label="Cuenta atrás para la boda"
            className="inline-grid grid-cols-4 divide-x divide-[var(--hairline)] max-w-lg w-full mx-auto py-2"
          >
            {countdown.arrived ? (
              <p className="col-span-4 font-serif-editorial italic text-2xl text-[var(--wash-primary-deep)]">
                ¡Ha llegado el gran día!
              </p>
            ) : (
              <>
                <div className="px-2 sm:px-5 text-center">
                  <div className="tabular-nums text-3xl sm:text-4xl font-medium text-[var(--ink-primary)] leading-none">
                    {countdown.days}
                  </div>
                  <div className="mt-2 text-xs sm:text-sm tracking-[0.16em] text-[var(--ink-muted)]">
                    Días
                  </div>
                </div>
                <div className="px-2 sm:px-5 text-center">
                  <div className="tabular-nums text-3xl sm:text-4xl font-medium text-[var(--ink-primary)] leading-none">
                    {pad(countdown.hours)}
                  </div>
                  <div className="mt-2 text-xs sm:text-sm tracking-[0.16em] text-[var(--ink-muted)]">
                    Horas
                  </div>
                </div>
                <div className="px-2 sm:px-5 text-center">
                  <div className="tabular-nums text-3xl sm:text-4xl font-medium text-[var(--ink-primary)] leading-none">
                    {pad(countdown.minutes)}
                  </div>
                  <div className="mt-2 text-xs sm:text-sm tracking-[0.16em] text-[var(--ink-muted)]">
                    Minutos
                  </div>
                </div>
                <div className="px-2 sm:px-5 text-center">
                  <div className="tabular-nums text-3xl sm:text-4xl font-medium text-[var(--ink-primary)] leading-none">
                    {pad(countdown.seconds)}
                  </div>
                  <div className="mt-2 text-xs sm:text-sm tracking-[0.16em] text-[var(--ink-muted)]">
                    Segundos
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Single primary CTA + quiet secondary text link */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <a
              href="#rsvp"
              className="inline-flex items-center justify-center px-8 py-3 text-[16px] font-medium text-white rounded-sm whitespace-nowrap transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--wash-primary)]"
              style={{backgroundColor: 'var(--wash-primary-deep)'}}
            >
              Confirmar asistencia
            </a>
            <a
              href="#programa"
              className="text-[16px] font-medium text-[var(--ink-secondary)] border-b border-[var(--hairline)] pb-0.5 hover:text-[var(--ink-primary)] hover:border-[var(--wash-primary)] transition-colors whitespace-nowrap"
            >
              Ver programa del día
            </a>
          </div>

          {/* Iconic Aquarelle venue estate illustration resting beneath the cover */}
          <div className="mt-14 sm:mt-16 max-w-3xl mx-auto">
            <div className="relative overflow-hidden">
              <SafeImage
                src={WEDDING_IMAGES.venueFinca}
                alt="Ilustración en acuarela de Finca Los Olivos rodeada de olivos y cipreses en Segovia"
                loading="eager"
                wrapperClassName="w-full"
                className="w-full h-auto max-h-[400px] object-cover aquarelle-blend aquarelle-vignette mx-auto"
              />
            </div>
            <p className="mt-2 text-sm italic text-[var(--ink-muted)]">
              Acuarela de Finca Los Olivos · Segovia
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
