import Reveal from './Reveal';
import Ornament from './Ornament';
import { cn } from '@/utils/cn';

/** Consistent eyebrow + title + description block for every section. */
export default function SectionHeading({ eyebrow, title, description, align = 'center', className, titleAs: Title = 'h2' }) {
  const centered = align === 'center';
  return (
    <Reveal className={cn('max-w-2xl', centered ? 'mx-auto text-center' : 'text-left', className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Title className="mt-3 text-4xl leading-[1.1] sm:text-5xl">{title}</Title>
      <Ornament className="mt-5" align={centered ? 'center' : 'left'} />
      {description && <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">{description}</p>}
    </Reveal>
  );
}
