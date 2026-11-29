import { Send } from 'lucide-react';
import FormField from './FormField';
import FormAlert from './FormAlert';
import SubmissionSuccess from './SubmissionSuccess';
import { useFormSubmission } from './useFormSubmission';
import Button from '@/components/common/Button';
import { useForm } from '@/hooks/useForm';
import { contactService } from '@/services/contactService';
import { contactInitialValues, contactSchema } from '@/utils/formSchemas';
import { budgetRangeOptions, eventTypeOptions } from '@/data/formOptions';
import { todayISO } from '@/utils/validators';

export default function ContactForm() {
  const form = useForm(contactInitialValues, contactSchema);
  const submission = useFormSubmission(contactService.send);
  const { values, errors, handleChange, handleBlur } = form;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (values.website) return; // Bot filled the honeypot — silently ignore.
    if (!form.validateAll()) {
      submission.setErrorMessage('Please correct the highlighted fields and try again.');
      return;
    }
    const { website, ...payload } = values;
    await submission.submit({
      ...payload,
      guestCount: payload.guestCount ? Number(payload.guestCount) : undefined,
    });
  };

  if (submission.status === 'success') {
    return (
      <SubmissionSuccess
        title="Thank you for reaching out!"
        message="We’ve received your message and will get back to you shortly to discuss your celebration."
        referenceId={submission.result?.referenceId}
        isMock={submission.result?.mock}
        resetLabel="Send another message"
        onReset={() => {
          form.reset();
          submission.resetSubmission();
        }}
      />
    );
  }

  const field = (name) => ({ name, value: values[name], onChange: handleChange, onBlur: handleBlur, error: errors[name] });

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6" aria-label="Contact form">
      <FormAlert message={submission.errorMessage} />

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Full Name" required autoComplete="name" placeholder="Your full name" {...field('fullName')} />
        <FormField label="Phone Number" type="tel" required autoComplete="tel" inputMode="tel" placeholder="10-digit mobile number" {...field('phone')} />
        <FormField label="Email Address" type="email" required autoComplete="email" placeholder="you@example.com" {...field('email')} />
        <FormField label="Event Type" as="select" required options={eventTypeOptions} placeholder="Select event type" {...field('eventType')} />
        <FormField label="Event Date" type="date" min={todayISO()} {...field('eventDate')} />
        <FormField label="Expected Guest Count" type="number" min="1" inputMode="numeric" placeholder="e.g. 150" {...field('guestCount')} />
        <FormField label="Event Location" placeholder="City or venue" {...field('eventLocation')} />
        <FormField label="Estimated Budget" as="select" options={budgetRangeOptions} placeholder="Select a range" {...field('budget')} />
      </div>

      <FormField label="Additional Requirements" as="textarea" placeholder="Tell us about your occasion, traditions, themes or anything else we should know." {...field('message')} />

      {/* Honeypot: hidden from people, tempting for bots. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={handleChange} />
      </div>

      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-muted">
          Fields marked <span className="text-maroon-500 dark:text-gold-300">*</span> are required. We only use your details to respond to your enquiry.
        </p>
        <Button type="submit" isLoading={submission.isSubmitting} icon={Send} className="w-full shrink-0 sm:w-auto">
          {submission.isSubmitting ? 'Sending…' : 'Send Message'}
        </Button>
      </div>
    </form>
  );
}
