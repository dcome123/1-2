import { useId } from 'react';
import FormField from './FormField';

export default function TextArea({ label, error, hint, rows = 8, ...textareaProps }) {
  const id = useId();
  return (
    <FormField label={label} htmlFor={id} error={error} hint={hint}>
      <textarea
        id={id}
        className="input input--textarea"
        rows={rows}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...textareaProps}
      />
    </FormField>
  );
}
