import { InputHTMLAttributes } from 'react';

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string;
}

export function InputField({
  id,
  label,
  error,
  className = '',
  ...rest
}: InputFieldProps) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        className={`${error ? 'invalid' : ''} ${className}`.trim()}
        aria-invalid={Boolean(error)}
        {...rest}
      />
      <span id={`${id}-error`} className="error" aria-live="polite">
        {error}
      </span>
    </div>
  );
}
