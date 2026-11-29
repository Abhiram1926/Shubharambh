import { SlidersHorizontal, ReceiptIndianRupee, MessageSquareText } from 'lucide-react';
import PageHero from '@/components/common/PageHero';
import SectionHeading from '@/components/common/SectionHeading';
import AsyncContent from '@/components/common/AsyncContent';
import Reveal from '@/components/common/Reveal';
import { CardSkeletonGrid } from '@/components/common/States';
import PackageCard from '@/components/packages/PackageCard';
import FaqAccordion from '@/components/common/FaqAccordion';
import FinalCta from '@/components/home/FinalCta';
import { useAsyncData } from '@/hooks/useAsyncData';
import { usePageMeta } from '@/hooks/usePageMeta';
import { catalogService } from '@/services/catalogService';
import { images } from '@/data/images';
import { faqs } from '@/data/faqs';

const NOTES = [
  { icon: SlidersHorizontal, title: 'Fully customisable', text: 'Add, remove or upgrade any service to match your occasion.' },
  { icon: ReceiptIndianRupee, title: 'Transparent quotes', text: 'Every proposal is itemised, so you know exactly what you pay for.' },
  { icon: MessageSquareText, title: 'No-obligation enquiry', text: 'Ask for a quote first — confirm only when you’re happy.' },
];

export default function PackagesPage() {
  usePageMeta({
    title: 'Packages',
    description: 'Essential, Classic, Premium and Royal celebration packages — every package is customisable. Request a custom quote.',
  });
  const { data, isLoading, error, reload } = useAsyncData(catalogService.getPackages, []);

  return (
    <>
      <PageHero
        eyebrow="Packages"
        title="Celebration Packages, Tailored to You"
        description="Four thoughtfully designed starting points. Every quote is customised to your event."
        image={images.pageHeroPackages}
        breadcrumb="Packages"
      />

      <section className="section">
        <div className="container">
          <AsyncContent
            isLoading={isLoading}
            error={error}
            data={data}
            onRetry={reload}
            skeleton={<CardSkeletonGrid count={4} className="grid gap-6 md:grid-cols-2 xl:grid-cols-4" />}
            emptyTitle="Packages coming soon"
          >
            {(packages) => (
              <div className="grid gap-8 pt-4 md:grid-cols-2 xl:grid-cols-4">
                {packages.map((pkg, i) => (
                  <Reveal key={pkg.id} delay={i * 0.08}>
                    <PackageCard pkg={pkg} />
                  </Reveal>
                ))}
              </div>
            )}
          </AsyncContent>

          <div className="mt-20 grid gap-6 rounded-4xl border border-line bg-surface p-8 sm:p-10 md:grid-cols-3">
            {NOTES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4">
                <Icon className="mt-1 h-6 w-6 shrink-0 text-gold-500" aria-hidden="true" />
                <div>
                  <h2 className="text-2xl">{title}</h2>
                  <p className="mt-1 text-sm text-ink-muted">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-surface-alt/50">
        <div className="container max-w-4xl">
          <SectionHeading eyebrow="Good to Know" title="Package Questions" />
          <Reveal className="mt-12">
            <FaqAccordion items={faqs.slice(1, 5)} />
          </Reveal>
        </div>
      </section>

      <FinalCta title="Ready for a Quote That Fits Your Celebration?" />
    </>
  );
}
