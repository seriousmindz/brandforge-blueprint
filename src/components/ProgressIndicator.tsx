import React from 'react';
import { stepConfigs } from '../types/form';
import { 
  User, Globe, Fingerprint, Network, Mic, 
  Star, Play, Palette, Settings, Send,
  Check
} from 'lucide-react';

interface ProgressIndicatorProps {
  currentStep: number;
  onStepClick?: (step: number) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  user: <User size={14} />,
  globe: <Globe size={14} />,
  fingerprint: <Fingerprint size={14} />,
  network: <Network size={14} />,
  mic: <Mic size={14} />,
  star: <Star size={14} />,
  play: <Play size={14} />,
  palette: <Palette size={14} />,
  settings: <Settings size={14} />,
  send: <Send size={14} />,
};

const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({ 
  currentStep, 
  onStepClick 
}) => {
  return (
    <div className="space-y-1">
      {stepConfigs.map((step, index) => {
        const isActive = step.id === currentStep;
        const isCompleted = step.id < currentStep;
        const isFuture = step.id > currentStep;

        return (
          <button
            key={step.id}
            onClick={() => onStepClick?.(step.id)}
            disabled={isFuture}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-tech transition-all duration-300 text-left group
              ${isActive ? 'bg-electric/10 border border-electric/30' : 'hover:bg-panel border border-transparent'}
              ${isFuture ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            {/* Step Number / Icon */}
            <div className={`
              w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0
              transition-all duration-300
              ${isActive ? 'bg-electric text-white shadow-glow-sm' : ''}
              ${isCompleted ? 'bg-electric/80 text-white' : ''}
              ${isFuture ? 'bg-border-subtle text-text-tertiary' : ''}
            `}>
              {isCompleted ? (
                <Check size={14} />
              ) : (
                <span className="text-xs font-mono">{step.id.toString().padStart(2, '0')}</span>
              )}
            </div>

            {/* Step Info */}
            <div className="flex-1 min-w-0 hidden lg:block">
              <div className={`text-sm font-medium truncate transition-colors duration-300
                ${isActive ? 'text-text-primary' : ''}
                ${isCompleted ? 'text-text-secondary' : ''}
                ${isFuture ? 'text-text-tertiary' : ''}
              `}>
                {step.title}
              </div>
              <div className="text-tiny text-text-tertiary truncate">
                {step.subtitle}
              </div>
            </div>

            {/* Icon indicator */}
            <div className={`hidden lg:flex transition-colors duration-300
              ${isActive ? 'text-electric' : 'text-text-tertiary'}
            `}>
              {iconMap[step.icon]}
            </div>
          </button>
        );
      })}

      {/* Progress Bar */}
      <div className="mt-4 px-3">
        <div className="h-1 bg-border-subtle rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-electric to-purple transition-all duration-500 ease-out rounded-full"
            style={{ width: `${((currentStep - 1) / (stepConfigs.length - 1)) * 100}%` }}
          />
        </div>
        <div className="flex justify-between mt-2 text-tiny text-text-tertiary">
          <span>Step {currentStep} of {stepConfigs.length}</span>
          <span>{Math.round(((currentStep - 1) / (stepConfigs.length - 1)) * 100)}% Complete</span>
        </div>
      </div>
    </div>
  );
};

export default ProgressIndicator;
