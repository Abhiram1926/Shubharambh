import SectionHeading from '@/components/common/SectionHeading';
import Reveal from '@/components/common/Reveal';
import { howItWorks } from '@/data/content';
import { getIcon } from '@/utils/icons';

export default function HowItWorks() {
  return (
    <section className="section" aria-labelledby="how-title">
      <div className="container">
        <SectionHeading
          eyebrow="How It Works"
          title={<span id="how-title">From First Call to Final Farewell</span>}
          description="A simple, transparent process — you always know what happens next."
        />

        <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          <span className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px border-t border-dashed border-gold-400/60 md:block" aria-hidden="true" />
          {howItWorks.map((step, i) => {
            const Icon = getIcon(step.icon);
            return (
              <Reveal as="li" key={step.step} delay={i * 0.12} className="relative text-center">
                <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold-400/60 bg-page text-maroon-600 shadow-soft dark:text-gold-300">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-maroon-600 text-[0.65rem] font-bold text-gold-200">
                    {step.step}
                  </span>
                </span>
                <h3 className="mt-6 text-2xl">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-[15rem] text-sm leading-relaxed text-ink-muted">{step.text}</p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
