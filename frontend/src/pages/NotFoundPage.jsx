import { ArrowRight, Home } from 'lucide-react';
import Button from '@/components/common/Button';
import Ornament from '@/components/common/Ornament';
import { usePageMeta } from '@/hooks/usePageMeta';
import { ROUTES } from '@/routes/routePaths';

export default function NotFoundPage() {
  usePageMeta({ title: 'Page Not Found', description: 'The page you are looking for could not be found.' });

  return (
    <section className="relative isolate flex min-h-[85vh] items-center overflow-hidden bg-gradient-to-br from-maroon-800 via-maroon-700 to-charcoal pb-20 pt-36 text-center text-ivory">
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08]"
        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #C9A24A 1px, transparent 0)', backgroundSize: '24px 24px' }}
        aria-hidden="true"
      />
      <div className="container">
        <p className="font-display text-[8rem] font-semibold leading-none text-gold-gradient sm:text-[11rem]">404</p>
        <Ornament className="mt-2" />
        <h1 className="mt-6 text-4xl !text-ivory sm:text-5xl">This page took a different path</h1>
        <p className="mx-auto mt-4 max-w-md text-ivory/75">
          The page you’re looking for doesn’t exist or may have moved. Let’s get your celebration plans back on track.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Button to={ROUTES.home} variant="gold" icon={Home} iconPosition="left">
            Back to Home
          </Button>
          <Button to={ROUTES.services} variant="light" icon={ArrowRight}>
            Explore Services
          </Button>
        </div>
      </div>
    </section>
  );
}
