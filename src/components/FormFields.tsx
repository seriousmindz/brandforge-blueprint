import React from 'react';

interface FormInputProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
  error?: string;
  helper?: string;
  maxLength?: number;
}

export const FormInput: React.FC<FormInputProps> = ({
  label,
  name,
  value,
  onChange,
  type = 'text',
  placeholder,
  required = false,
  error,
  helper,
  maxLength,
}) => {
  return (
    <div className="space-y-1">
      <label className="label-tech">
        {label}
        {required && <span className="text-electric ml-1">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        className={`input-console ${error ? 'error border-error' : ''}`}
      />
      {helper && !error && (
        <p className="text-tiny text-text-tertiary mt-1">{helper}</p>
      )}
      {error && (
        <p className="text-tiny text-error mt-1">{error}</p>
      )}
    </div>
  );
};

interface FormTextareaProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  helper?: string;
  rows?: number;
  maxLength?: number;
}

export const FormTextarea: React.FC<FormTextareaProps> = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  required = false,
  error,
  helper,
  rows = 4,
  maxLength,
}) => {
  return (
    <div className="space-y-1">
      <label className="label-tech">
        {label}
        {required && <span className="text-electric ml-1">*</span>}
      </label>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        className={`input-console resize-none ${error ? 'error border-error' : ''}`}
      />
      {helper && !error && (
        <p className="text-tiny text-text-tertiary mt-1">{helper}</p>
      )}
      {error && (
        <p className="text-tiny text-error mt-1">{error}</p>
      )}
      {maxLength && (
        <p className="text-tiny text-text-tertiary text-right">
          {value.length} / {maxLength}
        </p>
      )}
    </div>
  );
};

interface FormSelectProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: { value: string; label: string }[];
  required?: boolean;
  error?: string;
  placeholder?: string;
}

export const FormSelect: React.FC<FormSelectProps> = ({
  label,
  name,
  value,
  onChange,
  options,
  required = false,
  error,
  placeholder = 'Select an option',
}) => {
  return (
    <div className="space-y-1">
      <label className="label-tech">
        {label}
        {required && <span className="text-electric ml-1">*</span>}
      </label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className={`input-console appearance-none cursor-pointer ${error ? 'error border-error' : ''}`}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23888888'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 12px center',
          backgroundSize: '16px',
          paddingRight: '40px',
        }}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="text-tiny text-error mt-1">{error}</p>
      )}
    </div>
  );
};

interface TagSelectProps {
  label: string;
  options: { value: string; label: string }[];
  selected: string[];
  onChange: (selected: string[]) => void;
  required?: boolean;
  error?: string;
}

export const TagSelect: React.FC<TagSelectProps> = ({
  label,
  options,
  selected,
  onChange,
  required = false,
  error,
}) => {
  const toggleTag = (value: string) => {
    if (selected.includes(value)) {
      onChange(selected.filter((v) => v !== value));
    } else {
      onChange([...selected, value]);
    }
  };

  return (
    <div className="space-y-2">
      <label className="label-tech">
        {label}
        {required && <span className="text-electric ml-1">*</span>}
      </label>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => toggleTag(opt.value)}
            className={`tag-select ${selected.includes(opt.value) ? 'selected' : ''}`}
          >
            {opt.label}
          </button>
        ))}
      </div>
      {error && (
        <p className="text-tiny text-error mt-1">{error}</p>
      )}
    </div>
  );
};

interface FormCheckboxProps {
  label: string;
  name: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const FormCheckbox: React.FC<FormCheckboxProps> = ({
  label,
  name,
  checked,
  onChange,
}) => {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <div className="relative">
        <input
          type="checkbox"
          name={name}
          checked={checked}
          onChange={onChange}
          className="sr-only"
        />
        <div className={`w-5 h-5 rounded-sharp border-2 transition-all duration-200
          ${checked 
            ? 'bg-electric border-electric' 
            : 'bg-transparent border-border-subtle group-hover:border-text-secondary'
          }
        `}>
          {checked && (
            <svg 
              className="w-full h-full text-white p-0.5" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="3"
            >
              <path d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
      </div>
      <span className="text-body text-text-primary">{label}</span>
    </label>
  );
};
