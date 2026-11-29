import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Button from '@/components/common/Button';
import SmartImage from '@/components/common/SmartImage';
import Ornament from '@/components/common/Ornament';
import { images } from '@/data/images';
import { siteConfig } from '@/data/siteConfig';
import { ROUTES } from '@/routes/routePaths';

const HIGHLIGHTS = ['Traditional Ceremonies', 'Weddings', 'Poojas & Homams', 'Corporate & Cultural'];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const enter = (delay) =>
    reduceMotion
      ? {}
      : { initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] } };

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-24 pt-32" aria-labelledby="hero-title">
      <motion.div
        className="absolute inset-0 -z-20"
        initial={reduceMotion ? false : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: 'easeOut' }}
      >
        <SmartImage src={images.hero} alt="" priority width={1600} sizes="100vw" className="h-full w-full" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/90 via-maroon-900/70 to-charcoal/30" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-page to-transparent" aria-hidden="true" />

      <div className="container">
        <div className="max-w-3xl text-ivory">
          <motion.p {...enter(0.1)} className="eyebrow !text-gold-200">
            <span className="h-px w-8 bg-gold-300" aria-hidden="true" />
            {siteConfig.tagline}
          </motion.p>

          <motion.h1 {...enter(0.2)} id="hero-title" className="mt-6 text-[2.9rem] leading-[1.02] !text-ivory sm:text-6xl lg:text-[5.25rem]">
            Every Celebration Deserves a <em className="text-gold-gradient font-semibold not-italic sm:italic">Grand Beginning.</em>
          </motion.h1>

          <motion.p {...enter(0.35)} className="mt-7 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
            From sacred poojas and family milestones to weddings, college fests and corporate galas — SHUBHARAMBH brings décor, catering,
            rituals, staffing and complete coordination together, so you can simply celebrate.
          </motion.p>

          <motion.div {...enter(0.5)} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button to={ROUTES.services} variant="gold" size="lg" icon={ArrowRight}>
              Explore Our Services
            </Button>
            <Button to={ROUTES.book} variant="light" size="lg">
              Plan Your Event
            </Button>
          </motion.div>

          <motion.ul {...enter(0.65)} className="mt-14 flex flex-wrap gap-x-6 gap-y-3 text-sm text-ivory/75" aria-label="What we plan">
            {HIGHLIGHTS.map((h) => (
              <li key={h} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rotate-45 bg-gold-300" aria-hidden="true" />
                {h}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-muted sm:flex"
        aria-label="Scroll to learn more"
      >
        <Ornament className="scale-75" />
        <ChevronDown className="h-5 w-5 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
