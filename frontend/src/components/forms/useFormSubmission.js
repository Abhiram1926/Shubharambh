import { useState } from 'react';

/**
 * Tracks the async lifecycle of a form submission.
 * status: 'idle' | 'submitting' | 'success' | 'error'
 */
export function useFormSubmission(submitFn) {
  const [status, setStatus] = useState('idle');
  const [result, setResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const submit = async (payload) => {
    setStatus('submitting');
    setErrorMessage('');
    try {
      const response = await submitFn(payload);
      setResult(response);
      setStatus('success');
      return response;
    } catch (error) {
      setErrorMessage(error?.message || 'Something went wrong. Please try again.');
      setStatus('error');
      return null;
    }
  };

  const resetSubmission = () => {
    setStatus('idle');
    setResult(null);
    setErrorMessage('');
  };

  return { status, result, errorMessage, submit, resetSubmission, setErrorMessage, isSubmitting: status === 'submitting' };
}
