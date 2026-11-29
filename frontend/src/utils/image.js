/**
 * Responsive image helpers.
 * Unsplash and Pexels URLs get width-based srcsets; local images are returned as-is.
 */
const RESPONSIVE_WIDTHS = [480, 800, 1200, 1600];

const providerOf = (src) => {
  if (typeof src !== 'string') return null;
  if (src.includes('images.unsplash.com')) return 'unsplash';
  if (src.includes('images.pexels.com')) return 'pexels';
  return null;
};

export function buildImageUrl(src, width = 1200, quality = 70) {
  const provider = providerOf(src);
  if (!provider) return src;
  const url = new URL(src);
  if (provider === 'unsplash') {
    url.searchParams.set('auto', 'format');
    url.searchParams.set('fit', 'crop');
    url.searchParams.set('q', String(quality));
  } else {
    url.searchParams.set('auto', 'compress');
    url.searchParams.set('cs', 'tinysrgb');
  }
  url.searchParams.set('w', String(width));
  return url.toString();
}

export function buildSrcSet(src, maxWidth = 1600) {
  if (!providerOf(src)) return undefined;
  return RESPONSIVE_WIDTHS.filter((w) => w <= maxWidth)
    .map((w) => `${buildImageUrl(src, w)} ${w}w`)
    .join(', ');
}
