import {useState} from 'react';
import {Flower2} from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-8 text-center ${wrapperClassName}`}
        style={{
          background:
            'radial-gradient(ellipse at 30% 35%, var(--wash-primary-soft), transparent 70%), radial-gradient(ellipse at 70% 70%, var(--wash-secondary-soft), transparent 70%), var(--paper-surface)',
        }}
        role="img"
        aria-label={alt}
      >
        <Flower2
          className="w-8 h-8 mb-3 opacity-60"
          style={{color: 'var(--wash-primary-deep)'}}
        />
        <p className="text-sm text-[var(--ink-secondary)] max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <div className={wrapperClassName}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
}
