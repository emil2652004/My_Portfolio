/**
 * Design tokens — dark futuristic blue / violet.
 * Single source of truth for colour, type, radius, shadow and motion.
 * Components consume these through Tailwind classes (bg-ink-900, text-brand-400, rounded-card …).
 */

const brand = {
  50: '#EEF4FF',
  100: '#DCE8FF',
  200: '#BCD3FF',
  300: '#8FB4FF',
  400: '#5E92FF',
  500: '#367BFF', // primary accent
  600: '#1F61EB',
  700: '#194CC2',
  800: '#1A3F9B',
  900: '#1B397B',
};

const violet = {
  50: '#F6F0FF',
  100: '#EDE1FF',
  200: '#DCC6FF',
  300: '#C4A0FF',
  400: '#AB78FF',
  500: '#9255FF', // secondary accent
  600: '#7C38EE',
  700: '#6829CB',
  800: '#5624A4',
  900: '#461F82',
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand,
        violet,
        // legacy alias so existing sections keep rendering until they are redesigned
        primary: brand,
        cyan: {
          300: '#7DE8FF',
          400: '#3DD9FF',
          500: '#19C2EE',
        },
        // surfaces: deep navy -> near-black
        ink: {
          950: '#04060F',
          900: '#070B18',
          800: '#0B1226',
          700: '#111A33',
          600: '#1A2547',
        },
        // text
        fg: '#E8EEFF',
        muted: '#9AA7C7',
        dim: '#7886A8',
        // hairline borders
        line: 'rgba(148, 170, 255, 0.14)',
        'line-strong': 'rgba(148, 170, 255, 0.28)',
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk Variable"', '"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // [size, { lineHeight, letterSpacing, fontWeight }]
        display: ['clamp(2.75rem, 7vw, 5.25rem)', { lineHeight: '1.02', letterSpacing: '-0.035em', fontWeight: '600' }],
        hero: ['clamp(2.5rem, 8vw, 6rem)', { lineHeight: '0.9', letterSpacing: '-0.045em', fontWeight: '600' }],
        h1: ['clamp(2.25rem, 5vw, 3.5rem)', { lineHeight: '1.08', letterSpacing: '-0.03em', fontWeight: '600' }],
        h2: ['clamp(1.75rem, 3.4vw, 2.5rem)', { lineHeight: '1.15', letterSpacing: '-0.025em', fontWeight: '600' }],
        h3: ['1.25rem', { lineHeight: '1.35', letterSpacing: '-0.01em', fontWeight: '600' }],
        lead: ['clamp(0.9375rem, 1.4vw, 1.0625rem)', { lineHeight: '1.65' }],
        eyebrow: ['0.75rem', { lineHeight: '1', letterSpacing: '0.16em', fontWeight: '500' }],
      },
      // three radii only: controls, cards, large panels (pills reserved for badges/dots)
      borderRadius: {
        control: '10px',
        card: '14px',
        panel: '20px',
      },
      maxWidth: {
        page: '72rem',
      },
      backgroundImage: {
        // fill for buttons: 600-level stops keep white text AA-contrast
        'brand-fill': 'linear-gradient(135deg, #1F61EB 0%, #7C38EE 100%)',
        // accent gradient for text / rules (uses the pure accent colours)
        'brand-accent': 'linear-gradient(90deg, #3DD9FF 0%, #367BFF 45%, #9255FF 100%)',
      },
      boxShadow: {
        glass: 'inset 0 1px 0 0 rgba(255,255,255,0.12), inset 0 0 40px -20px rgba(94,146,255,0.18), 0 10px 30px -12px rgba(0,0,0,0.65)',
        'glow-sm': '0 0 0 1px rgba(54,123,255,0.45), 0 4px 18px -4px rgba(54,123,255,0.45)',
        glow: '0 0 0 1px rgba(94,146,255,0.6), 0 6px 28px -4px rgba(54,123,255,0.6)',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'scroll-dot': {
          '0%': { opacity: '0', transform: 'translateY(0)' },
          '30%': { opacity: '1' },
          '100%': { opacity: '0', transform: 'translateY(12px)' },
        },
        'float-y': {
          '0%, 100%': { transform: 'translateY(-8px)' },
          '50%': { transform: 'translateY(8px)' },
        },
        'load-bar': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(250%)' },
        },
        'loader-pulse': {
          '0%, 100%': { opacity: '0.35', transform: 'scale(1)' },
          '50%': { opacity: '0.65', transform: 'scale(1.15)' },
        },
        'menu-in': {
          from: { opacity: '0', transform: 'translateY(-6px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'scroll-dot': 'scroll-dot 1.8s cubic-bezier(0.65, 0, 0.35, 1) infinite',
        'float-y': 'float-y 7s ease-in-out infinite',
        'load-bar': 'load-bar 1.4s ease-in-out infinite',
        'loader-pulse': 'loader-pulse 1.6s ease-in-out infinite',
        'menu-in': 'menu-in 220ms cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
