import type { Config } from 'tailwindcss';

// Colours, fonts and the fade-up animation. (Tailwind 3 is used so the site runs on Node 18.)
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Fraunces Variable"', 'ui-serif', 'Georgia', 'serif'],
      },
      colors: {
        cream: '#fbf7f2',
        sand: '#f3ebe1',
        ink: '#2a2238',
        muted: '#6b6478',
        line: '#eadfd3',
        plum: '#3d1b66',
        brand: '#6b2e92',
        rose: '#d64e70',
        gold: '#b9842f',
      },
      keyframes: {
        'fade-up': { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: { 'fade-up': 'fade-up 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both' },
    },
  },
  plugins: [],
};

export default config;
