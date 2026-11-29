/** Joins truthy class names — a tiny alternative to the `clsx` package. */
export function cn(...classes) {
  return classes.flat().filter(Boolean).join(' ');
}
