import { ArrowRight } from 'lucide-react';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';
import SmartImage from '@/components/common/SmartImage';
import Ornament from '@/components/common/Ornament';
import { images } from '@/data/images';
import { ROUTES } from '@/routes/routePaths';
import { buildWhatsAppLink } from '@/utils/whatsapp';
import WhatsAppIcon from '@/components/common/WhatsAppIcon';

/** Closing call-to-action banner, reused at the end of several pages. */
export default function FinalCta({ title = 'Let’s Make Your Next Celebration Unforgettable.' }) {
  const whatsapp = buildWhatsAppLink();
  return (
    <section className="px-4 pb-20 sm:px-6 lg:pb-28">
      <Reveal className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] px-6 py-20 text-center sm:px-12 sm:py-24">
        <SmartImage src={images.finalCta} alt="" width={1600} sizes="100vw" className="absolute inset-0 -z-20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-maroon-800/95 via-maroon-700/90 to-charcoal/90" aria-hidden="true" />
        <Ornament />
        <h2 className="mx-auto mt-6 max-w-3xl text-4xl leading-[1.1] !text-ivory sm:text-6xl">{title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-ivory/80">
          Tell us about your occasion and we’ll prepare a customised proposal — no obligation.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Button to={ROUTES.book} variant="gold" size="lg" icon={ArrowRight}>
            Book an Event
          </Button>
          {whatsapp ? (
            <Button href={whatsapp} target="_blank" rel="noopener noreferrer" variant="light" size="lg" icon={WhatsAppIcon} iconPosition="left">
              Chat on WhatsApp
            </Button>
          ) : (
            <Button to={ROUTES.contact} variant="light" size="lg">
              Contact Us
            </Button>
          )}
        </div>
      </Reveal>
    </section>
  );
}
