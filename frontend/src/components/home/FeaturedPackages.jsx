import { ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import Reveal from '@/components/common/Reveal';
import Button from '@/components/common/Button';
import AsyncContent from '@/components/common/AsyncContent';
import { CardSkeletonGrid } from '@/components/common/States';
import PackageCard from '@/components/packages/PackageCard';
import { useAsyncData } from '@/hooks/useAsyncData';
import { catalogService } from '@/services/catalogService';
import { ROUTES } from '@/routes/routePaths';

export default function FeaturedPackages() {
  const { data, isLoading, error, reload } = useAsyncData(catalogService.getPackages, []);

  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Packages"
          title="Start With a Package, Make It Yours"
          description="Every package is a starting point. We tailor the details — and the quote — to your occasion."
        />

        <div className="mt-16">
          <AsyncContent
            isLoading={isLoading}
            error={error}
            data={data}
            onRetry={reload}
            skeleton={<CardSkeletonGrid count={3} />}
            emptyTitle="Packages coming soon"
          >
            {(packages) => (
              <div className="grid gap-8 md:grid-cols-3">
                {packages.slice(1, 4).map((pkg, i) => (
                  <Reveal key={pkg.id} delay={i * 0.1}>
                    <PackageCard pkg={pkg} compact />
                  </Reveal>
                ))}
              </div>
            )}
          </AsyncContent>
        </div>

        <div className="mt-12 text-center">
          <Button to={ROUTES.packages} variant="outline" icon={ArrowRight}>
            Compare All Packages
          </Button>
        </div>
      </div>
    </section>
  );
}
