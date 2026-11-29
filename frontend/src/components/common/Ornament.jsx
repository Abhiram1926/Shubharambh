import { cn } from '@/utils/cn';

/** Decorative gold divider with a lotus-inspired centre mark. */
export default function Ornament({ className, align = 'center' }) {
  return (
    <div
      className={cn('flex items-center gap-3 text-gold-400', align === 'center' ? 'justify-center' : 'justify-start', className)}
      aria-hidden="true"
    >
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold-400 sm:w-14" />
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M12 3c1.8 3 4.5 4.8 4.5 8.2A4.5 4.5 0 0 1 12 15.7a4.5 4.5 0 0 1-4.5-4.5C7.5 7.8 10.2 6 12 3Z" fill="currentColor" opacity="0.9" />
        <path d="M3 13.5c3.2-.4 5.6.6 7.2 3M21 13.5c-3.2-.4-5.6.6-7.2 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="12" cy="20" r="1.3" fill="currentColor" />
      </svg>
      <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold-400 sm:w-14" />
    </div>
  );
}
