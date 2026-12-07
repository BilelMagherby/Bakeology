/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#F6EFDF', // Cream (awning cream) — main site background
          warm: '#EADFCB',    // Warm limestone-look cladding — Navbar, Footer, cards & sections
          deep: '#DDD0B8',    // Deeper limestone border & placeholder tone
        },
        beige: {
          DEFAULT: '#EADFCB', // Warm limestone
          muted: '#DDD0B8',
          sand: '#C9B99D',
        },
        espresso: {
          DEFAULT: '#1F3D35', // Deep green painted timber — primary ink & dark feature bands
          deep: '#162C26',    // Deeper timber for contrast & hover states
          soft: '#345048',    // Readable body prose
          muted: '#5B726A',   // Secondary metadata & captions
        },
        caramel: {
          DEFAULT: '#B5783F', // Wood bench — display titles, headings & warm wood accents
          light: '#D8B46A',   // Brushed brass — buttons, lettering & trim
          dark: '#945E2D',    // Deep wood hover
          gold: '#D8B46A',    // Brushed brass
        },
        olive: {
          DEFAULT: '#1F3D35', // Deep green painted timber
          deep: '#162C26',    // Deeper timber
          light: '#3A5E54',
          sage: '#5B726A',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.22em',
        widest2: '0.3em',
      },
      boxShadow: {
        editorial: '0 20px 50px -20px rgba(31, 61, 53, 0.22)',
        subtle: '0 8px 24px -12px rgba(31, 61, 53, 0.12)',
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
