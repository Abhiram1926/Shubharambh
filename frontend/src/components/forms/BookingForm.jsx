import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CalendarCheck, Info } from 'lucide-react';
import FormField from './FormField';
import FormAlert from './FormAlert';
import MultiSelectChips from './MultiSelectChips';
import SubmissionSuccess from './SubmissionSuccess';
import { useFormSubmission } from './useFormSubmission';
import Button from '@/components/common/Button';
import { useForm } from '@/hooks/useForm';
import { enquiryService } from '@/services/enquiryService';
import { bookingInitialValues, bookingSchema } from '@/utils/formSchemas';
import { todayISO } from '@/utils/validators';
import {
  budgetRangeOptions,
  eventCategoryOptions,
  requiredServiceOptions,
  serviceToCategory,
  serviceToRequiredService,
} from '@/data/formOptions';
import { packages } from '@/data/packages';

function SectionLabel({ number, children }) {
  return (
    <h3 className="flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-luxe text-ink">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-maroon-600 text-[0.7rem] text-gold-200">{number}</span>
      {children}
    </h3>
  );
}

export default function BookingForm() {
  const [searchParams] = useSearchParams();
  const form = useForm(bookingInitialValues, bookingSchema);
  const submission = useFormSubmission(enquiryService.create);
  const { values, errors, handleChange, handleBlur, setFieldValue, setValues } = form;

  // Pre-fill from "Enquire Now" links, e.g. ?service=catering or ?package=premium
  useEffect(() => {
    const service = searchParams.get('service');
    const pkg = searchParams.get('package');
    setValues((prev) => ({
      ...prev,
      eventCategory: serviceToCategory[service] || prev.eventCategory,
      services: serviceToRequiredService[service]
        ? Array.from(new Set([...prev.services, serviceToRequiredService[service]]))
        : prev.services,
      packageId: packages.some((p) => p.id === pkg) ? pkg : prev.packageId,
    }));
  }, [searchParams, setValues]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (values.website) return; // honeypot
    if (!form.validateAll()) {
      submission.setErrorMessage('Please correct the highlighted fields and try again.');
      // Move focus to the first invalid field.
      window.requestAnimationFrame(() => document.querySelector('[aria-invalid="true"]')?.focus());
      return;
    }
    const { website, consent, ...payload } = values;
    await submission.submit({ ...payload, guestCount: Number(payload.guestCount), packageId: payload.packageId || undefined });
  };

  if (submission.status === 'success') {
    return (
      <SubmissionSuccess
        title="Your enquiry has been received"
        message="Thank you for considering SHUBHARAMBH. Our team will review your requirements and contact you to discuss a customised proposal. Please note this is an enquiry — your booking is confirmed only after we finalise the details together."
        referenceId={submission.result?.referenceId}
        isMock={submission.result?.mock}
        onReset={() => {
          form.reset();
          submission.resetSubmission();
        }}
      />
    );
  }

  const field = (name) => ({ name, value: values[name], onChange: handleChange, onBlur: handleBlur, error: errors[name] });
  const packageOptions = packages.map((p) => ({ value: p.id, label: p.name }));

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-10" aria-label="Book an event enquiry form">
      <FormAlert message={submission.errorMessage} />

      <div className="space-y-5">
        <SectionLabel number="1">Your details</SectionLabel>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Customer Name" required autoComplete="name" placeholder="Your full name" className="sm:col-span-2" {...field('customerName')} />
          <FormField label="Mobile Number" type="tel" required autoComplete="tel" inputMode="tel" placeholder="10-digit mobile number" {...field('mobile')} />
          <FormField label="Email" type="email" required autoComplete="email" placeholder="you@example.com" {...field('email')} />
        </div>
      </div>

      <div className="space-y-5">
        <SectionLabel number="2">Event details</SectionLabel>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Event Category" as="select" required options={eventCategoryOptions} placeholder="Select a category" {...field('eventCategory')} />
          <FormField label="Event Date" type="date" required min={todayISO()} {...field('eventDate')} />
          <FormField label="Event Venue" required placeholder="Venue name or city" hint="If the venue isn’t decided yet, just enter the city." {...field('venue')} />
          <FormField label="Number of Guests" type="number" required min="1" inputMode="numeric" placeholder="e.g. 200" {...field('guestCount')} />
        </div>
      </div>

      <div className="space-y-5">
        <SectionLabel number="3">What you need</SectionLabel>
        <MultiSelectChips
          label="Required Services"
          name="services"
          required
          options={requiredServiceOptions}
          value={values.services}
          onChange={setFieldValue}
          error={errors.services}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Budget Range" as="select" options={budgetRangeOptions} placeholder="Select a range" {...field('budgetRange')} />
          <FormField label="Preferred Package" as="select" options={packageOptions} placeholder="No preference" {...field('packageId')} />
        </div>
        <FormField label="Additional Notes" as="textarea" placeholder="Traditions to follow, themes, timings, dietary needs or anything else." {...field('notes')} />
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="booking-website">Website</label>
        <input id="booking-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={handleChange} />
      </div>

      <div className="space-y-5 border-t border-line pt-8">
        <div>
          <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-muted">
            <input
              type="checkbox"
              name="consent"
              checked={values.consent}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={errors.consent ? 'true' : 'false'}
              aria-describedby={errors.consent ? 'field-consent-error' : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-line accent-maroon-600"
            />
            I agree to be contacted by SHUBHARAMBH Events by phone, email or WhatsApp about this enquiry.
          </label>
          {errors.consent && (
            <p id="field-consent-error" className="form-error" role="alert">
              {errors.consent}
            </p>
          )}
        </div>

        <div className="flex items-start gap-3 rounded-2xl bg-gold-50 p-4 text-sm text-gold-700 dark:bg-gold-400/10 dark:text-gold-200">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>This form sends a booking <strong>request</strong>. No payment is taken, and your date is confirmed only after we share and you approve a proposal.</p>
        </div>

        <Button type="submit" size="lg" isLoading={submission.isSubmitting} icon={CalendarCheck} className="w-full sm:w-auto">
          {submission.isSubmitting ? 'Submitting…' : 'Submit Enquiry'}
        </Button>
      </div>
    </form>
  );
}
