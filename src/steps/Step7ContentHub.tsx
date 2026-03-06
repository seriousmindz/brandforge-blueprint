import React from 'react';
import { FormData, ValidationErrors } from '../types/form';
import { FormInput, FormSelect, FormTextarea } from '../components/FormFields';

interface StepProps {
  data: FormData;
  onChange: (field: keyof FormData, value: FormData[keyof FormData]) => void;
  errors: ValidationErrors;
}

const platformOptions = [
  { value: 'none', label: 'No content platform yet' },
  { value: 'podcast', label: 'Podcast' },
  { value: 'youtube', label: 'YouTube Channel' },
  { value: 'blog', label: 'Blog / Newsletter' },
  { value: 'other', label: 'Other' },
];

const Step7ContentHub: React.FC<StepProps> = ({ data, onChange, errors }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    onChange(e.target.name as keyof FormData, e.target.value);
  };

  const showDetails = data.contentPlatform && data.contentPlatform !== 'none';

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="mb-8">
        <h2 className="text-h1 font-bold text-text-primary mb-2">Content Hub</h2>
        <p className="text-body text-text-secondary">
          Showcase your media presence, podcast, YouTube channel, or blog.
        </p>
      </div>

      <FormSelect
        label="Primary Content Platform"
        name="contentPlatform"
        value={data.contentPlatform}
        onChange={handleChange}
        options={platformOptions}
        placeholder="Select your primary platform"
      />

      {showDetails && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormInput
              label="Content Name / Show Title"
              name="contentName"
              value={data.contentName}
              onChange={handleChange}
              placeholder="e.g., 'The Leadership Lab Podcast'"
              required
              error={errors.contentName}
            />

            <FormInput
              label="Tagline"
              name="contentTagline"
              value={data.contentTagline}
              onChange={handleChange}
              placeholder="Your show's tagline or mission"
            />
          </div>

          <FormInput
            label="Primary Link"
            name="contentPrimaryLink"
            value={data.contentPrimaryLink}
            onChange={handleChange}
            placeholder="Main URL for your content platform"
            required
            error={errors.contentPrimaryLink}
          />

          <FormTextarea
            label="Other Platform Links"
            name="contentOtherLinks"
            value={data.contentOtherLinks}
            onChange={handleChange}
            placeholder="Cross-platform links:&#10;- Apple Podcasts: url&#10;- Spotify: url&#10;- YouTube: url&#10;- RSS Feed: url"
            rows={5}
            maxLength={1500}
          />

          <FormTextarea
            label="Flagship Episodes / Content Pieces"
            name="contentFlagshipPieces"
            value={data.contentFlagshipPieces}
            onChange={handleChange}
            placeholder="Highlight your best content:&#10;&#10;EPISODE: 'Title' - Brief description&#10;Link: url&#10;&#10;VIDEO: 'Title' - Brief description&#10;Link: url"
            rows={8}
            maxLength={3000}
            helper="Your most popular or impactful pieces"
          />
        </div>
      )}

      <div className="border-t border-border-subtle pt-6 mt-8">
        <h3 className="text-label font-medium text-text-secondary uppercase tracking-widest mb-4">
          Press & Media Assets
        </h3>

        <FormTextarea
          label="Press Kit / Media Kit Links"
          name="presskitLinks"
          value={data.presskitLinks}
          onChange={handleChange}
          placeholder="Links to your press kit or media assets:&#10;- Press Kit: url&#10;- Media Kit: url&#10;- Dropbox/Google Drive: url"
          rows={4}
          maxLength={1500}
        />

        <FormTextarea
          label="Professional Photo Links"
          name="photoLinks"
          value={data.photoLinks}
          onChange={handleChange}
          placeholder="Links to high-resolution photos:&#10;- Headshots: url&#10;- Action shots: url&#10;- Event photos: url"
          rows={4}
          maxLength={1500}
          helper="High-res images for media and marketing"
        />
      </div>

      {!showDetails && (
        <div className="card-panel border-dashed border-2 text-center py-12 mt-6">
          <div className="text-text-tertiary">
            <p className="text-h2 font-medium mb-2">No content platform selected</p>
            <p className="text-body">
              Select a platform above to provide details. You can still add press kit information below.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Step7ContentHub;
