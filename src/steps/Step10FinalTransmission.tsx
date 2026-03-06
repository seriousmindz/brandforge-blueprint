import React from 'react';
import { FormData, ValidationErrors } from '../types/form';
import { FormTextarea } from '../components/FormFields';

interface StepProps {
  data: FormData;
  onChange: (field: keyof FormData, value: FormData[keyof FormData]) => void;
  errors: ValidationErrors;
}

const Step10FinalTransmission: React.FC<StepProps> = ({ data, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.name as keyof FormData, e.target.value);
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="mb-8">
        <h2 className="text-h1 font-bold text-text-primary mb-2">Final Transmission</h2>
        <p className="text-body text-text-secondary">
          Share any additional context, questions, or materials that will help us craft your perfect brand.
        </p>
      </div>

      <FormTextarea
        label="Additional Notes & Context"
        name="finalNotes"
        value={data.finalNotes}
        onChange={handleChange}
        placeholder="Anything else we should know?&#10;&#10;- Upcoming launches or events&#10;- Specific challenges you're facing&#10;- Timeline considerations&#10;- Questions for our team&#10;- Links to additional resources (Dropbox, Google Drive, etc.)&#10;- Any other relevant information"
        rows={12}
        maxLength={3000}
        helper="This is your space to share anything we haven't covered"
      />

      {/* Completion Card */}
      <div className="card-panel bg-gradient-to-br from-electric/10 via-purple/10 to-panel border-electric/20">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-electric/20 flex items-center justify-center">
            <svg className="w-8 h-8 text-electric" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-h2 font-bold text-text-primary">Ready to Transmit</h3>
          <p className="text-body text-text-secondary max-w-md mx-auto">
            Review your information above, then click "Submit Blueprint" to send your intake form to our team.
          </p>
        </div>
      </div>

      {/* Security Notice */}
      <div className="flex items-center gap-3 text-tiny text-text-tertiary">
        <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
        <span>Your information is encrypted and securely transmitted to SERIOUSMINDZ AI</span>
      </div>
    </div>
  );
};

export default Step10FinalTransmission;
