import { useId } from 'react';
import FormField from './FormField';

// controlled input: value 와 onChange 를 부모(폼)가 쥐고 있습니다.
export default function TextField({ label, error, hint, ...inputProps }) {
  const id = useId();
  return (
    <FormField label={label} htmlFor={id} error={error} hint={hint}>
      <input
        id={id}
        className="input"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...inputProps}
      />
    </FormField>
  );
}
