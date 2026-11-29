import { AnimatePresence, motion } from 'framer-motion';
import { ZoomIn } from 'lucide-react';
import SmartImage from '@/components/common/SmartImage';
import SampleBadge from '@/components/common/SampleBadge';
import { cn } from '@/utils/cn';

const ASPECT = { portrait: 'aspect-[3/4]', landscape: 'aspect-[4/3]', square: 'aspect-square' };

/** Masonry gallery. Clicking an image calls onOpen(index). */
export default function GalleryGrid({ items, onOpen, categoryLabels = {} }) {
  return (
    <motion.div layout className="masonry columns-1 sm:columns-2 lg:columns-3">
      <AnimatePresence mode="popLayout">
        {items.map((item, index) => (
          <motion.figure
            layout
            key={item.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4 }}
            className="group relative overflow-hidden rounded-3xl shadow-soft"
          >
            <button type="button" onClick={() => onOpen(index)} className="block w-full text-left" aria-label={`Open image: ${item.title}`}>
              <SmartImage
                src={item.image}
                alt={`${item.title} (sample inspiration)`}
                width={800}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className={cn(ASPECT[item.aspect] || 'aspect-[4/3]')}
                imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
              {item.isSample && <SampleBadge className="absolute left-4 top-4" />}
              <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 text-maroon-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </span>
              <figcaption className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[0.65rem] font-semibold uppercase tracking-luxe text-gold-200">{categoryLabels[item.category] || item.category}</p>
                <p className="mt-1 font-display text-xl text-ivory">{item.title}</p>
              </figcaption>
            </button>
          </motion.figure>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
