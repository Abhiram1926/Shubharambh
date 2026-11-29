import { Link } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';
import { cn } from '@/utils/cn';

/** Wordmark logo. `tone="light"` is used over dark imagery. */
export default function Logo({ tone = 'default', className }) {
  const light = tone === 'light';
  return (
    <Link to={ROUTES.home} className={cn('group inline-flex items-center gap-3', className)} aria-label="SHUBHARAMBH Events — home">
      <span
        className={cn(
          'flex h-10 w-10 items-center justify-center rounded-xl transition-colors',
          light ? 'bg-ivory/10 ring-1 ring-gold-300/50' : 'bg-maroon-600 dark:bg-maroon-700',
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-gold-300" fill="currentColor">
          <path d="M12 2.5c1.9 3.2 4.8 5 4.8 8.6A4.8 4.8 0 0 1 12 15.9a4.8 4.8 0 0 1-4.8-4.8C7.2 7.5 10.1 5.7 12 2.5Z" />
          <path d="M12 8.2c.9 1.6 2.3 2.4 2.3 4a2.3 2.3 0 0 1-4.6 0c0-1.6 1.4-2.4 2.3-4Z" className="text-ivory" fill="#FFF9F0" />
          <rect x="6" y="18.5" width="12" height="1.6" rx=".8" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn('font-display text-[1.45rem] font-bold tracking-[0.14em]', light ? 'text-ivory' : 'text-maroon-700 dark:text-ivory')}>
          SHUBHARAMBH
        </span>
        <span className={cn('mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.42em]', light ? 'text-gold-200' : 'text-gold-600 dark:text-gold-300')}>
          Events
        </span>
      </span>
    </Link>
  );
}
