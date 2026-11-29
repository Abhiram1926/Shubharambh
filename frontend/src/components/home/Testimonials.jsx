import { Quote } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import Reveal from '@/components/common/Reveal';
import SampleBadge from '@/components/common/SampleBadge';
import AsyncContent from '@/components/common/AsyncContent';
import { CardSkeletonGrid } from '@/components/common/States';
import { useAsyncData } from '@/hooks/useAsyncData';
import { catalogService } from '@/services/catalogService';

export default function Testimonials() {
  const { data, isLoading, error, reload } = useAsyncData(catalogService.getTestimonials, []);
  const hasDemo = data?.some((t) => t.isDemo);

  return (
    <section className="section bg-surface-alt/50" aria-labelledby="testimonials-title">
      <div className="container">
        <SectionHeading
          eyebrow="Kind Words"
          title={<span id="testimonials-title">What Celebrations With Us Will Feel Like</span>}
          description={
            hasDemo
              ? 'The testimonials below are illustrative samples for this preview. Genuine client reviews will be shared after our launch.'
              : undefined
          }
        />

        <div className="mt-14">
          <AsyncContent
            isLoading={isLoading}
            error={error}
            data={data}
            onRetry={reload}
            skeleton={<CardSkeletonGrid count={3} />}
            emptyTitle="Reviews coming soon"
            emptyMessage="Client stories will appear here after our first celebrations."
          >
            {(items) => (
              <div className="grid gap-6 md:grid-cols-3">
                {items.map((t, i) => (
                  <Reveal as="figure" key={t.id} delay={i * 0.1} className="card relative flex flex-col p-8">
                    <Quote className="h-8 w-8 text-gold-400" aria-hidden="true" />
                    <blockquote className="mt-5 flex-1 font-display text-xl leading-relaxed text-ink">“{t.quote}”</blockquote>
                    <figcaption className="mt-6 flex items-end justify-between gap-3 border-t border-line pt-5">
                      <div>
                        <p className="font-semibold">{t.author}</p>
                        <p className="text-sm text-ink-muted">{t.event}</p>
                      </div>
                      {t.isDemo && <SampleBadge tone="light">Demo</SampleBadge>}
                    </figcaption>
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
