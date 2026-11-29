import { Check, ArrowRight, Crown } from 'lucide-react';
import Button from '@/components/common/Button';
import { bookingLink } from '@/routes/routePaths';
import { cn } from '@/utils/cn';

/** Package card. Pricing text comes straight from data — no invented prices. */
export default function PackageCard({ pkg, compact = false }) {
  const featured = pkg.featured;
  return (
    <article
      className={cn(
        'relative flex h-full flex-col rounded-4xl border p-8 transition-all duration-500 hover:-translate-y-1',
        featured
          ? 'border-gold-400/60 bg-gradient-to-b from-maroon-600 to-maroon-800 text-ivory shadow-lift'
          : 'border-line bg-surface shadow-soft hover:border-gold-300',
      )}
    >
      {featured && (
        <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gold-sheen px-4 py-1.5 text-[0.65rem] font-bold uppercase tracking-luxe text-charcoal shadow-soft">
          <Crown className="h-3 w-3" aria-hidden="true" /> {pkg.tagline}
        </span>
      )}

      {!featured && <p className="eyebrow">{pkg.tagline}</p>}
      <h3 className={cn('mt-2 text-3xl', featured && 'mt-3 !text-ivory')}>{pkg.name}</h3>
      <p className={cn('mt-3 text-sm leading-relaxed', featured ? 'text-ivory/80' : 'text-ink-muted')}>{pkg.description}</p>

      <div className={cn('my-6 border-y py-5', featured ? 'border-ivory/15' : 'border-line')}>
        <p className={cn('text-xs uppercase tracking-luxe', featured ? 'text-gold-200' : 'text-ink-muted')}>Pricing</p>
        <p className={cn('mt-1 font-display text-2xl font-semibold', featured ? 'text-gold-200' : 'text-maroon-700 dark:text-gold-300')}>
          {pkg.pricing?.label || 'Request a Custom Quote'}
        </p>
      </div>

      {!compact && pkg.idealFor?.length > 0 && (
        <p className={cn('mb-5 text-sm', featured ? 'text-ivory/75' : 'text-ink-muted')}>
          <span className="font-semibold">Ideal for:</span> {pkg.idealFor.join(', ')}
        </p>
      )}

      <ul className="flex-1 space-y-3">
        {(compact ? pkg.included.slice(0, 4) : pkg.included).map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm">
            <Check className={cn('mt-0.5 h-4 w-4 shrink-0', featured ? 'text-gold-300' : 'text-gold-500')} aria-hidden="true" />
            <span className={featured ? 'text-ivory/90' : undefined}>{item}</span>
          </li>
        ))}
      </ul>

      <Button to={bookingLink({ pkg: pkg.id })} variant={featured ? 'gold' : 'outline'} className="mt-8 w-full" icon={ArrowRight}>
        Enquire Now
      </Button>
    </article>
  );
}
