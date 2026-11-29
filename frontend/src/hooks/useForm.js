import { useCallback, useState } from 'react';
import { validateForm } from '@/utils/validators';

/**
 * Generic form state + validation hook.
 * @param {object} initialValues
 * @param {object} schema  field -> array of validator functions (see utils/validators.js)
 */
export function useForm(initialValues, schema) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateField = useCallback(
    (name, nextValues) => {
      const fieldErrors = validateForm({ [name]: schema[name] || [] }, nextValues);
      setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }));
    },
    [schema],
  );

  const setFieldValue = useCallback(
    (name, value) => {
      const next = { ...values, [name]: value };
      setValues(next);
      // Re-validate live once the user has interacted with the field.
      if (touched[name]) validateField(name, next);
    },
    [values, touched, validateField],
  );

  const handleChange = useCallback(
    (event) => {
      const { name, value, type, checked } = event.target;
      setFieldValue(name, type === 'checkbox' ? checked : value);
    },
    [setFieldValue],
  );

  const handleBlur = useCallback(
    (event) => {
      const { name } = event.target;
      setTouched((prev) => ({ ...prev, [name]: true }));
      validateField(name, values);
    },
    [validateField, values],
  );

  /** Validates everything; returns true when the form is valid. */
  const validateAll = useCallback(() => {
    const allErrors = validateForm(schema, values);
    setErrors(allErrors);
    setTouched(Object.keys(schema).reduce((acc, key) => ({ ...acc, [key]: true }), {}));
    return Object.values(allErrors).every((e) => !e);
  }, [schema, values]);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  return { values, errors, touched, handleChange, handleBlur, setFieldValue, validateAll, reset, setValues };
}
