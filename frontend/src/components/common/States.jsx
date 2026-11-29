import { AlertCircle, Loader2, RefreshCw, Compass } from 'lucide-react';
import Button from './Button';

/** Centered spinner used for lazy routes and data loading. */
export function LoadingState({ label = 'Loading…', className = 'py-24' }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-3 text-ink-muted ${className}`} role="status" aria-live="polite">
      <Loader2 className="h-7 w-7 animate-spin text-gold-500" aria-hidden="true" />
      <span className="text-sm">{label}</span>
    </div>
  );
}

/** Skeleton cards shown while catalogue data loads. */
export function CardSkeletonGrid({ count = 6, className = 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3' }) {
  return (
    <div className={className} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card overflow-hidden">
          <div className="aspect-[4/3] animate-pulse bg-surface-alt" />
          <div className="space-y-3 p-6">
            <div className="h-5 w-2/3 animate-pulse rounded bg-surface-alt" />
            <div className="h-4 w-full animate-pulse rounded bg-surface-alt" />
            <div className="h-4 w-4/5 animate-pulse rounded bg-surface-alt" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ title = 'Nothing to show yet', message, action }) {
  return (
    <div className="card mx-auto flex max-w-lg flex-col items-center px-8 py-14 text-center">
      <Compass className="h-10 w-10 text-gold-500" aria-hidden="true" />
      <h3 className="mt-4 text-2xl">{title}</h3>
      {message && <p className="mt-2 text-ink-muted">{message}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function ErrorState({ message = 'Something went wrong while loading this section.', onRetry }) {
  return (
    <div className="card mx-auto flex max-w-lg flex-col items-center px-8 py-14 text-center" role="alert">
      <AlertCircle className="h-10 w-10 text-maroon-500 dark:text-gold-300" aria-hidden="true" />
      <h3 className="mt-4 text-2xl">We hit a small hiccup</h3>
      <p className="mt-2 text-ink-muted">{message}</p>
      {onRetry && (
        <Button className="mt-6" variant="outline" size="sm" icon={RefreshCw} iconPosition="left" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
