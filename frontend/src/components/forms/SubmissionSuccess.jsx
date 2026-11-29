import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import Button from '@/components/common/Button';
import Ornament from '@/components/common/Ornament';
import WhatsAppIcon from '@/components/common/WhatsAppIcon';
import { buildWhatsAppLink } from '@/utils/whatsapp';
import { ROUTES } from '@/routes/routePaths';

/** Confirmation panel shown after a successful form submission. */
export default function SubmissionSuccess({ title, message, referenceId, isMock, onReset, resetLabel = 'Send another enquiry' }) {
  const headingRef = useRef(null);
  const whatsapp = buildWhatsAppLink(
    referenceId ? `Hello SHUBHARAMBH Events, I just submitted an enquiry (ref: ${referenceId}).` : undefined,
  );

  // Move focus to the confirmation so screen-reader users hear it.
  useEffect(() => headingRef.current?.focus(), []);

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="py-6 text-center" role="status" aria-live="polite">
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-100 text-gold-600 dark:bg-gold-400/15 dark:text-gold-300">
        <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
      </span>
      <h2 ref={headingRef} tabIndex={-1} className="mt-6 text-3xl outline-none sm:text-4xl">
        {title}
      </h2>
      <Ornament className="mt-4" />
      <p className="mx-auto mt-4 max-w-md leading-relaxed text-ink-muted">{message}</p>

      {referenceId && (
        <p className="mx-auto mt-6 inline-flex flex-col rounded-2xl border border-dashed border-gold-400/70 px-6 py-3">
          <span className="text-[0.65rem] uppercase tracking-luxe text-ink-muted">Your reference</span>
          <span className="mt-1 font-mono text-lg font-semibold text-maroon-700 dark:text-gold-300">{referenceId}</span>
        </p>
      )}

      {isMock && (
        <p className="mx-auto mt-4 max-w-md text-xs text-ink-muted">
          Preview mode: this submission was simulated because no backend is connected yet.
        </p>
      )}

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        {whatsapp && (
          <Button href={whatsapp} target="_blank" rel="noopener noreferrer" variant="outline" icon={WhatsAppIcon} iconPosition="left">
            Follow up on WhatsApp
          </Button>
        )}
        <Button to={ROUTES.home} variant="ghost" icon={ArrowRight}>
          Back to home
        </Button>
        {onReset && (
          <Button type="button" variant="primary" onClick={onReset}>
            {resetLabel}
          </Button>
        )}
      </div>
    </motion.div>
  );
}
