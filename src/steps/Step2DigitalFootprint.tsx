import React from 'react';
import { FormData, ValidationErrors } from '../types/form';
import { FormInput, FormSelect, FormTextarea } from '../components/FormFields';

interface StepProps {
  data: FormData;
  onChange: (field: keyof FormData, value: FormData[keyof FormData]) => void;
  errors: ValidationErrors;
}

const domainOptions = [
  { value: 'yes', label: 'Yes, I own my domain' },
  { value: 'no', label: 'No, I need to acquire one' },
  { value: 'not_sure', label: 'Not sure / Need help' },
];

const Step2DigitalFootprint: React.FC<StepProps> = ({ data, onChange, errors }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    onChange(e.target.name as keyof FormData, e.target.value);
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="mb-8">
        <h2 className="text-h1 font-bold text-text-primary mb-2">Digital Footprint</h2>
        <p className="text-body text-text-secondary">
          Map your current digital presence and online territories.
        </p>
      </div>

      <FormSelect
        label="Do you own your main domain?"
        name="ownsMainDomain"
        value={data.ownsMainDomain}
        onChange={handleChange}
        options={domainOptions}
        required
        error={errors.ownsMainDomain}
      />

      <FormTextarea
        label="Domains Owned"
        name="domainsOwned"
        value={data.domainsOwned}
        onChange={handleChange}
        placeholder="List all domains you own, one per line:&#10;example.com&#10;mybrand.org&#10;myname.io"
        rows={4}
        helper="Include all variations and extensions"
      />

      <FormInput
        label="Domain Registrar"
        name="domainRegistrar"
        value={data.domainRegistrar}
        onChange={handleChange}
        placeholder="e.g., GoDaddy, Namecheap, Google Domains"
        helper="Where your domains are registered"
      />

      <div className="border-t border-border-subtle pt-6 mt-8">
        <h3 className="text-label font-medium text-text-secondary uppercase tracking-widest mb-4">
          Social Media Profiles
        </h3>
        <FormTextarea
          label="Social Links"
          name="socialLinks"
          value={data.socialLinks}
          onChange={handleChange}
          placeholder="List your social media profiles:&#10;LinkedIn: linkedin.com/in/yourprofile&#10;X/Twitter: x.com/yourhandle&#10;Instagram: instagram.com/yourhandle&#10;Facebook: facebook.com/yourpage&#10;YouTube: youtube.com/@yourchannel&#10;TikTok: tiktok.com/@yourhandle"
          rows={8}
          helper="Include all active social profiles"
        />
      </div>
    </div>
  );
};

export default Step2DigitalFootprint;
