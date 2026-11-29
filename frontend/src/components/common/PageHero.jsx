import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import SmartImage from './SmartImage';
import Ornament from './Ornament';
import { ROUTES } from '@/routes/routePaths';

/** Banner used at the top of every inner page, with breadcrumb. */
export default function PageHero({ eyebrow, title, description, image, breadcrumb }) {
  const reduceMotion = useReducedMotion();
  const anim = (delay) =>
    reduceMotion
      ? {}
      : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] } };

  return (
    <section className="relative isolate flex min-h-[420px] items-end overflow-hidden pb-16 pt-36 sm:min-h-[480px] sm:pb-20">
      <SmartImage src={image} alt="" priority width={1600} sizes="100vw" className="absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 bg-maroon-veil" aria-hidden="true" />

      <div className="container text-center text-ivory">
        <motion.nav {...anim(0)} aria-label="Breadcrumb" className="mb-5 flex items-center justify-center gap-1.5 text-xs uppercase tracking-luxe text-ivory/75">
          <Link to={ROUTES.home} className="hover:text-gold-200">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <span aria-current="page" className="text-gold-200">
            {breadcrumb || title}
          </span>
        </motion.nav>
        {eyebrow && (
          <motion.p {...anim(0.05)} className="eyebrow !text-gold-200">
            {eyebrow}
          </motion.p>
        )}
        <motion.h1 {...anim(0.1)} className="mx-auto mt-3 max-w-3xl text-5xl leading-[1.05] !text-ivory sm:text-6xl">
          {title}
        </motion.h1>
        <motion.div {...anim(0.2)}>
          <Ornament className="mt-6" />
        </motion.div>
        {description && (
          <motion.p {...anim(0.25)} className="mx-auto mt-5 max-w-2xl text-base text-ivory/85 sm:text-lg">
            {description}
          </motion.p>
        )}
      </div>
    </section>
  );
}
