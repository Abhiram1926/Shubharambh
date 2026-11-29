import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SmartImage from '@/components/common/SmartImage';
import { getIcon } from '@/utils/icons';
import { ROUTES } from '@/routes/routePaths';

/** Compact image card used in the homepage services overview. */
export default function ServiceCard({ service }) {
  const Icon = getIcon(service.icon);
  return (
    <Link
      to={`${ROUTES.services}#${service.slug}`}
      className="group relative block aspect-[3/4] overflow-hidden rounded-3xl shadow-soft"
      aria-label={`${service.overviewTitle} — view details`}
    >
      <SmartImage
        src={service.image}
        alt=""
        width={800}
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        className="absolute inset-0"
        imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/40 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-gold-300/50 bg-charcoal/40 text-gold-200 backdrop-blur">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="text-2xl leading-tight !text-ivory">{service.overviewTitle}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ivory/75">{service.summary}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-luxe text-gold-200">
          Explore
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
