import React from 'react';
import { FormData, ValidationErrors } from '../types/form';
import { FormTextarea, TagSelect } from '../components/FormFields';

interface StepProps {
  data: FormData;
  onChange: (field: keyof FormData, value: FormData[keyof FormData]) => void;
  errors: ValidationErrors;
}

const audienceOptions = [
  { value: 'youth', label: 'Youth' },
  { value: 'young_adults', label: 'Young Adults' },
  { value: 'adults', label: 'Adults' },
  { value: 'returning_citizens', label: 'Returning Citizens' },
  { value: 'justice_involved_youth', label: 'Justice-Involved Youth' },
  { value: 'families', label: 'Families' },
  { value: 'organizations', label: 'Organizations' },
  { value: 'other', label: 'Other' },
];

const Step4OrgMatrix: React.FC<StepProps> = ({ data, onChange, errors }) => {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.name as keyof FormData, e.target.value);
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="mb-8">
        <h2 className="text-h1 font-bold text-text-primary mb-2">Organization Matrix</h2>
        <p className="text-body text-text-secondary">
          Define your organizational structure, impact areas, and the audiences you serve.
        </p>
      </div>

      <FormTextarea
        label="Organization Description"
        name="orgDescription"
        value={data.orgDescription}
        onChange={handleChange}
        placeholder="Describe your organization's mission, vision, and core purpose. What problem do you solve? What change do you create in the world?"
        rows={5}
        maxLength={1000}
        helper="30-100 words describing your organization"
      />

      <TagSelect
        label="Audiences Served"
        options={audienceOptions}
        selected={data.audiencesServed}
        onChange={(selected) => onChange('audiencesServed', selected)}
        required
        error={errors.audiencesServed}
      />

      {data.audiencesServed.includes('other') && (
        <FormTextarea
          label="Other Audiences (Please Specify)"
          name="audiencesServedOther"
          value={data.audiencesServedOther}
          onChange={handleChange}
          placeholder="Describe other audiences you serve..."
          rows={2}
          maxLength={400}
        />
      )}

      <FormTextarea
        label="Programs & Services"
        name="programsList"
        value={data.programsList}
        onChange={handleChange}
        placeholder="List your programs and services:&#10;&#10;1. Program Name - Brief description&#10;2. Service Name - Brief description&#10;3. Workshop Name - Brief description"
        rows={6}
        maxLength={2000}
        helper="Detail all offerings with brief descriptions"
      />

      <div className="border-t border-border-subtle pt-6 mt-8">
        <h3 className="text-label font-medium text-text-secondary uppercase tracking-widest mb-4">
          Impact & Social Proof
        </h3>

        <FormTextarea
          label="Impact Numbers & Metrics"
          name="impactNumbers"
          value={data.impactNumbers}
          onChange={handleChange}
          placeholder="Share your measurable impact:&#10;- 10,000+ lives impacted&#10;- 500+ workshops delivered&#10;- 95% client satisfaction rate&#10;- $2M in grants secured"
          rows={5}
          maxLength={2000}
          helper="Quantifiable achievements and metrics"
        />

        <FormTextarea
          label="Testimonials"
          name="testimonials"
          value={data.testimonials}
          onChange={handleChange}
          placeholder="Include powerful testimonials:&#10;&#10;&quot;Quote from satisfied client or partner...&quot;&#10;- Name, Title, Organization&#10;&#10;&quot;Another testimonial...&quot;&#10;- Name, Title"
          rows={8}
          maxLength={3000}
          helper="Include name, title, and organization for each"
        />
      </div>
    </div>
  );
};

export default Step4OrgMatrix;
