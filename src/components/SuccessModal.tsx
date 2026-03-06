import React from 'react';
import { CheckCircle, ArrowRight, Loader2 } from 'lucide-react';
import AnimatedLogo from './AnimatedLogo';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  contactName: string;
}

const SuccessModal: React.FC<SuccessModalProps> = ({ isOpen, onClose, contactName }) => {
  const [stage, setStage] = React.useState<'transmitting' | 'analyzing' | 'complete'>('transmitting');

  React.useEffect(() => {
    if (isOpen) {
      setStage('transmitting');
      const timer1 = setTimeout(() => setStage('analyzing'), 1500);
      const timer2 = setTimeout(() => setStage('complete'), 3000);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-void/95 backdrop-blur-sm" />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-lg mx-4 animate-slide-up">
        <div className="card-panel border-electric/30 text-center space-y-8 py-12">
          {/* Logo */}
          <AnimatedLogo size="md" className="justify-center" />

          {/* Status Indicator */}
          <div className="relative h-24 flex items-center justify-center">
            {stage === 'transmitting' && (
              <div className="animate-fade-in flex flex-col items-center gap-4">
                <Loader2 className="w-12 h-12 text-electric animate-spin" />
                <p className="text-body text-text-secondary font-mono">TRANSMITTING DATA...</p>
              </div>
            )}
            
            {stage === 'analyzing' && (
              <div className="animate-fade-in flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-full border-2 border-electric flex items-center justify-center animate-pulse-glow">
                  <div className="w-6 h-6 rounded-full bg-electric" />
                </div>
                <p className="text-body text-text-secondary font-mono">ANALYZING DATA...</p>
              </div>
            )}
            
            {stage === 'complete' && (
              <div className="animate-fade-in flex flex-col items-center gap-4">
                <CheckCircle className="w-16 h-16 text-success" />
                <p className="text-body text-success font-mono">TRANSMISSION COMPLETE</p>
              </div>
            )}
          </div>

          {/* Message */}
          {stage === 'complete' && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="text-h1 font-bold text-text-primary">
                Blueprint Received, {contactName.split(' ')[0]}!
              </h2>
              <p className="text-body text-text-secondary max-w-sm mx-auto">
                Your branding intake has been securely transmitted to our team. 
                We'll review your information and reach out within 24-48 hours.
              </p>

              {/* What's Next */}
              <div className="mt-8 p-4 bg-panel rounded-card text-left">
                <p className="text-label font-medium text-text-secondary uppercase tracking-widest mb-3">
                  What Happens Next
                </p>
                <ul className="space-y-2 text-tiny text-text-secondary">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="w-4 h-4 text-electric flex-shrink-0 mt-0.5" />
                    <span>Our team reviews your blueprint in detail</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="w-4 h-4 text-electric flex-shrink-0 mt-0.5" />
                    <span>We prepare a customized brand strategy proposal</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="w-4 h-4 text-electric flex-shrink-0 mt-0.5" />
                    <span>Schedule a discovery call to discuss your vision</span>
                  </li>
                </ul>
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="btn-primary mt-6"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SuccessModal;
