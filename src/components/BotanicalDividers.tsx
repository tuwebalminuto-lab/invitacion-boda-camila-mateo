export function OliveSprigDivider({className = ''}: {className?: string}) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px w-14 sm:w-24 bg-[var(--hairline)]" />
      <svg
        width="54"
        height="18"
        viewBox="0 0 54 18"
        fill="none"
        className="shrink-0"
        style={{color: 'var(--wash-secondary)'}}
      >
        <path
          d="M2 10.5C12 8.2 21 8.5 27 9C33 9.5 42 9.8 52 7.5"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <ellipse
          cx="14"
          cy="6"
          rx="4.2"
          ry="2"
          transform="rotate(-18 14 6)"
          fill="currentColor"
          fillOpacity="0.24"
          stroke="currentColor"
          strokeWidth="0.85"
        />
        <ellipse
          cx="22"
          cy="12.5"
          rx="4.2"
          ry="2"
          transform="rotate(20 22 12.5)"
          fill="currentColor"
          fillOpacity="0.2"
          stroke="currentColor"
          strokeWidth="0.85"
        />
        <ellipse
          cx="32"
          cy="5.5"
          rx="4.2"
          ry="2"
          transform="rotate(-22 32 5.5)"
          fill="currentColor"
          fillOpacity="0.26"
          stroke="currentColor"
          strokeWidth="0.85"
        />
        <ellipse
          cx="40"
          cy="12"
          rx="4"
          ry="1.9"
          transform="rotate(18 40 12)"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeWidth="0.85"
        />
        <circle cx="27" cy="9" r="1.5" fill="var(--wash-primary)" fillOpacity="0.55" />
      </svg>
      <span className="h-px w-14 sm:w-24 bg-[var(--hairline)]" />
    </div>
  );
}

export function WatercolorBrushStroke({className = ''}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 260 22"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M8 12C45 6 88 15 130 10C172 5 215 14 252 9"
        stroke="var(--wash-primary)"
        strokeOpacity="0.28"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M28 13C74 9 118 14 166 10C201 7 224 12 242 10"
        stroke="var(--wash-secondary)"
        strokeOpacity="0.22"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'center',
}: {
  kicker: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}) {
  const alignment = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';
  return (
    <div className={`flex flex-col max-w-2xl ${alignment}`}>
      <p
        className="text-sm tracking-[0.22em] font-medium mb-2"
        style={{color: 'var(--wash-primary-deep)'}}
      >
        {kicker}
      </p>
      <h2 className="font-script text-5xl sm:text-6xl leading-[1.08] text-[var(--ink-primary)] font-normal">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-lg sm:text-[19px] leading-relaxed text-[var(--ink-secondary)]">
          {subtitle}
        </p>
      ) : null}
      <OliveSprigDivider className={`mt-6 ${align === 'left' ? 'justify-start' : ''}`} />
    </div>
  );
}
