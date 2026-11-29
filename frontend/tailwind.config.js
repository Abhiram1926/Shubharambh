/** @type {import('tailwindcss').Config} */

// Semantic colours are driven by CSS variables (see src/styles/index.css) so that
// light and dark themes share the same class names. Brand colours are fixed.
const withAlpha = (variable) => `rgb(var(${variable}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', sm: '1.5rem', lg: '2rem' },
      screens: { '2xl': '1280px' },
    },
    extend: {
      colors: {
        maroon: {
          DEFAULT: '#641E2B',
          50: '#FBF1F2',
          100: '#F3DADE',
          200: '#E2AEB7',
          300: '#C97887',
          400: '#A84A5C',
          500: '#862D3E',
          600: '#641E2B',
          700: '#501823',
          800: '#3B121A',
          900: '#270C11',
        },
        gold: {
          DEFAULT: '#C9A24A',
          50: '#FBF6EA',
          100: '#F4E8C8',
          200: '#E8D297',
          300: '#DBBB6B',
          400: '#C9A24A',
          500: '#B08936',
          600: '#8C6C2A',
          700: '#6B521F',
        },
        ivory: '#FFF9F0',
        beige: '#EDE2D1',
        charcoal: '#211D1B',
        // Theme-aware semantic tokens
        page: withAlpha('--color-page'),
        surface: withAlpha('--color-surface'),
        'surface-alt': withAlpha('--color-surface-alt'),
        ink: withAlpha('--color-ink'),
        'ink-muted': withAlpha('--color-ink-muted'),
        line: withAlpha('--color-line'),
        accent: withAlpha('--color-accent'),
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgb(33 29 27 / 0.18)',
        lift: '0 24px 48px -20px rgb(100 30 43 / 0.35)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      letterSpacing: {
        luxe: '0.22em',
      },
      backgroundImage: {
        'maroon-veil':
          'linear-gradient(180deg, rgb(33 29 27 / 0.35) 0%, rgb(39 12 17 / 0.55) 55%, rgb(39 12 17 / 0.92) 100%)',
        'gold-sheen': 'linear-gradient(120deg, #B08936 0%, #DBBB6B 45%, #C9A24A 100%)',
      },
    },
  },
  plugins: [],
};
