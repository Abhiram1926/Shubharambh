/** Single source of truth for every route path in the app. */
export const ROUTES = {
  home: '/',
  about: '/about',
  services: '/services',
  gallery: '/gallery',
  packages: '/packages',
  contact: '/contact',
  book: '/book-an-event',
};

/** Builds a link to the booking page with optional pre-selected values. */
export function bookingLink({ service, pkg } = {}) {
  const params = new URLSearchParams();
  if (service) params.set('service', service);
  if (pkg) params.set('package', pkg);
  const query = params.toString();
  return query ? `${ROUTES.book}?${query}` : ROUTES.book;
}
