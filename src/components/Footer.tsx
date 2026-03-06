import React from 'react';
import AnimatedLogo from './AnimatedLogo';

const Footer: React.FC = () => {
  const backlinks = [
    { name: 'SeriousMindz AI', url: 'https://seriousmindz.ai' },
    { name: 'Build', url: 'https://build.seriousmindz.ai' },
    { name: 'SaaS', url: 'https://saas.seriousmindz.ai' },
    { name: 'API', url: 'https://api.seriousmindz.ai' },
    { name: 'The Parking Guys', url: 'https://theparkingguys.com' },
    { name: 'I Need Valet', url: 'https://www.ineedvalet.com' },
  ];

  return (
    <footer className="bg-void border-t border-border-subtle py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <AnimatedLogo size="sm" showText={true} />

          {/* Backlinks */}
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
            {backlinks.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-tiny text-text-tertiary hover:text-electric transition-colors duration-200 hover:underline underline-offset-4"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Bottom Row */}
          <div className="flex flex-col md:flex-row items-center justify-between w-full gap-4 pt-4 border-t border-border-subtle">
            {/* Powered by */}
            <div className="flex items-center gap-4 text-tiny text-text-tertiary">
              <span>Powered by SERIOUSMINDZ AI</span>
              <span className="hidden md:inline">|</span>
              <span className="font-mono">{new Date().getFullYear()}</span>
            </div>

            {/* Security Badge */}
            <div className="flex items-center gap-2 text-tiny text-text-tertiary">
              <svg className="w-4 h-4 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span>Encrypted & Secure</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;