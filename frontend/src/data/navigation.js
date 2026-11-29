import { ROUTES } from '@/routes/routePaths';

export const mainNavigation = [
  { label: 'Home', to: ROUTES.home },
  { label: 'About Us', to: ROUTES.about },
  { label: 'Our Services', to: ROUTES.services },
  { label: 'Gallery', to: ROUTES.gallery },
  { label: 'Packages', to: ROUTES.packages },
  { label: 'Contact', to: ROUTES.contact },
];

export const footerLinks = {
  explore: [
    { label: 'About Us', to: ROUTES.about },
    { label: 'Our Services', to: ROUTES.services },
    { label: 'Gallery', to: ROUTES.gallery },
    { label: 'Packages', to: ROUTES.packages },
  ],
  getStarted: [
    { label: 'Book an Event', to: ROUTES.book },
    { label: 'Contact Us', to: ROUTES.contact },
    { label: 'FAQs', to: `${ROUTES.home}#faq` },
  ],
};
