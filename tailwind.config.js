/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bone: '#FBF9F5',
        sand: '#F4F0E8',
        linen: '#EAE4D9',
        charcoal: '#151413',
        'warm-grey': '#7F7972',
        brass: {
          DEFAULT: '#BFA175',
          light: '#D8C3A3',
          dark: '#8C6E45',
        },
        burgundy: {
          DEFAULT: '#3D1520',
          dark: '#240C13',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Italiana"', '"Playfair Display"', 'serif'],
        price: ['"Outfit"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'ultra-wide': '0.35em',
        'mega-wide': '0.45em',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(calc(-100% - var(--gap, 1rem)))' },
        },
        'marquee-vertical': {
          from: { transform: 'translateY(0)' },
          to: { transform: 'translateY(calc(-100% - var(--gap, 1rem)))' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'border-beam': {
          '100%': {
            'offset-distance': '100%',
          },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        }
      },
      animation: {
        marquee: 'marquee var(--duration, 30s) linear infinite',
        'marquee-reverse': 'marquee var(--duration, 30s) linear infinite reverse',
        'marquee-vertical': 'marquee-vertical var(--duration, 30s) linear infinite',
        shimmer: 'shimmer 3s ease-in-out infinite',
        'border-beam': 'border-beam calc(var(--duration, 15) * 1s) infinite linear',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
      },
      boxShadow: {
        'editorial': '0 30px 60px -15px rgba(21, 20, 19, 0.08)',
        'editorial-hover': '0 40px 80px -20px rgba(21, 20, 19, 0.16)',
        'shimmer-glow': '0 0 25px -5px rgba(191, 161, 117, 0.35)',
      }
    },
  },
  plugins: [],
}
