import SectionHeading from '@/components/common/SectionHeading';
import Reveal from '@/components/common/Reveal';
import { whyChooseUs } from '@/data/content';
import { getIcon } from '@/utils/icons';

export default function WhyChooseUs() {
  return (
    <section className="section relative overflow-hidden bg-maroon-700 text-ivory dark:bg-maroon-900">
      {/* Subtle jaali-inspired pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #C9A24A 1px, transparent 0), radial-gradient(circle at 13px 13px, #C9A24A 1px, transparent 0)',
          backgroundSize: '26px 26px',
        }}
        aria-hidden="true"
      />
      <div className="container relative">
        <SectionHeading
          eyebrow="Why Choose Us"
          title={<span className="!text-ivory">Celebrations, Thoughtfully Managed</span>}
          description={<span className="text-ivory/75">Everything we do is built around making your occasion feel effortless — for you and for every guest.</span>}
          className="[&_h2]:!text-ivory [&_.eyebrow]:!text-gold-200"
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-4xl border border-ivory/10 bg-ivory/10 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item, i) => {
            const Icon = getIcon(item.icon);
            return (
              <Reveal key={item.title} delay={(i % 3) * 0.08} className="group bg-maroon-700 p-8 transition-colors duration-500 hover:bg-maroon-600 dark:bg-maroon-900 dark:hover:bg-maroon-800 sm:p-10">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gold-300/40 text-gold-200 transition-colors duration-500 group-hover:bg-gold-400 group-hover:text-maroon-800">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-2xl !text-ivory">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/70">{item.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
