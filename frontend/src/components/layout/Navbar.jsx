import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from '@/components/common/Logo';
import Button from '@/components/common/Button';
import ThemeToggle from '@/components/common/ThemeToggle';
import { mainNavigation } from '@/data/navigation';
import { ROUTES } from '@/routes/routePaths';
import { useScrolledPast } from '@/hooks/useScrollPosition';
import { siteConfig } from '@/data/siteConfig';
import { cn } from '@/utils/cn';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const scrolled = useScrolledPast(30);
  const { pathname } = useLocation();
  const closeButtonRef = useRef(null);
  const menuButtonRef = useRef(null);

  // Every page starts with a dark image banner, so the bar is transparent
  // with light text until the user scrolls.
  const solid = scrolled || isOpen;

  useEffect(() => setIsOpen(false), [pathname]);

  // Lock body scroll, handle Escape, and manage focus while the menu is open.
  useEffect(() => {
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && setIsOpen(false);
    window.addEventListener('keydown', onKey);
    const menuButton = menuButtonRef.current;
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
      menuButton?.focus();
    };
  }, [isOpen]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        solid ? 'border-b border-line/60 bg-page/90 py-3 shadow-soft backdrop-blur-xl' : 'bg-transparent py-5',
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-maroon-600 focus:px-4 focus:py-2 focus:text-ivory"
      >
        Skip to content
      </a>

      <nav className="container flex items-center justify-between gap-6" aria-label="Main navigation">
        <Logo tone={solid ? 'default' : 'light'} />

        <ul className="hidden items-center gap-1 lg:flex">
          {mainNavigation.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === ROUTES.home}
                className={({ isActive }) =>
                  cn(
                    'relative px-3.5 py-2 text-[0.9rem] font-medium transition-colors',
                    'after:absolute after:inset-x-3.5 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold-400 after:transition-transform after:duration-300',
                    isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100',
                    solid
                      ? isActive
                        ? 'text-maroon-700 dark:text-gold-300'
                        : 'text-ink/80 hover:text-ink'
                      : isActive
                        ? 'text-gold-200'
                        : 'text-ivory/85 hover:text-ivory',
                  )
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle className={solid ? 'text-ink' : 'text-ivory'} />
          <Button to={ROUTES.book} size="sm" variant={solid ? 'primary' : 'gold'} className="hidden sm:inline-flex">
            Book an Event
          </Button>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsOpen(true)}
            className={cn('flex h-10 w-10 items-center justify-center rounded-full lg:hidden', solid ? 'text-ink' : 'text-ivory')}
            aria-label="Open menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* Portalled to <body>: the header's backdrop-filter would otherwise
          trap this fixed-position panel inside the header bar. */}
      {createPortal(
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-charcoal/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              className="fixed inset-y-0 right-0 z-50 flex w-[86%] max-w-sm flex-col bg-page px-7 pb-8 pt-6 shadow-2xl lg:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-surface-alt"
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>

              <ul className="mt-10 space-y-1">
                {mainNavigation.map((item, i) => (
                  <motion.li key={item.to} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.1 }}>
                    <NavLink
                      to={item.to}
                      end={item.to === ROUTES.home}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center justify-between border-b border-line/60 py-4 font-display text-2xl',
                          isActive ? 'text-maroon-700 dark:text-gold-300' : 'text-ink',
                        )
                      }
                    >
                      {item.label}
                      <ArrowRight className="h-4 w-4 text-gold-500" aria-hidden="true" />
                    </NavLink>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto space-y-4">
                <Button to={ROUTES.book} className="w-full" icon={ArrowRight}>
                  Book an Event
                </Button>
                <p className="text-center text-xs uppercase tracking-luxe text-ink-muted">{siteConfig.tagline}</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>,
        document.body,
      )}
    </header>
  );
}
