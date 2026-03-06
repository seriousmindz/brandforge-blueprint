/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        // BrandForge Stealth Black Ops Theme
        void: '#000000',
        surface: '#0A0A0A',
        panel: '#111111',
        'input-bg': '#0F0F0F',
        
        // Text
        'text-primary': '#EDEDED',
        'text-secondary': '#888888',
        'text-tertiary': '#444444',
        'text-inverse': '#000000',
        
        // Accents
        electric: '#2D6BFF',
        'electric-dim': 'rgba(45, 107, 255, 0.2)',
        purple: '#7B2DFF',
        'white-glow': 'rgba(255, 255, 255, 0.8)',
        
        // Border
        'border-subtle': '#333333',
        'border-focus': '#2D6BFF',
        'border-error': '#FF2D55',
        
        // Status
        success: '#00E676',
        warning: '#FFEA00',
        error: '#FF2D55',
        
        // Legacy support
        border: '#333333',
        input: '#0F0F0F',
        ring: '#2D6BFF',
        background: '#000000',
        foreground: '#EDEDED',
        primary: {
          DEFAULT: '#2D6BFF',
          foreground: '#FFFFFF',
        },
        secondary: {
          DEFAULT: '#7B2DFF',
          foreground: '#FFFFFF',
        },
        accent: {
          DEFAULT: '#2D6BFF',
          foreground: '#FFFFFF',
        },
        destructive: {
          DEFAULT: '#FF2D55',
          foreground: '#FFFFFF',
        },
        muted: {
          DEFAULT: '#1A1A1A',
          foreground: '#888888',
        },
        popover: {
          DEFAULT: '#111111',
          foreground: '#EDEDED',
        },
        card: {
          DEFAULT: '#0A0A0A',
          foreground: '#EDEDED',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        display: '32px',
        h1: '24px',
        h2: '20px',
        body: '16px',
        label: '12px',
        tiny: '10px',
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        xxl: '64px',
        section: '96px',
      },
      borderRadius: {
        sharp: '2px',
        tech: '4px',
        card: '8px',
        pill: '999px',
        lg: '8px',
        md: '4px',
        sm: '2px',
      },
      boxShadow: {
        'glow-sm': '0 0 5px rgba(45, 107, 255, 0.3)',
        'glow-md': '0 0 15px rgba(45, 107, 255, 0.4)',
        'glow-lg': '0 0 25px rgba(45, 107, 255, 0.5)',
        panel: '0 4px 20px rgba(0, 0, 0, 0.5)',
        'glow-purple': '0 0 20px rgba(123, 45, 255, 0.4)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: 0 },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: 0 },
        },
        'pulse-glow': {
          '0%, 100%': { 
            boxShadow: '0 0 5px rgba(45, 107, 255, 0.3)',
            filter: 'brightness(1)'
          },
          '50%': { 
            boxShadow: '0 0 20px rgba(45, 107, 255, 0.6)',
            filter: 'brightness(1.1)'
          },
        },
        'logo-breathe': {
          '0%, 100%': { 
            filter: 'drop-shadow(0 0 8px rgba(45, 107, 255, 0.4))',
            transform: 'scale(1)'
          },
          '50%': { 
            filter: 'drop-shadow(0 0 16px rgba(123, 45, 255, 0.6))',
            transform: 'scale(1.02)'
          },
        },
        'text-shimmer': {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'slide-up': {
          '0%': { 
            opacity: '0',
            transform: 'translateY(20px)'
          },
          '100%': { 
            opacity: '1',
            transform: 'translateY(0)'
          },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scan-line': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-5px)' },
          '75%': { transform: 'translateX(5px)' },
        },
        'progress-fill': {
          '0%': { width: '0%' },
          '100%': { width: 'var(--progress-width)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'logo-breathe': 'logo-breathe 4s ease-in-out infinite',
        'text-shimmer': 'text-shimmer 3s ease-in-out infinite',
        'slide-up': 'slide-up 0.3s cubic-bezier(0.2, 0, 0, 1)',
        'fade-in': 'fade-in 0.3s ease-out',
        'scan-line': 'scan-line 2s ease-in-out infinite',
        shake: 'shake 0.3s ease-in-out',
        'progress-fill': 'progress-fill 0.5s ease-out forwards',
      },
      letterSpacing: {
        tight: '-0.02em',
        normal: '0',
        wide: '0.05em',
        widest: '0.1em',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
