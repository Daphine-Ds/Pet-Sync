import React, { useState } from 'react';
import { PawPrint, User } from 'lucide-react';

interface ImgWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackType?: 'pet' | 'user';
  fallbackLabel?: string;
}

export function ImgWithFallback({
  src,
  alt,
  className = '',
  fallbackType = 'pet',
  fallbackLabel,
  ...rest
}: ImgWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    const initials = (fallbackLabel || alt || 'PS')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('');

    return (
      <div
        role="img"
        aria-label={alt || 'Imagem PetSync'}
        className={`flex flex-col items-center justify-center bg-azul-claro-tint text-on-azul-claro-tint select-none ${className}`}
      >
        {fallbackType === 'user' ? (
          <User className="w-6 h-6 opacity-80" aria-hidden="true" />
        ) : (
          <PawPrint className="w-6 h-6 opacity-80" aria-hidden="true" />
        )}
        {initials && (
          <span className="font-label text-[10px] font-semibold mt-0.5 tracking-tight">
            {initials}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}
