import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import PageHero from '@/components/common/PageHero';
import Reveal from '@/components/common/Reveal';
import Button from '@/components/common/Button';
import WhatsAppIcon from '@/components/common/WhatsAppIcon';
import ContactForm from '@/components/forms/ContactForm';
import { usePageMeta } from '@/hooks/usePageMeta';
import { images } from '@/data/images';
import { getContactDetail, siteConfig } from '@/data/siteConfig';
import { buildWhatsAppLink } from '@/utils/whatsapp';

export default function ContactPage() {
  usePageMeta({
    title: 'Contact Us',
    description: 'Get in touch with SHUBHARAMBH Events by phone, email or WhatsApp, or send us your event requirements.',
  });

  const phone = getContactDetail('phone');
  const email = getContactDetail('email');
  const address = getContactDetail('address');
  const whatsapp = buildWhatsAppLink();

  const details = [
    { icon: Phone, label: 'Phone', ...phone, href: phone.isPlaceholder ? null : `tel:${phone.value.replace(/\s/g, '')}` },
    { icon: Mail, label: 'Email', ...email, href: email.isPlaceholder ? null : `mailto:${email.value}` },
    { icon: MapPin, label: 'Location', ...address, href: null },
    { icon: Clock, label: 'Hours', value: siteConfig.contact.hours, isPlaceholder: false, href: null },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s Talk About Your Celebration"
        description="Share a few details and we’ll get back to you with ideas and a customised plan."
        image={images.pageHeroContact}
        breadcrumb="Contact"
      />

      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4">
            <div className="rounded-4xl bg-maroon-700 p-8 text-ivory shadow-lift sm:p-10 dark:bg-maroon-900">
              <p className="eyebrow !text-gold-200">Reach Us</p>
              <h2 className="mt-3 text-3xl !text-ivory">Contact Information</h2>
              <ul className="mt-8 space-y-6">
                {details.map(({ icon: Icon, label, value, href, isPlaceholder }) => (
                  <li key={label} className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-300/40 text-gold-200">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-luxe text-ivory/60">{label}</p>
                      {href ? (
                        <a href={href} className="mt-1 block hover:text-gold-200">
                          {value}
                        </a>
                      ) : (
                        <p className={`mt-1 ${isPlaceholder ? 'italic text-ivory/60' : ''}`}>{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-10 border-t border-ivory/15 pt-8">
                <p className="text-sm text-ivory/75">Prefer chatting? Message us on WhatsApp.</p>
                {whatsapp ? (
                  <Button href={whatsapp} target="_blank" rel="noopener noreferrer" variant="gold" className="mt-4 w-full" icon={WhatsAppIcon} iconPosition="left">
                    WhatsApp Enquiry
                  </Button>
                ) : (
                  <>
                    <Button type="button" variant="gold" className="mt-4 w-full" icon={WhatsAppIcon} iconPosition="left" disabled aria-describedby="wa-note">
                      WhatsApp Enquiry
                    </Button>
                    <p id="wa-note" className="mt-2 text-xs text-ivory/55">
                      WhatsApp number will be available soon.
                    </p>
                  </>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8">
            <div className="card p-6 sm:p-10">
              <p className="eyebrow">Send a Message</p>
              <h2 className="mb-8 mt-3 text-4xl">Tell Us About Your Event</h2>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
