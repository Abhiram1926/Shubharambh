import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

const VARIANTS = {
  primary:
    'bg-maroon-600 text-ivory hover:bg-maroon-700 shadow-lift/40 dark:bg-gold-400 dark:text-charcoal dark:hover:bg-gold-300',
  gold: 'bg-gold-sheen text-charcoal hover:brightness-105 shadow-soft',
  outline:
    'border border-maroon-600/40 text-maroon-700 hover:border-maroon-600 hover:bg-maroon-600 hover:text-ivory dark:border-gold-300/50 dark:text-gold-200 dark:hover:bg-gold-400 dark:hover:text-charcoal',
  light: 'border border-ivory/50 text-ivory backdrop-blur-sm hover:bg-ivory hover:text-maroon-700',
  ghost: 'text-ink hover:bg-surface-alt/70',
};

const SIZES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-[0.95rem]',
  lg: 'px-8 py-3.5 text-base',
};

/**
 * Reusable button. Renders a router <Link> when `to` is set, an <a> when
 * `href` is set, otherwise a <button>.
 */
const Button = forwardRef(function Button(
  { as, to, href, variant = 'primary', size = 'md', isLoading = false, icon: Icon, iconPosition = 'right', className, children, disabled, ...props },
  ref,
) {
  const classes = cn(
    'group inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide',
    'transition-all duration-300 ease-out disabled:cursor-not-allowed disabled:opacity-60',
    VARIANTS[variant],
    SIZES[size],
    className,
  );

  const content = (
    <>
      {isLoading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {!isLoading && Icon && iconPosition === 'left' && <Icon className="h-4 w-4" aria-hidden="true" />}
      <span>{children}</span>
      {!isLoading && Icon && iconPosition === 'right' && (
        <Icon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
      )}
    </>
  );

  if (to) {
    return (
      <Link ref={ref} to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a ref={ref} href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  const Component = as || 'button';
  return (
    <Component ref={ref} className={classes} disabled={disabled || isLoading} aria-busy={isLoading || undefined} {...props}>
      {content}
    </Component>
  );
});

export default Button;
