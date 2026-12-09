/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          dustyPink: '#E88FA8',
          softPink: '#F5B0B3',
          roseBeige: '#DEC6CE',
          mauve: '#BC9EB0',
          dustyPurple: '#997895',
          lavender: '#8670B0',
          black: '#1C1C1A',
          white: '#FFFFFF',
        },
        ivory: {
          DEFAULT: '#FFFFFF', // White — main backgrounds, large content areas & clean sections
          warm: '#DEC6CE',    // Rose Beige — supporting pastel backgrounds & subtle card surfaces
          deep: '#DEC6CE',    // Rose Beige — subtle placeholder & surface tone
        },
        beige: {
          DEFAULT: '#DEC6CE', // Rose Beige
          muted: '#BC9EB0',   // Mauve
          sand: '#997895',    // Dusty Purple
        },
        espresso: {
          DEFAULT: '#1C1C1A', // Black — main text, headings, icons & strong contrast
          deep: '#1C1C1A',    // Black — dark feature bands & high contrast
          soft: '#1C1C1A',    // Black — crisp readable body prose
          muted: '#997895',   // Dusty Purple — secondary metadata & captions
        },
        caramel: {
          DEFAULT: '#997895', // Dusty Purple — secondary accents, borders & interactive states
          light: '#F5B0B3',   // Soft Pink — subtle highlights & badges
          dark: '#8670B0',    // Lavender — occasional highlights & hover depth
          gold: '#E88FA8',    // Dusty Pink — primary accent, highlights & active states
        },
        olive: {
          DEFAULT: '#BC9EB0', // Mauve — secondary buttons, decorative elements & transitions
          deep: '#8670B0',    // Lavender — accent highlights
          light: '#F5B0B3',   // Soft Pink
          sage: '#997895',    // Dusty Purple
        },
      },
      fontFamily: {
        serif: ['"Prata"', 'Georgia', 'serif'],
        sans: ['"Lato"', '"Cairo"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.22em',
        widest2: '0.3em',
      },
      boxShadow: {
        editorial: '0 20px 50px -20px rgba(28, 28, 26, 0.16)',
        subtle: '0 8px 24px -12px rgba(28, 28, 26, 0.1)',
      },
      keyframes: {
        captionIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'caption-in': 'captionIn 600ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'spin-slow': 'spin 28s linear infinite',
        float: 'float 7s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
};
