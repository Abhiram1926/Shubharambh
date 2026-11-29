import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import Logo from '@/components/common/Logo';
import Ornament from '@/components/common/Ornament';
import { footerLinks } from '@/data/navigation';
import { services } from '@/data/services';
import { siteConfig, getContactDetail } from '@/data/siteConfig';
import { ROUTES } from '@/routes/routePaths';

const SOCIAL_ICONS = { instagram: Instagram, facebook: Facebook, youtube: Youtube, linkedin: Linkedin };

function FooterHeading({ children }) {
  return <h3 className="mb-5 font-sans text-xs font-semibold uppercase tracking-luxe text-gold-300">{children}</h3>;
}

export default function Footer() {
  const phone = getContactDetail('phone');
  const email = getContactDetail('email');
  const address = getContactDetail('address');
  const year = new Date().getFullYear();

  const contactItems = [
    { icon: Phone, ...phone, href: phone.isPlaceholder ? null : `tel:${phone.value.replace(/\s/g, '')}` },
    { icon: Mail, ...email, href: email.isPlaceholder ? null : `mailto:${email.value}` },
    { icon: MapPin, ...address, href: null },
  ];

  return (
    <footer className="relative overflow-hidden bg-charcoal text-ivory/80">
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-maroon-600/25 blur-3xl" aria-hidden="true" />

      <div className="container relative grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/70">
            Traditional ceremonies, weddings, poojas, corporate and cultural events — planned with care and coordinated end to end.
          </p>
          <p className="mt-4 font-display text-xl italic text-gold-200">{siteConfig.tagline}</p>
          <ul className="mt-6 flex gap-3" aria-label="Social media">
            {siteConfig.social.map(({ id, label, href }) => {
              const Icon = SOCIAL_ICONS[id];
              return (
                <li key={id}>
                  <a
                    href={href}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 transition-colors hover:border-gold-300 hover:text-gold-200"
                    aria-label={`${label} (link coming soon)`}
                    title={`${label} — coming soon`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <FooterHeading>Explore</FooterHeading>
          <ul className="space-y-3 text-sm">
            {footerLinks.explore.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-gold-200">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <FooterHeading>Get Started</FooterHeading>
            <ul className="space-y-3 text-sm">
              {footerLinks.getStarted.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors hover:text-gold-200">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-3">
          <FooterHeading>Services</FooterHeading>
          <ul className="space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.id}>
                <Link to={`${ROUTES.services}#${s.slug}`} className="transition-colors hover:text-gold-200">
                  {s.overviewTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <FooterHeading>Contact</FooterHeading>
          <ul className="space-y-4 text-sm">
            {contactItems.map(({ icon: Icon, value, href, isPlaceholder }) => (
              <li key={value} className="flex gap-3">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                {href ? (
                  <a href={href} className="hover:text-gold-200">
                    {value}
                  </a>
                ) : (
                  <span className={isPlaceholder ? 'italic text-ivory/55' : undefined}>{value}</span>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs text-ivory/50">{siteConfig.contact.hours}</p>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-xs text-ivory/50 sm:flex-row">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <Ornament className="hidden opacity-60 sm:flex" />
          <p>Launching {siteConfig.launchYear}</p>
        </div>
      </div>
    </footer>
  );
}
