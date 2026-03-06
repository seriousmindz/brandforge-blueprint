import React from 'react';
import { FormData, ValidationErrors } from '../types/form';
import { FormInput, FormSelect, FormTextarea } from '../components/FormFields';

interface StepProps {
  data: FormData;
  onChange: (field: keyof FormData, value: FormData[keyof FormData]) => void;
  errors: ValidationErrors;
}

const flagshipTypeOptions = [
  { value: 'none', label: 'No flagship product yet' },
  { value: 'book', label: 'Book' },
  { value: 'live_show', label: 'Live Show / Performance' },
  { value: 'course', label: 'Online Course' },
  { value: 'program', label: 'Coaching / Certification Program' },
  { value: 'other', label: 'Other' },
];

const Step6FlagshipAsset: React.FC<StepProps> = ({ data, onChange, errors }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    onChange(e.target.name as keyof FormData, e.target.value);
  };

  const showDetails = data.flagshipType && data.flagshipType !== 'none';

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="mb-8">
        <h2 className="text-h1 font-bold text-text-primary mb-2">Flagship Asset</h2>
        <p className="text-body text-text-secondary">
          Detail your signature product, book, course, or primary offering.
        </p>
      </div>

      <FormSelect
        label="Flagship Product Type"
        name="flagshipType"
        value={data.flagshipType}
        onChange={handleChange}
        options={flagshipTypeOptions}
        placeholder="Select your flagship type"
      />

      {showDetails && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormInput
              label="Title"
              name="flagshipTitle"
              value={data.flagshipTitle}
              onChange={handleChange}
              placeholder="Enter the title of your flagship product"
              required={data.flagshipType === 'book'}
              error={errors.flagshipTitle}
            />

            <FormInput
              label="Subtitle / Tagline"
              name="flagshipSubtitle"
              value={data.flagshipSubtitle}
              onChange={handleChange}
              placeholder="The promise or hook"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormInput
              label="Launch / Release Date"
              name="flagshipLaunchDate"
              value={data.flagshipLaunchDate}
              onChange={handleChange}
              type="date"
            />

            <FormInput
              label="Availability"
              name="flagshipAvailability"
              value={data.flagshipAvailability}
              onChange={handleChange}
              placeholder="e.g., Amazon, Your Website, Bookstores"
            />
          </div>

          <FormTextarea
            label="Description"
            name="flagshipDescription"
            value={data.flagshipDescription}
            onChange={handleChange}
            placeholder="Describe your flagship product:&#10;&#10;What is it about? What transformation does it offer? Who is it for? What makes it unique?"
            rows={6}
            maxLength={3000}
            required={data.flagshipType === 'book'}
            error={errors.flagshipDescription}
          />

          <FormInput
            label="Key Themes / Topics"
            name="flagshipThemes"
            value={data.flagshipThemes}
            onChange={handleChange}
            placeholder="e.g., Leadership, Resilience, Faith, Transformation"
            maxLength={400}
          />

          <FormTextarea
            label="Links"
            name="flagshipLinks"
            value={data.flagshipLinks}
            onChange={handleChange}
            placeholder="Where can people find/buy it?&#10;- Amazon: url&#10;- Your Website: url&#10;- Barnes & Noble: url"
            rows={4}
            maxLength={1500}
          />

          <FormTextarea
            label="Collaborators / Contributors"
            name="flagshipCollaborators"
            value={data.flagshipCollaborators}
            onChange={handleChange}
            placeholder="List any co-authors, contributors, or featured guests:&#10;- Name - Role&#10;- Name - Role"
            rows={4}
            maxLength={1500}
          />
        </div>
      )}

      {!showDetails && (
        <div className="card-panel border-dashed border-2 text-center py-12">
          <div className="text-text-tertiary">
            <p className="text-h2 font-medium mb-2">No flagship product selected</p>
            <p className="text-body">
              Select a product type above to provide details, or skip this step if you don't have a flagship offering yet.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Step6FlagshipAsset;
