import { CheckCircle2 } from 'lucide-react';
import PageHero from '@/components/common/PageHero';
import Reveal from '@/components/common/Reveal';
import Ornament from '@/components/common/Ornament';
import BookingForm from '@/components/forms/BookingForm';
import { usePageMeta } from '@/hooks/usePageMeta';
import { images } from '@/data/images';
import { howItWorks } from '@/data/content';

export default function BookEventPage() {
  usePageMeta({
    title: 'Book an Event',
    description: 'Send SHUBHARAMBH Events a booking request for your ceremony, wedding, corporate or cultural event and receive a customised proposal.',
  });

  return (
    <>
      <PageHero
        eyebrow="Book an Event"
        title="Plan Your Celebration With Us"
        description="Share your requirements — we’ll respond with a customised proposal."
        image={images.pageHeroBook}
        breadcrumb="Book an Event"
      />

      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="card p-6 sm:p-10 lg:col-span-8">
            <p className="eyebrow">Event Enquiry</p>
            <h2 className="mb-10 mt-3 text-4xl">Booking Request Form</h2>
            <BookingForm />
          </Reveal>

          <aside className="lg:col-span-4">
            <Reveal delay={0.1} className="sticky top-28 rounded-4xl border border-line bg-surface-alt/60 p-8">
              <h2 className="text-3xl">What Happens Next?</h2>
              <Ornament className="mt-4" align="left" />
              <ol className="mt-8 space-y-6">
                {howItWorks.map((step) => (
                  <li key={step.step} className="flex gap-4">
                    <span className="font-display text-2xl font-semibold text-gold-500">{step.step}</span>
                    <div>
                      <h3 className="font-sans text-base font-semibold">{step.title}</h3>
                      <p className="mt-1 text-sm text-ink-muted">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <ul className="mt-8 space-y-3 border-t border-line pt-6 text-sm text-ink-muted">
                {['No payment required to enquire', 'Your details are kept private', 'Customised, itemised proposal'].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-gold-500" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
