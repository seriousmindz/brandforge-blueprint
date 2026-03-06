import React, { useState, useCallback } from 'react';
import { FormData, initialFormData, ValidationErrors, stepConfigs } from './types/form';
import AnimatedLogo from './components/AnimatedLogo';
import ProgressIndicator from './components/ProgressIndicator';
import Footer from './components/Footer';
import SuccessModal from './components/SuccessModal';
import { ArrowLeft, ArrowRight, Send, Loader2, Menu, X } from 'lucide-react';

// Import all steps
import Step1ContactIntel from './steps/Step1ContactIntel';
import Step2DigitalFootprint from './steps/Step2DigitalFootprint';
import Step3IdentityCore from './steps/Step3IdentityCore';
import Step4OrgMatrix from './steps/Step4OrgMatrix';
import Step5StagePresence from './steps/Step5StagePresence';
import Step6FlagshipAsset from './steps/Step6FlagshipAsset';
import Step7ContentHub from './steps/Step7ContentHub';
import Step8VisualSignal from './steps/Step8VisualSignal';
import Step9OpsLogistics from './steps/Step9OpsLogistics';
import Step10FinalTransmission from './steps/Step10FinalTransmission';

// Supabase configuration
const SUPABASE_URL = 'https://rrnbdewxzlycpskquwsv.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJybmJkZXd4emx5Y3Bza3F1d3N2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAyMjYzNzcsImV4cCI6MjA4NTgwMjM3N30.BhP0CIUvNoIG401VfXtnWGgFixBB3R8IReGZlNbFPYU';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle form field changes
  const handleChange = useCallback((field: keyof FormData, value: FormData[keyof FormData]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when field is modified
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  }, [errors]);

  // Validation for each step
  const validateStep = (step: number): boolean => {
    const newErrors: ValidationErrors = {};

    switch (step) {
      case 1:
        if (!formData.primaryContactName.trim()) {
          newErrors.primaryContactName = 'Contact name is required';
        }
        if (!formData.projectEmail.trim()) {
          newErrors.projectEmail = 'Email is required';
        } else if (!/^\S+@\S+\.\S+$/.test(formData.projectEmail)) {
          newErrors.projectEmail = 'Please enter a valid email';
        }
        if (!formData.projectMobile.trim()) {
          newErrors.projectMobile = 'Phone number is required';
        }
        if (!formData.timeZone) {
          newErrors.timeZone = 'Please select your timezone';
        }
        break;

      case 2:
        if (!formData.ownsMainDomain) {
          newErrors.ownsMainDomain = 'Please select an option';
        }
        break;

      case 3:
        if (!formData.oneSentenceIntro.trim()) {
          newErrors.oneSentenceIntro = 'Introduction is required';
        }
        if (!formData.currentTitles.trim()) {
          newErrors.currentTitles = 'Titles/roles are required';
        }
        if (!formData.shortBio.trim()) {
          newErrors.shortBio = 'Short bio is required';
        } else if (formData.shortBio.trim().length < 80) {
          newErrors.shortBio = 'Bio should be at least 80 characters';
        }
        break;

      case 4:
        if (formData.audiencesServed.length === 0) {
          newErrors.audiencesServed = 'Please select at least one audience';
        }
        break;

      case 6:
        if (formData.flagshipType === 'book') {
          if (!formData.flagshipTitle.trim()) {
            newErrors.flagshipTitle = 'Title is required for books';
          }
          if (!formData.flagshipDescription.trim()) {
            newErrors.flagshipDescription = 'Description is required for books';
          }
        }
        break;

      case 7:
        if (formData.contentPlatform && formData.contentPlatform !== 'none') {
          if (!formData.contentName.trim()) {
            newErrors.contentName = 'Content name is required';
          }
          if (!formData.contentPrimaryLink.trim()) {
            newErrors.contentPrimaryLink = 'Primary link is required';
          }
        }
        break;

      case 9:
        if (!formData.primaryFromEmail.trim()) {
          newErrors.primaryFromEmail = 'From email is required';
        } else if (!/^\S+@\S+\.\S+$/.test(formData.primaryFromEmail)) {
          newErrors.primaryFromEmail = 'Please enter a valid email';
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Navigate to next step
  const nextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 10) {
        setCurrentStep(currentStep + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  // Navigate to previous step
  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Go to specific step
  const goToStep = (step: number) => {
    if (step < currentStep) {
      setCurrentStep(step);
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Submit form
  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return;

    setIsSubmitting(true);

    try {
      const response = await fetch(`${SUPABASE_URL}/functions/v1/submit-intake`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
          'apikey': SUPABASE_ANON_KEY,
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setShowSuccess(true);
      } else {
        throw new Error(result.error?.message || 'Submission failed');
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert('There was an error submitting your form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Render current step
  const renderStep = () => {
    const stepProps = { data: formData, onChange: handleChange, errors };

    switch (currentStep) {
      case 1: return <Step1ContactIntel {...stepProps} />;
      case 2: return <Step2DigitalFootprint {...stepProps} />;
      case 3: return <Step3IdentityCore {...stepProps} />;
      case 4: return <Step4OrgMatrix {...stepProps} />;
      case 5: return <Step5StagePresence {...stepProps} />;
      case 6: return <Step6FlagshipAsset {...stepProps} />;
      case 7: return <Step7ContentHub {...stepProps} />;
      case 8: return <Step8VisualSignal {...stepProps} />;
      case 9: return <Step9OpsLogistics {...stepProps} />;
      case 10: return <Step10FinalTransmission {...stepProps} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col relative">
      {/* Subtle Background Pattern */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'url(/images/bg-pattern.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />
      </div>
      {/* Header - Mobile */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-black border-b border-gray-800">
        <div className="flex items-center justify-between px-4 py-3">
          <AnimatedLogo size="sm" showText={false} />
          <div className="flex items-center gap-3">
            <span className="text-tiny text-text-secondary font-mono">
              {currentStep.toString().padStart(2, '0')}/{stepConfigs.length}
            </span>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-text-secondary hover:text-text-primary transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        {/* Mobile Progress Bar */}
        <div className="h-1 bg-border-subtle">
          <div 
            className="h-full bg-gradient-to-r from-electric to-purple transition-all duration-300"
            style={{ width: `${((currentStep - 1) / (stepConfigs.length - 1)) * 100}%` }}
          />
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-30 bg-black pt-16">
          <div className="p-4">
            <ProgressIndicator currentStep={currentStep} onStepClick={goToStep} />
          </div>
        </div>
      )}

      {/* Main Layout */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Sidebar - Desktop */}
        <aside className="hidden lg:flex lg:flex-col lg:w-80 xl:w-96 bg-black border-r border-gray-800 fixed left-0 top-0 bottom-0 z-20">
          <div className="p-6">
            <AnimatedLogo size="md" />
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            <ProgressIndicator currentStep={currentStep} onStepClick={goToStep} />
          </div>
          <div className="p-4 border-t border-border-subtle">
            <div className="text-tiny text-text-tertiary text-center">
              <p>SERIOUSMINDZ AI</p>
              <p className="font-mono mt-1">Blueprint v1.0</p>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-80 xl:ml-96">
          <div className="min-h-screen flex flex-col bg-surface/50 pt-16 lg:pt-0">
            {/* Form Content */}
            <div className="flex-1 p-4 sm:p-6 lg:p-8 xl:p-12">
              <div className="max-w-3xl mx-auto">
                {/* Step Header */}
                <div className="hidden lg:flex items-center justify-between mb-8">
                  <div>
                    <p className="text-label font-mono text-electric uppercase tracking-widest">
                      Step {currentStep.toString().padStart(2, '0')} of {stepConfigs.length}
                    </p>
                  </div>
                  <div className="h-1 flex-1 mx-8 bg-border-subtle rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-electric to-purple transition-all duration-500"
                      style={{ width: `${((currentStep - 1) / (stepConfigs.length - 1)) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Form Card */}
                <div className="card-panel">
                  {renderStep()}
                </div>

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between mt-8 gap-4">
                  <button
                    onClick={prevStep}
                    disabled={currentStep === 1}
                    className="btn-secondary flex items-center gap-2 disabled:opacity-0"
                  >
                    <ArrowLeft size={16} />
                    <span className="hidden sm:inline">Back</span>
                  </button>

                  {currentStep < 10 ? (
                    <button
                      onClick={nextStep}
                      className="btn-primary flex items-center gap-2"
                    >
                      <span>Continue</span>
                      <ArrowRight size={16} />
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="btn-primary flex items-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          <span>Transmitting...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Blueprint</span>
                          <Send size={16} />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Footer */}
            <Footer />
          </div>
        </main>
      </div>

      {/* Success Modal */}
      <SuccessModal
        isOpen={showSuccess}
        onClose={() => {
          setShowSuccess(false);
          // Reset form
          setFormData(initialFormData);
          setCurrentStep(1);
        }}
        contactName={formData.primaryContactName}
      />
    </div>
  );
}

export default App;
