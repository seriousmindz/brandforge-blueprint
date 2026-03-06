import React from 'react';
import { FormData, ValidationErrors } from '../types/form';
import { FormInput, FormSelect, FormTextarea, TagSelect } from '../components/FormFields';

interface StepProps {
  data: FormData;
  onChange: (field: keyof FormData, value: FormData[keyof FormData]) => void;
  errors: ValidationErrors;
}

const bookingFlowOptions = [
  { value: 'inquiry_form', label: 'Inquiry Form on Website' },
  { value: 'book_call', label: 'Book a Call (Calendly, etc.)' },
  { value: 'phone_text', label: 'Phone/Text Direct' },
  { value: 'mixed', label: 'Mixed Approach' },
];

const paymentOptions = [
  { value: 'stripe', label: 'Stripe' },
  { value: 'square', label: 'Square' },
  { value: 'paypal', label: 'PayPal' },
  { value: 'cash_app', label: 'Cash App' },
  { value: 'zelle', label: 'Zelle' },
  { value: 'other', label: 'Other' },
];

const donationOptions = [
  { value: 'existing_nonprofit', label: 'Use existing nonprofit' },
  { value: 'new_brand_options', label: 'Create new donation options' },
  { value: 'both', label: 'Both options' },
  { value: 'not_sure', label: 'Not sure yet' },
];

const Step9OpsLogistics: React.FC<StepProps> = ({ data, onChange, errors }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    onChange(e.target.name as keyof FormData, e.target.value);
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="mb-8">
        <h2 className="text-h1 font-bold text-text-primary mb-2">Operations & Logistics</h2>
        <p className="text-body text-text-secondary">
          Configure your booking flow, payment processing, and operational details.
        </p>
      </div>

      <FormSelect
        label="Preferred Booking Flow"
        name="bookingFlow"
        value={data.bookingFlow}
        onChange={handleChange}
        options={bookingFlowOptions}
        placeholder="How should clients book you?"
      />

      <FormTextarea
        label="Booking Flow Details"
        name="bookingFlowDetail"
        value={data.bookingFlowDetail}
        onChange={handleChange}
        placeholder="Describe your ideal booking process:&#10;&#10;1. Client fills out inquiry form&#10;2. Team reviews within 24 hours&#10;3. Discovery call scheduled&#10;4. Proposal sent&#10;5. Contract and deposit"
        rows={6}
        maxLength={1500}
        helper="Help us understand your current or desired process"
      />

      <div className="border-t border-border-subtle pt-6 mt-8">
        <h3 className="text-label font-medium text-text-secondary uppercase tracking-widest mb-4">
          Payment & Donations
        </h3>

        <TagSelect
          label="Payment Processors"
          options={paymentOptions}
          selected={data.paymentProcessors}
          onChange={(selected) => onChange('paymentProcessors', selected)}
        />

        {data.paymentProcessors.includes('other') && (
          <FormInput
            label="Other Payment Methods"
            name="paymentOther"
            value={data.paymentOther}
            onChange={handleChange}
            placeholder="Specify other payment methods"
            maxLength={400}
          />
        )}

        <FormSelect
          label="Donation Strategy"
          name="donationStrategy"
          value={data.donationStrategy}
          onChange={handleChange}
          options={donationOptions}
          placeholder="How should donations be handled?"
        />
      </div>

      <div className="border-t border-border-subtle pt-6 mt-8">
        <h3 className="text-label font-medium text-text-secondary uppercase tracking-widest mb-4">
          Communication Preferences
        </h3>

        <FormInput
          label="Primary 'From' Email"
          name="primaryFromEmail"
          value={data.primaryFromEmail}
          onChange={handleChange}
          type="email"
          placeholder="noreply@yourbrand.com"
          required
          error={errors.primaryFromEmail}
          helper="Email address for automated messages"
        />

        <FormTextarea
          label="Preferred Call Times"
          name="preferredCallTimes"
          value={data.preferredCallTimes}
          onChange={handleChange}
          placeholder="When are you typically available for calls?&#10;&#10;Monday-Thursday: 10am - 4pm ET&#10;Friday: 10am - 12pm ET&#10;No calls on weekends"
          rows={4}
          maxLength={500}
        />
      </div>
    </div>
  );
};

export default Step9OpsLogistics;
