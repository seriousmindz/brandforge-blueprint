import React from 'react';
import { FormData, ValidationErrors } from '../types/form';
import { FormInput, FormSelect } from '../components/FormFields';

interface StepProps {
  data: FormData;
  onChange: (field: keyof FormData, value: FormData[keyof FormData]) => void;
  errors: ValidationErrors;
}

const timezones = [
  { value: 'America/New_York', label: 'Eastern Time (ET)' },
  { value: 'America/Chicago', label: 'Central Time (CT)' },
  { value: 'America/Denver', label: 'Mountain Time (MT)' },
  { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
  { value: 'America/Anchorage', label: 'Alaska Time (AKT)' },
  { value: 'Pacific/Honolulu', label: 'Hawaii Time (HT)' },
  { value: 'Europe/London', label: 'GMT / London' },
  { value: 'Europe/Paris', label: 'Central European Time' },
  { value: 'Asia/Tokyo', label: 'Japan Standard Time' },
  { value: 'Australia/Sydney', label: 'Australian Eastern Time' },
];

const Step1ContactIntel: React.FC<StepProps> = ({ data, onChange, errors }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    onChange(e.target.name as keyof FormData, e.target.value);
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="mb-8">
        <h2 className="text-h1 font-bold text-text-primary mb-2">Contact Intel</h2>
        <p className="text-body text-text-secondary">
          Establish secure communication channels. All information is encrypted and confidential.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormInput
          label="Primary Contact Name"
          name="primaryContactName"
          value={data.primaryContactName}
          onChange={handleChange}
          placeholder="Enter your full name"
          required
          error={errors.primaryContactName}
        />

        <FormInput
          label="Project Email"
          name="projectEmail"
          value={data.projectEmail}
          onChange={handleChange}
          type="email"
          placeholder="your@email.com"
          required
          error={errors.projectEmail}
        />

        <FormInput
          label="Project Mobile"
          name="projectMobile"
          value={data.projectMobile}
          onChange={handleChange}
          type="tel"
          placeholder="+1 (555) 000-0000"
          required
          error={errors.projectMobile}
        />

        <FormInput
          label="Public Email"
          name="publicEmail"
          value={data.publicEmail}
          onChange={handleChange}
          type="email"
          placeholder="public@email.com"
          helper="Email to display publicly on your website"
        />
      </div>

      <div className="border-t border-border-subtle pt-6 mt-8">
        <h3 className="text-label font-medium text-text-secondary uppercase tracking-widest mb-4">
          Assistant Contact (Optional)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FormInput
            label="Assistant Name"
            name="assistantName"
            value={data.assistantName}
            onChange={handleChange}
            placeholder="Assistant's name"
          />

          <FormInput
            label="Assistant Email"
            name="assistantEmail"
            value={data.assistantEmail}
            onChange={handleChange}
            type="email"
            placeholder="assistant@email.com"
          />

          <FormInput
            label="Assistant Phone"
            name="assistantPhone"
            value={data.assistantPhone}
            onChange={handleChange}
            type="tel"
            placeholder="+1 (555) 000-0000"
          />
        </div>
      </div>

      <div className="mt-6">
        <FormSelect
          label="Time Zone"
          name="timeZone"
          value={data.timeZone}
          onChange={handleChange}
          options={timezones}
          required
          error={errors.timeZone}
          placeholder="Select your timezone"
        />
      </div>
    </div>
  );
};

export default Step1ContactIntel;
