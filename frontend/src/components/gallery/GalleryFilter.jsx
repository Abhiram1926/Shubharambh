import { cn } from '@/utils/cn';

/** Horizontal category filter chips (scrollable on small screens). */
export default function GalleryFilter({ categories, active, onChange, counts = {} }) {
  return (
    <div role="tablist" aria-label="Filter gallery by category" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
      {categories.map((cat) => {
        const isActive = active === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(cat.id)}
            className={cn(
              'shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300',
              isActive
                ? 'border-maroon-600 bg-maroon-600 text-ivory shadow-soft dark:border-gold-400 dark:bg-gold-400 dark:text-charcoal'
                : 'border-line bg-surface text-ink-muted hover:border-gold-400 hover:text-ink',
            )}
          >
            {cat.label}
            {counts[cat.id] !== undefined && <span className="ml-1.5 opacity-60">({counts[cat.id]})</span>}
          </button>
        );
      })}
    </div>
  );
}
