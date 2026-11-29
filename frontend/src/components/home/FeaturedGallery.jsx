import { ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import Reveal from '@/components/common/Reveal';
import SmartImage from '@/components/common/SmartImage';
import SampleBadge from '@/components/common/SampleBadge';
import Button from '@/components/common/Button';
import AsyncContent from '@/components/common/AsyncContent';
import { CardSkeletonGrid } from '@/components/common/States';
import { useAsyncData } from '@/hooks/useAsyncData';
import { catalogService } from '@/services/catalogService';
import { ROUTES } from '@/routes/routePaths';
import { cn } from '@/utils/cn';

// Bento layout positions for the first five images (lg screens).
const LAYOUT = [
  'lg:col-span-2 lg:row-span-2',
  'lg:col-span-1 lg:row-span-1',
  'lg:col-span-1 lg:row-span-1',
  'lg:col-span-1 lg:row-span-1',
  'lg:col-span-1 lg:row-span-1',
];

export default function FeaturedGallery() {
  const { data, isLoading, error, reload } = useAsyncData(catalogService.getGallery, []);

  return (
    <section className="section bg-surface-alt/50">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="Inspiration Gallery"
            title="A Glimpse of What’s Possible"
            description="Sample imagery to inspire your celebration. Our own event portfolio will appear here after launch."
          />
          <Button to={ROUTES.gallery} variant="outline" icon={ArrowRight} className="shrink-0">
            View Gallery
          </Button>
        </div>

        <div className="mt-12">
          <AsyncContent
            isLoading={isLoading}
            error={error}
            data={data}
            onRetry={reload}
            skeleton={<CardSkeletonGrid count={3} />}
            emptyTitle="Gallery coming soon"
          >
            {(items) => (
              <div className="grid auto-rows-[220px] grid-cols-2 gap-4 lg:grid-cols-4 lg:auto-rows-[240px]">
                {items.slice(0, 5).map((item, i) => (
                  <Reveal key={item.id} delay={i * 0.06} className={cn('group relative overflow-hidden rounded-3xl', i === 0 && 'col-span-2 row-span-2', LAYOUT[i])}>
                    <SmartImage
                      src={item.image}
                      alt={`${item.title} (sample inspiration)`}
                      width={i === 0 ? 1200 : 600}
                      className="h-full w-full"
                      imgClassName="transition-transform duration-[1.2s] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
                    {item.isSample && <SampleBadge className="absolute left-3 top-3" />}
                    <p className="absolute bottom-4 left-4 right-4 font-display text-lg text-ivory sm:text-xl">{item.title}</p>
                  </Reveal>
                ))}
              </div>
            )}
          </AsyncContent>
        </div>
      </div>
    </section>
  );
}
