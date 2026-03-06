import React from 'react';

interface AnimatedLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

const AnimatedLogo: React.FC<AnimatedLogoProps> = ({ 
  size = 'md', 
  showText = true,
  className = '' 
}) => {
  const sizeClasses = {
    sm: 'h-12',
    md: 'h-16',
    lg: 'h-24',
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Logo Image with Animation */}
      <div className="relative">
        <img
          src="https://storage.googleapis.com/msgsndr/iZ2UmL6gT1qBGckpnKmI/media/690ebc39b23abdcc6184a584.png"
          alt="BrandForge Blueprint"
          className={`${sizeClasses[size]} w-auto object-contain logo-animated`}
        />
        {/* Glow overlay */}
        <div 
          className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500"
          style={{
            background: 'radial-gradient(circle at center, rgba(45, 107, 255, 0.3) 0%, transparent 70%)',
            filter: 'blur(8px)',
          }}
        />
      </div>
      
      {/* Animated Text */}
      {showText && (
        <div className="flex flex-col">
          <span className={`font-bold tracking-widest ${textSizes[size]} text-white`}>
            BRANDFORGE
          </span>
          <span className={`text-gray-400 tracking-wider ${size === 'lg' ? 'text-sm' : 'text-xs'} uppercase`}>
            Blueprint
          </span>
        </div>
      )}
    </div>
  );
};

export default AnimatedLogo;