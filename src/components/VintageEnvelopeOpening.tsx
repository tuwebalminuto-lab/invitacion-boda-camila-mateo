import {useEffect, useRef, useState} from 'react';
import {COUPLE, WEDDING_IMAGES} from '../data/weddingData';

type OpeningStage = 'closed' | 'flap' | 'card' | 'fading';

interface VintageEnvelopeOpeningProps {
  onRevealStart?: () => void;
  onOpened: () => void;
}

const PAPER_TEXTURE_STYLE = {
  backgroundImage: `url(${WEDDING_IMAGES.vintagePaper})`,
  backgroundSize: '420px 420px',
};

export function VintageEnvelopeOpening({onRevealStart, onOpened}: VintageEnvelopeOpeningProps) {
  const [stage, setStage] = useState<OpeningStage>('closed');
  const [typedLength, setTypedLength] = useState(0);
  const timersRef = useRef<number[]>([]);
  const fullTagline = '20 de septiembre de 2027 · Segovia';

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  // Typewriter reveal while the vintage card slides up
  useEffect(() => {
    if (stage !== 'card') return;
    let i = 0;
    const interval = window.setInterval(() => {
      i += 1;
      setTypedLength(i);
      if (i >= fullTagline.length) {
        window.clearInterval(interval);
      }
    }, 32);
    return () => window.clearInterval(interval);
  }, [stage, fullTagline.length]);

  const handleOpen = () => {
    if (stage !== 'closed') return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onRevealStart?.();
      onOpened();
      return;
    }

    setStage('flap');

    const t1 = window.setTimeout(() => {
      setStage('card');
    }, 820);

    const t2 = window.setTimeout(() => {
      onRevealStart?.();
      setStage('fading');
    }, 2500);

    const t3 = window.setTimeout(() => {
      onOpened();
    }, 3250);

    timersRef.current.push(t1, t2, t3);
  };

  const isFlapOpen = stage === 'flap' || stage === 'card' || stage === 'fading';
  const isCardOut = stage === 'card' || stage === 'fading';
  const isFading = stage === 'fading';

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center px-4 sm:px-6 py-8 transition-opacity duration-700 ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        backgroundColor: '#DDD5C7',
        backgroundImage:
          'radial-gradient(ellipse 75% 65% at 50% 42%, #ECE6DA 0%, #DFD7C8 58%, #C9BFAE 100%)',
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`Abrir invitación de boda de ${COUPLE.monogram}`}
    >
      {/* Subtle vintage paper fiber grain across the table backdrop */}
      <div
        className="pointer-events-none fixed inset-0 opacity-25 mix-blend-multiply"
        style={PAPER_TEXTURE_STYLE}
        aria-hidden="true"
      />

      {/* Quiet addressee caption above */}
      <div
        className={`relative z-20 text-center mb-8 sm:mb-11 transition-all duration-600 ${
          isFlapOpen ? 'opacity-0 -translate-y-3' : 'opacity-100 translate-y-0'
        }`}
      >
        <p className="font-mono text-[11px] sm:text-xs tracking-[0.28em] text-[#5B4F43]">
          Invitación personal
        </p>
        <p className="mt-2 font-script text-4xl sm:text-5xl text-[#2E2924] leading-none">
          {COUPLE.bride} &amp; {COUPLE.groom}
        </p>
      </div>

      {/* True 3D physical vintage envelope crafted with real cotton-rag paper texture & real melted wax seal photo */}
      <button
        type="button"
        onClick={handleOpen}
        disabled={stage !== 'closed'}
        aria-label="Pulsa el sello de lacre para abrir el sobre vintage"
        className={`relative z-10 w-full max-w-[350px] sm:max-w-[520px] aspect-[1.46/1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-[#7D2E29] rounded-[2px] transition-transform duration-700 ease-out ${
          stage === 'closed'
            ? 'cursor-pointer hover:-translate-y-1 hover:scale-[1.012]'
            : 'cursor-default'
        } ${isFading ? 'translate-y-8 scale-[1.04]' : ''}`}
        style={{perspective: '1800px'}}
      >
        {/* Grounded table shadow beneath the physical envelope */}
        <div
          className="absolute -bottom-5 inset-x-4 h-12 rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(48,38,28,0.34) 0%, rgba(48,38,28,0.12) 56%, transparent 78%)',
          }}
          aria-hidden="true"
        />

        {/* Envelope Body */}
        <div
          className="relative w-full h-full rounded-[2px]"
          style={{
            transformStyle: 'preserve-3d',
            boxShadow:
              '0 18px 40px -16px rgba(42, 33, 24, 0.36), 0 0 0 1px rgba(72, 58, 44, 0.14)',
          }}
        >
          {/* Inner back wall with authentic vintage watercolor botanical liner */}
          <div
            className="absolute inset-0 overflow-hidden rounded-[2px]"
            style={{
              backgroundColor: '#E5DDD0',
              ...PAPER_TEXTURE_STYLE,
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(64,50,38,0.18) 0%, rgba(64,50,38,0.06) 45%, rgba(255,252,245,0.2) 100%)',
              }}
            />
            <img
              src={WEDDING_IMAGES.heroFlorals}
              alt=""
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-top opacity-65 mix-blend-multiply"
            />
          </div>

          {/* Torn-edge Vintage Invitation Card sliding physically upward out of the pocket */}
          <div
            className="absolute left-[6.5%] right-[6.5%] top-[8%] bottom-[7%] flex flex-col items-center justify-center text-center px-5 py-4 rounded-[2px]"
            style={{
              backgroundColor: '#FAF7F0',
              backgroundImage: `url(${WEDDING_IMAGES.vintagePaper})`,
              backgroundSize: '360px 360px',
              boxShadow:
                '0 14px 32px -12px rgba(40, 30, 22, 0.32), 0 0 0 1px rgba(72, 58, 44, 0.1)',
              transform: isCardOut
                ? 'translateY(-46%) scale(1.03)'
                : 'translateY(3%) scale(0.985)',
              transition: 'transform 1150ms cubic-bezier(0.22, 1, 0.36, 1)',
              zIndex: isCardOut ? 32 : 12,
            }}
          >
            {/* Vintage hairline frame inside card */}
            <div className="w-full h-full border border-[#8E7D6A]/35 px-4 py-4 flex flex-col items-center justify-center bg-[#FAF8F3]/60">
              <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.26em] text-[#7D2E29]">
                NOS CASAMOS
              </span>

              <span className="mt-2 font-script text-[38px] sm:text-[54px] text-[#2C2621] leading-none">
                {COUPLE.bride}
                <span className="font-serif-editorial italic text-2xl sm:text-3xl mx-2 text-[#7D2E29]">
                  &amp;
                </span>
                {COUPLE.groom}
              </span>

              <svg
                width="64"
                height="16"
                viewBox="0 0 64 16"
                fill="none"
                className="my-2.5 text-[#7D2E29]/60"
                aria-hidden="true"
              >
                <path d="M2 8H24M40 8H62" stroke="currentColor" strokeWidth="0.7" />
                <ellipse cx="29" cy="6" rx="3.2" ry="1.5" transform="rotate(-22 29 6)" fill="currentColor" fillOpacity="0.35" />
                <ellipse cx="35" cy="10" rx="3.2" ry="1.5" transform="rotate(20 35 10)" fill="currentColor" fillOpacity="0.35" />
                <circle cx="32" cy="8" r="1.3" fill="currentColor" />
              </svg>

              {/* Typewriter reveal line */}
              <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.06em] text-[#5B4F43] min-h-[16px]">
                {isCardOut ? fullTagline.slice(0, typedLength) : ''}
                {isCardOut && typedLength < fullTagline.length ? (
                  <span className="inline-block w-px h-3 bg-[#7D2E29] ml-0.5 align-middle" />
                ) : null}
              </span>
            </div>
          </div>

          {/* Left side folded real-paper flap */}
          <div
            className="absolute inset-0 pointer-events-none rounded-[2px]"
            style={{
              zIndex: 20,
              clipPath: 'polygon(0 0, 52% 52%, 0 100%)',
              ...PAPER_TEXTURE_STYLE,
              filter: 'brightness(0.97) drop-shadow(1px 0 2px rgba(42,32,22,0.12))',
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(125deg, rgba(255,252,245,0.22) 0%, rgba(110,92,72,0.14) 100%)',
              }}
            />
          </div>

          {/* Right side folded real-paper flap */}
          <div
            className="absolute inset-0 pointer-events-none rounded-[2px]"
            style={{
              zIndex: 21,
              clipPath: 'polygon(100% 0, 48% 52%, 100% 100%)',
              ...PAPER_TEXTURE_STYLE,
              filter: 'brightness(0.94) drop-shadow(-1px 0 2px rgba(42,32,22,0.12))',
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(235deg, rgba(255,252,245,0.15) 0%, rgba(92,75,58,0.18) 100%)',
              }}
            />
          </div>

          {/* Bottom folded real-paper flap */}
          <div
            className="absolute inset-0 pointer-events-none rounded-[2px]"
            style={{
              zIndex: 22,
              clipPath: 'polygon(0 100%, 50% 44%, 100% 100%)',
              ...PAPER_TEXTURE_STYLE,
              filter: 'brightness(0.985) drop-shadow(0 -2px 5px rgba(42,32,22,0.16))',
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(255,252,245,0.25) 0%, rgba(98,80,62,0.12) 100%)',
              }}
            />
          </div>

          {/* Crisp physical fold crease hairlines */}
          <svg
            viewBox="0 0 520 356"
            fill="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{zIndex: 23}}
            aria-hidden="true"
          >
            <path d="M0 356 L260 156 L520 356" stroke="rgba(68,52,38,0.14)" strokeWidth="1" />
            <path d="M0 356 L260 156 L520 356" stroke="rgba(255,252,245,0.4)" strokeWidth="0.7" transform="translate(0 1)" />
          </svg>

          {/* Top triangular 3D flap with real cotton paper outside & floral watercolor liner inside */}
          <div
            className="absolute inset-x-0 top-0 h-[56%] origin-top pointer-events-none"
            style={{
              transformStyle: 'preserve-3d',
              transform: isFlapOpen ? 'rotateX(176deg)' : 'rotateX(0deg)',
              transition: 'transform 950ms cubic-bezier(0.32, 0.08, 0.24, 1)',
              zIndex: isCardOut ? 10 : 35,
            }}
          >
            {/* Outer face (real cotton paper) */}
            <div
              className="absolute inset-0"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                ...PAPER_TEXTURE_STYLE,
                filter: 'brightness(1.02) drop-shadow(0 6px 12px rgba(42,32,22,0.22))',
              }}
            >
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(255,252,245,0.28) 0%, rgba(110,92,72,0.12) 100%)',
                }}
              />
            </div>

            {/* Inner liner face (revealed as the flap folds upward in 3D!) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{
                transform: 'rotateX(180deg)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                backgroundColor: '#EFECE3',
                ...PAPER_TEXTURE_STYLE,
              }}
            >
              <img
                src={WEDDING_IMAGES.heroFlorals}
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center opacity-85 mix-blend-multiply"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(125,46,41,0.08) 0%, transparent 60%)',
                }}
              />
            </div>
          </div>

          {/* REAL photographed burgundy melted wax seal pressed right onto the flap tip */}
          <div
            className={`absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 w-[92px] h-[92px] sm:w-[116px] sm:h-[116px] pointer-events-none transition-all duration-500 ease-out ${
              isFlapOpen ? 'opacity-0 scale-115 -translate-y-[65%]' : 'opacity-100 scale-100'
            }`}
            style={{zIndex: 40}}
            aria-hidden="true"
          >
            <img
              src={WEDDING_IMAGES.vintageWaxSeal}
              alt=""
              loading="eager"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain mix-blend-multiply"
              style={{
                filter: 'drop-shadow(0 6px 10px rgba(42,22,18,0.28))',
              }}
            />
          </div>
        </div>
      </button>

      {/* Tactile quiet prompt below the envelope */}
      <div
        className={`relative z-20 mt-10 sm:mt-12 text-center transition-all duration-500 ${
          isFlapOpen ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
        }`}
      >
        <p className="font-mono text-[11px] sm:text-xs tracking-[0.22em] text-[#5B4F43]">
          Toca el sello de lacre para abrir
        </p>
      </div>
    </div>
  );
}
