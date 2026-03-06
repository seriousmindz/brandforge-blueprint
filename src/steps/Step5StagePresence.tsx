import React from 'react';
import { FormData, ValidationErrors } from '../types/form';
import { FormTextarea, TagSelect } from '../components/FormFields';

interface StepProps {
  data: FormData;
  onChange: (field: keyof FormData, value: FormData[keyof FormData]) => void;
  errors: ValidationErrors;
}

const engagementOptions = [
  { value: 'keynote', label: 'Keynote Speaking' },
  { value: 'workshop', label: 'Workshops' },
  { value: 'panel', label: 'Panel Discussions' },
  { value: 'faith_based', label: 'Faith-Based Events' },
  { value: 'consulting', label: 'Consulting' },
  { value: 'other', label: 'Other' },
];

const audienceOptions = [
  { value: 'cities', label: 'Cities/Government' },
  { value: 'schools', label: 'Schools/Universities' },
  { value: 'churches', label: 'Churches/Faith Orgs' },
  { value: 'nonprofits', label: 'Nonprofits' },
  { value: 'justice_systems', label: 'Justice Systems' },
  { value: 'conferences', label: 'Conferences' },
  { value: 'corporations', label: 'Corporations' },
  { value: 'other', label: 'Other' },
];

const Step5StagePresence: React.FC<StepProps> = ({ data, onChange, errors }) => {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.name as keyof FormData, e.target.value);
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="mb-8">
        <h2 className="text-h1 font-bold text-text-primary mb-2">Stage Presence</h2>
        <p className="text-body text-text-secondary">
          Showcase your speaking engagements, workshops, and presentation offerings.
        </p>
      </div>

      <TagSelect
        label="Types of Engagements"
        options={engagementOptions}
        selected={data.engagementTypes}
        onChange={(selected) => onChange('engagementTypes', selected)}
      />

      {data.engagementTypes.includes('other') && (
        <FormTextarea
          label="Other Engagement Types"
          name="engagementOther"
          value={data.engagementOther}
          onChange={handleChange}
          placeholder="Describe other types of engagements..."
          rows={2}
          maxLength={400}
        />
      )}

      <FormTextarea
        label="Talks & Workshops"
        name="talksWorkshops"
        value={data.talksWorkshops}
        onChange={handleChange}
        placeholder="List your signature talks and workshops:&#10;&#10;KEYNOTE: 'Title of Talk'&#10;Duration: 45-60 minutes&#10;Description: Brief overview of the talk content and takeaways&#10;&#10;WORKSHOP: 'Workshop Title'&#10;Duration: Half-day&#10;Description: What participants will learn and do"
        rows={10}
        maxLength={3000}
        helper="Include titles, durations, and descriptions"
      />

      <TagSelect
        label="Ideal Audiences / Venues"
        options={audienceOptions}
        selected={data.idealAudiences}
        onChange={(selected) => onChange('idealAudiences', selected)}
      />

      {data.idealAudiences.includes('other') && (
        <FormTextarea
          label="Other Ideal Audiences"
          name="idealAudiencesOther"
          value={data.idealAudiencesOther}
          onChange={handleChange}
          placeholder="Describe other ideal audiences..."
          rows={2}
          maxLength={400}
        />
      )}

      <div className="border-t border-border-subtle pt-6 mt-8">
        <h3 className="text-label font-medium text-text-secondary uppercase tracking-widest mb-4">
          Pricing & Media
        </h3>

        <FormTextarea
          label="Speaking Fees"
          name="speakingFees"
          value={data.speakingFees}
          onChange={handleChange}
          placeholder="Your speaking fee structure:&#10;&#10;Keynote (45-60 min): $X,XXX - $XX,XXX&#10;Half-day Workshop: $X,XXX&#10;Full-day Training: $XX,XXX&#10;Virtual Keynote: $X,XXX"
          rows={5}
          maxLength={1500}
        />

        <FormTextarea
          label="Special Pricing / Nonprofit Rates"
          name="specialPricing"
          value={data.specialPricing}
          onChange={handleChange}
          placeholder="Any special pricing considerations:&#10;- Nonprofit discount: X%&#10;- Educational institutions: Special rates available&#10;- Multi-event packages"
          rows={4}
          maxLength={1500}
        />

        <FormTextarea
          label="Media & Sizzle Reel Links"
          name="mediaLinks"
          value={data.mediaLinks}
          onChange={handleChange}
          placeholder="Links to your speaking videos, reels, or media:&#10;- YouTube: url&#10;- Vimeo: url&#10;- Sizzle Reel: url"
          rows={4}
          maxLength={2000}
          helper="Links to videos showcasing you on stage"
        />
      </div>
    </div>
  );
};

export default Step5StagePresence;
