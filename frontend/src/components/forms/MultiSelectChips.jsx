import { Check } from 'lucide-react';
import { cn } from '@/utils/cn';

/** Multi-select rendered as toggleable checkbox chips (keyboard accessible). */
export default function MultiSelectChips({ label, name, options, value = [], onChange, error, required = false }) {
  const errorId = `field-${name}-error`;

  const toggle = (optionValue) => {
    const next = value.includes(optionValue) ? value.filter((v) => v !== optionValue) : [...value, optionValue];
    onChange(name, next);
  };

  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend className="form-label">
        {label}
        {required && (
          <span className="ml-0.5 text-maroon-500 dark:text-gold-300" aria-hidden="true">
            *
          </span>
        )}
        <span className="ml-1.5 text-xs font-normal text-ink-muted">(choose all that apply)</span>
      </legend>
      <div className="mt-1 flex flex-wrap gap-2.5">
        {options.map((opt) => {
          const checked = value.includes(opt.value);
          return (
            <label
              key={opt.value}
              className={cn(
                'relative inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition-all duration-200',
                'focus-within:ring-2 focus-within:ring-gold-300/60',
                checked
                  ? 'border-maroon-600 bg-maroon-600 text-ivory dark:border-gold-400 dark:bg-gold-400 dark:text-charcoal'
                  : 'border-line bg-surface text-ink-muted hover:border-gold-400 hover:text-ink',
              )}
            >
              <input type="checkbox" name={name} value={opt.value} checked={checked} onChange={() => toggle(opt.value)} className="sr-only" />
              {checked && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
              {opt.label}
            </label>
          );
        })}
      </div>
      {error && (
        <p id={errorId} className="form-error" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}
