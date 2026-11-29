import { Info } from 'lucide-react';
import { cn } from '@/utils/cn';

/** Small label used on demo testimonials and sample gallery images. */
export default function SampleBadge({ children = 'Sample inspiration', className, tone = 'dark' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider',
        tone === 'dark' ? 'bg-charcoal/70 text-ivory backdrop-blur' : 'bg-gold-100 text-gold-700 dark:bg-gold-400/15 dark:text-gold-200',
        className,
      )}
    >
      <Info className="h-3 w-3" aria-hidden="true" />
      {children}
    </span>
  );
}
