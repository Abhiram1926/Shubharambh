import { cn } from '@/utils/cn';

/**
 * Accessible form field wrapper. Renders an input, select or textarea with a
 * label, optional hint, and an error message linked via aria-describedby.
 */
export default function FormField({
  label,
  name,
  as = 'input',
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
  hint,
  required = false,
  options,
  placeholder,
  className,
  ...props
}) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [error && errorId, hint && hintId].filter(Boolean).join(' ') || undefined;

  const common = {
    id,
    name,
    value,
    onChange,
    onBlur,
    required,
    'aria-invalid': error ? 'true' : 'false',
    'aria-describedby': describedBy,
    className: 'form-control',
    ...props,
  };

  let control;
  if (as === 'select') {
    control = (
      <select {...common}>
        <option value="">{placeholder || 'Select an option'}</option>
        {options.map((opt) => {
          const optValue = typeof opt === 'string' ? opt : opt.value;
          const optLabel = typeof opt === 'string' ? opt : opt.label;
          return (
            <option key={optValue} value={optValue}>
              {optLabel}
            </option>
          );
        })}
      </select>
    );
  } else if (as === 'textarea') {
    control = <textarea rows={5} placeholder={placeholder} {...common} className={cn(common.className, 'resize-y')} />;
  } else {
    control = <input type={type} placeholder={placeholder} {...common} />;
  }

  return (
    <div className={className}>
      <label htmlFor={id} className="form-label">
        {label}
        {required ? (
          <span className="ml-0.5 text-maroon-500 dark:text-gold-300" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-1.5 text-xs font-normal text-ink-muted">(optional)</span>
        )}
      </label>
      {control}
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-xs text-ink-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="form-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
