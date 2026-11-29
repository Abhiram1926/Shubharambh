import { useCallback, useMemo, useState } from 'react';
import { Info } from 'lucide-react';
import PageHero from '@/components/common/PageHero';
import AsyncContent from '@/components/common/AsyncContent';
import { CardSkeletonGrid, EmptyState } from '@/components/common/States';
import Button from '@/components/common/Button';
import GalleryFilter from '@/components/gallery/GalleryFilter';
import GalleryGrid from '@/components/gallery/GalleryGrid';
import Lightbox from '@/components/gallery/Lightbox';
import FinalCta from '@/components/home/FinalCta';
import { useAsyncData } from '@/hooks/useAsyncData';
import { usePageMeta } from '@/hooks/usePageMeta';
import { catalogService } from '@/services/catalogService';
import { galleryCategories } from '@/data/gallery';
import { images } from '@/data/images';

const categoryLabels = Object.fromEntries(galleryCategories.map((c) => [c.id, c.label]));

export default function GalleryPage() {
  usePageMeta({
    title: 'Gallery',
    description: 'Browse inspiration for traditional events, weddings, corporate and cultural events, décor and catering.',
  });
  const { data, isLoading, error, reload } = useAsyncData(catalogService.getGallery, []);
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered = useMemo(
    () => (activeCategory === 'all' ? data || [] : (data || []).filter((item) => item.category === activeCategory)),
    [data, activeCategory],
  );

  const counts = useMemo(() => {
    const result = { all: data?.length || 0 };
    (data || []).forEach((item) => {
      result[item.category] = (result[item.category] || 0) + 1;
    });
    return result;
  }, [data]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Inspiration for Your Celebration"
        description="Ideas and moods to spark your own event vision."
        image={images.pageHeroGallery}
        breadcrumb="Gallery"
      />

      <section className="section">
        <div className="container">
          <div className="mx-auto mb-10 flex max-w-3xl items-start gap-3 rounded-2xl border border-gold-300/60 bg-gold-50 p-4 text-sm text-gold-700 dark:border-gold-400/20 dark:bg-gold-400/10 dark:text-gold-200">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>
              <strong>Sample inspiration only.</strong> These royalty-free photographs illustrate the styles we can create. They are not completed SHUBHARAMBH
              projects — our own portfolio will be added after launch.
            </p>
          </div>

          <GalleryFilter categories={galleryCategories} active={activeCategory} onChange={setActiveCategory} counts={isLoading ? {} : counts} />

          <div className="mt-12" role="tabpanel" aria-live="polite">
            <AsyncContent isLoading={isLoading} error={error} data={data} onRetry={reload} skeleton={<CardSkeletonGrid count={6} />} emptyTitle="Gallery coming soon">
              {() =>
                filtered.length ? (
                  <GalleryGrid items={filtered} onOpen={setLightboxIndex} categoryLabels={categoryLabels} />
                ) : (
                  <EmptyState
                    title="No images in this category yet"
                    message="We’re adding more inspiration soon. Try another category."
                    action={
                      <Button variant="outline" size="sm" onClick={() => setActiveCategory('all')}>
                        Show all images
                      </Button>
                    }
                  />
                )
              }
            </AsyncContent>
          </div>
        </div>
      </section>

      <Lightbox items={filtered} index={lightboxIndex} onClose={closeLightbox} onChange={setLightboxIndex} />
      <FinalCta title="Seen Something You Love? Let’s Create It for You." />
    </>
  );
}
