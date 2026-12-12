import { useState } from 'react';
import { ImageIcon } from 'lucide-react';

interface SmartImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackClassName?: string;
  placeholderLabel?: string;
  fallbackText?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackClassName = '',
  placeholderLabel,
  fallbackText,
  priority = false,
  width,
  height,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);
  const trimmedSrc = src?.trim() ?? '';

  if (!trimmedSrc || hasError) {
    if (fallbackText) {
      return (
        <div
          className={`flex items-center justify-center bg-[#E6282B] text-white font-extrabold text-center px-4 py-3 text-sm sm:text-base uppercase tracking-wide ${fallbackClassName}`}
        >
          {fallbackText}
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-400/40 bg-slate-800/30 p-4 text-center text-xs text-slate-300 ${fallbackClassName}`}
      >
        <ImageIcon className="h-6 w-6 opacity-60" aria-hidden="true" />
        {placeholderLabel && (
          <span className="font-medium opacity-80">{placeholderLabel}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={trimmedSrc}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
