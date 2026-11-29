import { useState } from 'react';
import { buildImageUrl, buildSrcSet } from '@/utils/image';
import { cn } from '@/utils/cn';

/**
 * Lazy-loaded, responsive image with a soft shimmer while loading and an
 * on-brand fallback if the image cannot be loaded.
 */
export default function SmartImage({
  src,
  alt,
  className,
  imgClassName,
  sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
  width = 1200,
  priority = false,
  ...props
}) {
  const [status, setStatus] = useState('loading');
  // Callers may position the wrapper themselves (e.g. "absolute inset-0").
  const isPositioned = /\b(absolute|fixed)\b/.test(className || '');

  return (
    <div className={cn(!isPositioned && 'relative', 'overflow-hidden bg-surface-alt', className)}>
      {status === 'loading' && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-beige via-ivory to-beige dark:from-surface-alt dark:via-surface dark:to-surface-alt" aria-hidden="true" />
      )}

      {status === 'error' ? (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-maroon-700 via-maroon-600 to-maroon-800"
        >
          <svg viewBox="0 0 24 24" className="h-12 w-12 text-gold-300/70" fill="currentColor" aria-hidden="true">
            <path d="M12 3c1.8 3 4.5 4.8 4.5 8.2A4.5 4.5 0 0 1 12 15.7a4.5 4.5 0 0 1-4.5-4.5C7.5 7.8 10.2 6 12 3Z" />
          </svg>
        </div>
      ) : (
        <img
          src={buildImageUrl(src, width)}
          srcSet={buildSrcSet(src, width >= 1600 ? 1600 : width)}
          sizes={sizes}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : undefined}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={cn(
            'h-full w-full object-cover transition-opacity duration-700',
            status === 'loaded' ? 'opacity-100' : 'opacity-0',
            imgClassName,
          )}
          {...props}
        />
      )}
    </div>
  );
}
