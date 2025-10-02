import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './stories/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Design system colors - extracted from Figma design tokens
      colors: {
        // Primary brand colors
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9', // Main primary color
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
        },
        // Secondary/neutral colors
        secondary: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a', // Main text color
          950: '#020617',
        },
        // Semantic colors
        success: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e', // Main success color
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#052e16',
        },
        error: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444', // Main error color
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
          950: '#450a0a',
        },
        warning: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b', // Main warning color
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          950: '#451a03',
        },
        // Additional semantic colors for activity finder
        info: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6', // Main info color
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
        },
        // Background colors
        background: {
          primary: '#ffffff',
          secondary: '#f8fafc',
          tertiary: '#f1f5f9',
        },
        // Border colors
        border: {
          primary: '#e2e8f0',
          secondary: '#cbd5e1',
          focus: '#0ea5e9',
        },
      },
      // Design system typography - extracted from Figma design tokens
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        display: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        mono: [
          'JetBrains Mono',
          'Menlo',
          'Monaco',
          'Consolas',
          'Liberation Mono',
          'Courier New',
          'monospace',
        ],
      },
      fontSize: {
        // Small text sizes
        xs: ['12px', { lineHeight: '16px', letterSpacing: '0.025em', fontWeight: '400' }],
        sm: ['14px', { lineHeight: '20px', letterSpacing: '0.025em', fontWeight: '400' }],
        // Base text sizes
        base: ['16px', { lineHeight: '24px', letterSpacing: '0em', fontWeight: '400' }],
        lg: ['18px', { lineHeight: '28px', letterSpacing: '0em', fontWeight: '400' }],
        xl: ['20px', { lineHeight: '28px', letterSpacing: '0em', fontWeight: '500' }],
        // Heading sizes
        '2xl': ['24px', { lineHeight: '32px', letterSpacing: '-0.025em', fontWeight: '600' }],
        '3xl': ['30px', { lineHeight: '36px', letterSpacing: '-0.025em', fontWeight: '600' }],
        '4xl': ['36px', { lineHeight: '40px', letterSpacing: '-0.025em', fontWeight: '700' }],
        '5xl': ['48px', { lineHeight: '1', letterSpacing: '-0.025em', fontWeight: '700' }],
        '6xl': ['60px', { lineHeight: '1', letterSpacing: '-0.025em', fontWeight: '800' }],
        '7xl': ['72px', { lineHeight: '1', letterSpacing: '-0.025em', fontWeight: '800' }],
        '8xl': ['96px', { lineHeight: '1', letterSpacing: '-0.025em', fontWeight: '900' }],
        '9xl': ['128px', { lineHeight: '1', letterSpacing: '-0.025em', fontWeight: '900' }],
      },
      fontWeight: {
        thin: '100',
        extralight: '200',
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
        black: '900',
      },
      // Design system spacing - extracted from Figma design tokens (4px grid system)
      spacing: {
        '0.5': '2px', // 2px
        '1.5': '6px', // 6px
        '2.5': '10px', // 10px
        '3.5': '14px', // 14px
        '4.5': '18px', // 18px
        '5.5': '22px', // 22px
        '6.5': '26px', // 26px
        '7.5': '30px', // 30px
        '8.5': '34px', // 34px
        '9.5': '38px', // 38px
        '11': '44px', // 44px
        '13': '52px', // 52px
        '15': '60px', // 60px
        '17': '68px', // 68px
        '18': '72px', // 72px
        '19': '76px', // 76px
        '21': '84px', // 84px
        '22': '88px', // 88px
        '23': '92px', // 92px
        '25': '100px', // 100px
        '26': '104px', // 104px
        '28': '112px', // 112px
        '30': '120px', // 120px
        '34': '136px', // 136px
        '36': '144px', // 144px
        '38': '152px', // 152px
        '42': '168px', // 168px
        '44': '176px', // 176px
        '46': '184px', // 184px
        '50': '200px', // 200px
        '52': '208px', // 208px
        '56': '224px', // 224px
        '60': '240px', // 240px
        '64': '256px', // 256px
        '72': '288px', // 288px
        '80': '320px', // 320px
        '96': '384px', // 384px
      },
      // Design system shadows - extracted from Figma design tokens
      boxShadow: {
        // Card shadows
        card: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'card-hover': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'card-active': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        // Button shadows
        button: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'button-hover': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        // Modal and overlay shadows
        modal: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        dropdown: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        // Focus shadows
        'focus-ring': '0 0 0 3px rgba(14, 165, 233, 0.1)',
        // Elevation shadows
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      },
      // Design system border radius - extracted from Figma design tokens
      borderRadius: {
        none: '0px',
        sm: '2px',
        DEFAULT: '4px',
        md: '6px',
        lg: '8px',
        xl: '12px',
        '2xl': '16px',
        '3xl': '24px',
        // Component-specific radius
        button: '8px',
        input: '6px',
        card: '12px',
        badge: '16px',
        avatar: '50%',
        full: '9999px',
      },
      // Design system breakpoints - to match Figma responsive designs
      screens: {
        xs: '475px', // Extra small devices
        sm: '640px', // Small devices (mobile landscape)
        md: '768px', // Medium devices (tablets)
        lg: '1024px', // Large devices (desktop)
        xl: '1280px', // Extra large devices
        '2xl': '1536px', // 2X large devices
      },
      // Animation and transitions
      animation: {
        'fade-in': 'fadeIn 0.2s ease-in-out',
        'fade-out': 'fadeOut 0.2s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'slide-out': 'slideOut 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'scale-out': 'scaleOut 0.2s ease-out',
        'bounce-subtle': 'bounceSubtle 0.6s ease-out',
        'pulse-subtle': 'pulseSubtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        slideIn: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideOut: {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '100%': { transform: 'translateY(-10px)', opacity: '0' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        scaleOut: {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '100%': { transform: 'scale(0.95)', opacity: '0' },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
      // Transition timing functions
      transitionTimingFunction: {
        'bounce-in': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'bounce-out': 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      },
    },
  },
  plugins: [],
}

export default config
