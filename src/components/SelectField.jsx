import { useId } from 'react';
import FormField from './FormField';

export default function SelectField({ label, error, options, placeholder = '선택해 주세요', ...selectProps }) {
  const id = useId();
  return (
    <FormField label={label} htmlFor={id} error={error}>
      <select
        id={id}
        className="input"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...selectProps}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </FormField>
  );
}
