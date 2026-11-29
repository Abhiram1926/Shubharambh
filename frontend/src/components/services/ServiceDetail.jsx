import { Check, ArrowRight } from 'lucide-react';
import SmartImage from '@/components/common/SmartImage';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';
import { getIcon } from '@/utils/icons';
import { bookingLink } from '@/routes/routePaths';
import { cn } from '@/utils/cn';

/** Alternating image/text block used on the Services page. */
export default function ServiceDetail({ service, index }) {
  const Icon = getIcon(service.icon);
  const reversed = index % 2 === 1;

  return (
    <article id={service.slug} className="scroll-mt-28">
      <div className={cn('grid items-center gap-10 lg:grid-cols-2 lg:gap-16', reversed && 'lg:[&>*:first-child]:order-2')}>
        <Reveal className="relative">
          <SmartImage
            src={service.image}
            alt={`${service.title} — sample inspiration`}
            width={1200}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-[4/3] rounded-4xl shadow-soft"
          />
          <span
            className={cn(
              'absolute -bottom-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-maroon-600 text-gold-200 shadow-lift',
              reversed ? 'left-6 lg:-left-5' : 'right-6 lg:-right-5',
            )}
            aria-hidden="true"
          >
            <Icon className="h-7 w-7" />
          </span>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="eyebrow">{String(index + 1).padStart(2, '0')} · Service</p>
          <h2 className="mt-3 text-4xl leading-tight sm:text-[2.75rem]">{service.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">{service.description}</p>

          <h3 className="mt-8 font-sans text-xs font-semibold uppercase tracking-luxe text-ink">Key offerings</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {service.offerings.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[0.95rem]">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-700 dark:bg-gold-400/15 dark:text-gold-200">
                  <Check className="h-3 w-3" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <Button to={bookingLink({ service: service.slug })} className="mt-9" icon={ArrowRight}>
            Enquire Now
          </Button>
        </Reveal>
      </div>
    </article>
  );
}
