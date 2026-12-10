import React from 'react';

export interface FormFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'email' | 'password' | 'tel';
  placeholder?: string;
  required?: boolean;
  multiline?: boolean;
  rows?: number;
}

const INPUT_BASE_CLASS =
  'w-full px-3.5 py-2.5 rounded-xl border border-brand-border-modal bg-brand-surface-modal text-sm text-ink-modal focus:bg-white focus:border-brand-primary focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand-primary';

export const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  required = false,
  multiline = false,
  rows = 3,
}) => {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-semibold text-ink-modal mb-1.5"
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          rows={rows}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={INPUT_BASE_CLASS}
        />
      ) : (
        <input
          id={id}
          type={type}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`min-h-[44px] ${INPUT_BASE_CLASS}`}
        />
      )}
    </div>
  );
};
