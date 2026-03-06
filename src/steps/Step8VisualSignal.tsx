import React from 'react';
import { FormData, ValidationErrors } from '../types/form';
import { FormInput, FormTextarea, FormCheckbox } from '../components/FormFields';

interface StepProps {
  data: FormData;
  onChange: (field: keyof FormData, value: FormData[keyof FormData]) => void;
  errors: ValidationErrors;
}

const Step8VisualSignal: React.FC<StepProps> = ({ data, onChange, errors }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChange(e.target.name as keyof FormData, e.target.value);
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.name as keyof FormData, e.target.checked);
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="mb-8">
        <h2 className="text-h1 font-bold text-text-primary mb-2">Visual Signal</h2>
        <p className="text-body text-text-secondary">
          Define your brand aesthetics, colors, typography, and visual inspiration.
        </p>
      </div>

      <FormCheckbox
        label="I already have established brand colors"
        name="hasBrandColors"
        checked={data.hasBrandColors}
        onChange={handleCheckboxChange}
      />

      {data.hasBrandColors && (
        <div className="animate-fade-in">
          <FormTextarea
            label="Brand Colors"
            name="brandColors"
            value={data.brandColors}
            onChange={handleChange}
            placeholder="List your brand colors with hex codes:&#10;&#10;Primary: #2D6BFF (Electric Blue)&#10;Secondary: #7B2DFF (Purple)&#10;Accent: #00E676 (Success Green)&#10;Background: #000000 (Black)"
            rows={5}
            maxLength={600}
            helper="Include hex codes if known"
          />
        </div>
      )}

      {!data.hasBrandColors && (
        <div className="card-panel border-dashed border-2 animate-fade-in">
          <p className="text-body text-text-secondary">
            No worries! We'll help you develop a color palette that reflects your brand personality and resonates with your audience.
          </p>
        </div>
      )}

      <FormInput
        label="Brand Fonts"
        name="brandFonts"
        value={data.brandFonts}
        onChange={handleChange}
        placeholder="e.g., Montserrat for headings, Open Sans for body text"
        helper="Fonts you currently use or prefer"
        maxLength={400}
      />

      <FormTextarea
        label="Inspiration Websites / Brands"
        name="inspirationSites"
        value={data.inspirationSites}
        onChange={handleChange}
        placeholder="Share websites or brands you admire:&#10;&#10;- website.com - What you like about it&#10;- brand.com - Specific elements you appreciate&#10;- example.org - Color scheme, layout, feel"
        rows={6}
        maxLength={1500}
        helper="Help us understand your aesthetic preferences"
      />

      <div className="border-t border-border-subtle pt-6 mt-8">
        <h3 className="text-label font-medium text-text-secondary uppercase tracking-widest mb-4">
          Brand Voice
        </h3>

        <FormTextarea
          label="Key Phrases & Power Words"
          name="keyPhrases"
          value={data.keyPhrases}
          onChange={handleChange}
          placeholder="Words and phrases that define your brand:&#10;&#10;Adjectives: Bold, Authentic, Transformative&#10;Taglines: 'Empowering Change Makers'&#10;Power Words: Impact, Legacy, Freedom"
          rows={5}
          maxLength={1000}
          helper="3-5 adjectives that describe your brand personality"
        />
      </div>

      {/* Visual Preview Hint */}
      <div className="card-panel bg-gradient-to-br from-panel to-void">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-card bg-electric/20 flex items-center justify-center">
            <svg className="w-6 h-6 text-electric" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
          </div>
          <div>
            <p className="text-body font-medium text-text-primary">Visual Identity Consultation</p>
            <p className="text-tiny text-text-secondary">
              Our team will create custom mood boards based on your preferences
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step8VisualSignal;
