import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
  objectPosition?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  fallbackTitle,
  loading = 'lazy',
  objectPosition = 'center',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F8F9FA] via-[#EAF6F5] to-[#E3EBF3] text-[#142B45] p-6 text-center ${wrapperClassName}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="w-6 h-6 text-[#2C8C84]" strokeWidth={1.5} />
        <span className="text-sm font-medium text-[#142B45]/80">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F3F6F9] ${wrapperClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        style={{ objectPosition }}
        className={`w-full h-full object-cover ${className}`}
      />
    </div>
  );
}
