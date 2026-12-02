import { useState } from 'react';

interface BottleImageProps {
  src: string;
  alt: string;
  label: string;
  tintColor?: string;
  className?: string;
  priority?: boolean;
}

export function BottleImage({
  src,
  alt,
  label,
  tintColor = '#F4F0E4',
  className = '',
  priority = false,
}: BottleImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-lg border border-[#E6E2D8] p-6 text-center ${className}`}
        style={{ backgroundColor: tintColor }}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 h-20 w-10 rounded-t-md rounded-b-xl border border-[#1C1B18]/15 bg-white/80 shadow-xs" />
        <span className="font-serif text-base font-medium text-[#1C1B18]">{label}</span>
        <span className="mt-1 text-xs text-[#5E5B53]">Tish Yogurt · 350 ml</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
