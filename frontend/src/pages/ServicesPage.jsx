import PageHero from '@/components/common/PageHero';
import AsyncContent from '@/components/common/AsyncContent';
import { LoadingState } from '@/components/common/States';
import ServiceDetail from '@/components/services/ServiceDetail';
import FinalCta from '@/components/home/FinalCta';
import { useAsyncData } from '@/hooks/useAsyncData';
import { usePageMeta } from '@/hooks/usePageMeta';
import { catalogService } from '@/services/catalogService';
import { images } from '@/data/images';

export default function ServicesPage() {
  usePageMeta({
    title: 'Our Services',
    description:
      'Traditional ceremonies, pooja and spiritual services, weddings, college and cultural events, corporate events, decoration, catering and event staffing.',
  });
  const { data, isLoading, error, reload } = useAsyncData(catalogService.getServices, []);

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="All Your Services at One Place"
        description="Pick exactly what you need, or let one team coordinate everything for you."
        image={images.pageHeroServices}
        breadcrumb="Our Services"
      />

      <AsyncContent isLoading={isLoading} error={error} data={data} onRetry={reload} skeleton={<LoadingState />} emptyTitle="Services coming soon">
        {(services) => (
          <>
            {/* Quick jump navigation */}
            <nav aria-label="Service categories" className="sticky top-[68px] z-30 border-b border-line/70 bg-page/90 backdrop-blur-lg">
              <ul className="no-scrollbar container flex gap-2 overflow-x-auto py-3">
                {services.map((s) => (
                  <li key={s.id} className="shrink-0">
                    <a href={`#${s.slug}`} className="block rounded-full border border-line px-4 py-2 text-sm text-ink-muted transition-colors hover:border-gold-400 hover:text-ink">
                      {s.overviewTitle}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="section">
              <div className="container space-y-24 sm:space-y-32">
                {services.map((service, i) => (
                  <ServiceDetail key={service.id} service={service} index={i} />
                ))}
              </div>
            </div>
          </>
        )}
      </AsyncContent>

      <FinalCta title="Not Sure What You Need? Let’s Plan It Together." />
    </>
  );
}
