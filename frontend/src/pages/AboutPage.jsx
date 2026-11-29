import { Compass, Target, HeartHandshake, Info } from 'lucide-react';
import PageHero from '@/components/common/PageHero';
import SectionHeading from '@/components/common/SectionHeading';
import Reveal from '@/components/common/Reveal';
import SmartImage from '@/components/common/SmartImage';
import Ornament from '@/components/common/Ornament';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import FinalCta from '@/components/home/FinalCta';
import { aboutContent, approach, values } from '@/data/content';
import { images } from '@/data/images';
import { getIcon } from '@/utils/icons';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function AboutPage() {
  usePageMeta({
    title: 'About Us',
    description: 'Learn about SHUBHARAMBH Events — our vision, mission, values and approach to planning meaningful celebrations.',
  });

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="An Auspicious Beginning for Every Celebration"
        description="Tradition, care and complete coordination — the foundation of SHUBHARAMBH."
        image={images.pageHeroAbout}
        breadcrumb="About Us"
      />

      {/* Introduction */}
      <section className="section">
        <div className="container grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading align="left" eyebrow="Who We Are" title="Celebrations Without the Stress of Managing Them" />
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-ink-muted">{aboutContent.intro}</p>
              <p className="mt-4 leading-relaxed text-ink-muted">{aboutContent.introSecondary}</p>
            </Reveal>
          </div>
          <Reveal className="grid grid-cols-2 gap-4">
            <SmartImage src={images.aboutMain} alt="Celebration table styling (sample inspiration)" width={800} className="aspect-[3/4] rounded-4xl" />
            <SmartImage src={images.aboutSecondary} alt="Floral décor detail (sample inspiration)" width={800} className="mt-12 aspect-[3/4] rounded-4xl" />
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="section bg-surface-alt/50">
        <div className="container max-w-3xl text-center">
          <SectionHeading eyebrow="Our Story" title="Why SHUBHARAMBH" />
          <Reveal delay={0.1} className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold-100 px-4 py-1.5 text-xs font-medium text-gold-700 dark:bg-gold-400/15 dark:text-gold-200">
            <Info className="h-3.5 w-3.5" aria-hidden="true" />
            Proposed brand story — to be finalised before launch
          </Reveal>
          <div className="mt-8 space-y-5 text-left text-lg leading-relaxed text-ink-muted sm:text-center">
            {aboutContent.story.map((para, i) => (
              <Reveal as="p" key={i} delay={0.05 * i}>
                {para}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section">
        <div className="container grid gap-6 md:grid-cols-3">
          {[
            { icon: Compass, title: 'Our Vision', text: aboutContent.vision },
            { icon: Target, title: 'Our Mission', text: aboutContent.mission },
            { icon: HeartHandshake, title: 'Our Commitment', text: aboutContent.commitment },
          ].map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.1} className="card p-8 sm:p-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-maroon-600 text-gold-200">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-6 text-3xl">{title}</h2>
              <p className="mt-3 leading-relaxed text-ink-muted">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section bg-surface-alt/50">
        <div className="container">
          <SectionHeading eyebrow="Our Values" title="What Guides Every Decision" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => {
              const Icon = getIcon(v.icon);
              return (
                <Reveal key={v.title} delay={i * 0.08} className="text-center">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold-400/60 text-maroon-600 dark:text-gold-300">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-2xl">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{v.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <WhyChooseUs />

      {/* Approach */}
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Our Approach"
              title="How We Manage Your Event"
              description="A calm, structured process — so nothing important is left to chance."
            />
          </div>
          <ol className="space-y-4 lg:col-span-7">
            {approach.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.08} className="card flex gap-6 p-6 sm:p-7">
                <span className="font-display text-4xl font-semibold leading-none text-gold-400">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-2xl">{step.title}</h3>
                  <p className="mt-1.5 text-ink-muted">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
        <Ornament className="mt-20" />
      </section>

      <FinalCta />
    </>
  );
}
