import { ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import Reveal from '@/components/common/Reveal';
import Button from '@/components/common/Button';
import AsyncContent from '@/components/common/AsyncContent';
import { CardSkeletonGrid } from '@/components/common/States';
import ServiceCard from '@/components/services/ServiceCard';
import { useAsyncData } from '@/hooks/useAsyncData';
import { catalogService } from '@/services/catalogService';
import { ROUTES } from '@/routes/routePaths';

export default function ServicesOverview() {
  const { data, isLoading, error, reload } = useAsyncData(catalogService.getServices, []);

  return (
    <section className="section bg-surface-alt/50" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading
          eyebrow="What We Do"
          title={<span id="services-title">Every Service Your Celebration Needs</span>}
          description="Choose a single service or let us coordinate everything — rituals, design, food and people, under one roof."
        />

        <div className="mt-14">
          <AsyncContent
            isLoading={isLoading}
            error={error}
            data={data}
            onRetry={reload}
            skeleton={<CardSkeletonGrid count={4} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" />}
            emptyTitle="Services coming soon"
          >
            {(services) => (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {services.map((service, i) => (
                  <Reveal key={service.id} delay={(i % 4) * 0.08}>
                    <ServiceCard service={service} />
                  </Reveal>
                ))}
              </div>
            )}
          </AsyncContent>
        </div>

        <div className="mt-12 text-center">
          <Button to={ROUTES.services} icon={ArrowRight}>
            View All Services
          </Button>
        </div>
      </div>
    </section>
  );
}
