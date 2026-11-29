import { ArrowRight, Compass, Target, HeartHandshake } from 'lucide-react';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';
import SmartImage from '@/components/common/SmartImage';
import Ornament from '@/components/common/Ornament';
import { aboutContent } from '@/data/content';
import { images } from '@/data/images';
import { ROUTES } from '@/routes/routePaths';

const PILLARS = [
  { icon: Compass, title: 'Our Vision', text: aboutContent.vision },
  { icon: Target, title: 'Our Mission', text: aboutContent.mission },
  { icon: HeartHandshake, title: 'Our Commitment', text: aboutContent.commitment },
];

export default function AboutPreview() {
  return (
    <section id="about" className="section scroll-mt-20">
      <div className="container grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="relative lg:col-span-5">
          <SmartImage
            src={images.aboutMain}
            alt="Elegantly styled celebration table (sample inspiration)"
            width={1000}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/5] rounded-4xl shadow-soft"
          />
          <div className="absolute -bottom-8 -right-4 hidden w-48 overflow-hidden rounded-3xl border-[6px] border-page shadow-lift sm:block lg:-right-10">
            <SmartImage src={images.aboutSecondary} alt="" width={480} sizes="200px" className="aspect-square" />
          </div>
          <div className="absolute -left-4 top-8 rounded-2xl bg-maroon-600 px-5 py-4 text-ivory shadow-lift">
            <p className="font-display text-3xl font-semibold leading-none text-gold-200">2027</p>
            <p className="mt-1 text-[0.65rem] uppercase tracking-luxe">Launching</p>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow">About SHUBHARAMBH</p>
            <h2 className="mt-3 text-4xl leading-[1.1] sm:text-5xl">
              One team for every ritual, detail <span className="italic text-maroon-600 dark:text-gold-300">&amp;</span> guest.
            </h2>
            <Ornament className="mt-5" align="left" />
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">{aboutContent.intro}</p>
            <p className="mt-4 leading-relaxed text-ink-muted">{aboutContent.introSecondary}</p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {PILLARS.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={0.1 * i} className="card p-6">
                <Icon className="h-6 w-6 text-gold-500" aria-hidden="true" />
                <h3 className="mt-4 text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <Button to={ROUTES.about} variant="outline" className="mt-10" icon={ArrowRight}>
              More About Us
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
