import React from 'react';
import { FormData, ValidationErrors } from '../types/form';
import { FormInput, FormTextarea } from '../components/FormFields';

interface StepProps {
  data: FormData;
  onChange: (field: keyof FormData, value: FormData[keyof FormData]) => void;
  errors: ValidationErrors;
}

const Step3IdentityCore: React.FC<StepProps> = ({ data, onChange, errors }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChange(e.target.name as keyof FormData, e.target.value);
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="mb-8">
        <h2 className="text-h1 font-bold text-text-primary mb-2">Identity Core</h2>
        <p className="text-body text-text-secondary">
          Define your personal brand essence and professional narrative.
        </p>
      </div>

      <FormInput
        label="One-Sentence Introduction"
        name="oneSentenceIntro"
        value={data.oneSentenceIntro}
        onChange={handleChange}
        placeholder="I help [audience] achieve [outcome] through [method]"
        required
        error={errors.oneSentenceIntro}
        helper="Your elevator pitch in one powerful sentence"
        maxLength={240}
      />

      <FormInput
        label="Current Titles / Roles"
        name="currentTitles"
        value={data.currentTitles}
        onChange={handleChange}
        placeholder="e.g., CEO, Author, Keynote Speaker, Executive Coach"
        required
        error={errors.currentTitles}
        helper="List all titles you currently hold"
        maxLength={300}
      />

      <FormTextarea
        label="Short Bio"
        name="shortBio"
        value={data.shortBio}
        onChange={handleChange}
        placeholder="Write a compelling 100-150 word bio that captures your essence, achievements, and what makes you unique..."
        required
        error={errors.shortBio}
        rows={6}
        maxLength={1200}
        helper="100-150 words recommended for website use"
      />

      <FormTextarea
        label="Full Bio"
        name="fullBio"
        value={data.fullBio}
        onChange={handleChange}
        placeholder="Expand your story here. Include your journey, key milestones, philosophy, and vision. This can be used for press kits and detailed 'About' pages..."
        rows={10}
        maxLength={5000}
        helper="Comprehensive version for press and media kits"
      />

      <div className="border-t border-border-subtle pt-6 mt-8">
        <h3 className="text-label font-medium text-text-secondary uppercase tracking-widest mb-4">
          Recognition & Media
        </h3>
        <FormTextarea
          label="Awards, Media Features & Accolades"
          name="awardsMedia"
          value={data.awardsMedia}
          onChange={handleChange}
          placeholder="List notable achievements:&#10;- Featured in Forbes 30 Under 30&#10;- TEDx Speaker 2023&#10;- Author of bestselling book 'Title'&#10;- Award Name (Year)"
          rows={6}
          maxLength={2000}
          helper="Include media appearances, awards, certifications, and notable achievements"
        />
      </div>
    </div>
  );
};

export default Step3IdentityCore;
