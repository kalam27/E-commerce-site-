import { useEffect, useState } from 'react';
import { Package } from 'lucide-react';
import { DEFAULT_PRODUCT_IMAGE } from '../data/catalog';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  loading = 'eager',
}: ResilientImageProps) {
  const [imgSrc, setImgSrc] = useState(src || DEFAULT_PRODUCT_IMAGE);
  const [fallbackFailed, setFallbackFailed] = useState(false);

  useEffect(() => {
    setImgSrc(src || DEFAULT_PRODUCT_IMAGE);
    setFallbackFailed(false);
  }, [src]);

  if (fallbackFailed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-slate-100 text-slate-400 p-4 text-center rounded-lg ${className}`}
        role="img"
        aria-label={alt}
      >
        <Package className="w-8 h-8 text-slate-400" strokeWidth={1.6} />
        <span className="text-xs font-medium text-slate-500 line-clamp-2 max-w-[160px]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => {
        if (imgSrc !== DEFAULT_PRODUCT_IMAGE) {
          setImgSrc(DEFAULT_PRODUCT_IMAGE);
        } else {
          setFallbackFailed(true);
        }
      }}
      className={className}
    />
  );
}
