/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        maroon: {
          50:  '#fff0f0',
          100: '#ffe0e0',
          200: '#ffc0c0',
          300: '#ff8080',
          400: '#e04040',
          500: '#c01020',
          600: '#a00010',
          700: '#800000',
          800: '#600000',
          900: '#400000',
        },
        gold: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#f7e08a',
          300: '#D4AF37',
          400: '#b8960d',
          500: '#927500',
          600: '#705900',
          700: '#4d3d00',
        },
        cream: {
          50:  '#fdfaf5',
          100: '#FAF3E0',
          200: '#f4e6c0',
          300: '#ead5a0',
          400: '#d9bc75',
          500: '#c8a050',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Jost"', 'sans-serif'],
        accent: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        'card': '0 2px 20px rgba(0,0,0,0.06)',
        'card-hover': '0 8px 40px rgba(128,0,0,0.12)',
        'gold': '0 4px 20px rgba(212,175,55,0.25)',
      },
      backgroundImage: {
        'hero-pattern': "url('https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1800&q=80')",
        'hero-pattern-2': "url('https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=1800&q=80')",
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'shimmer': 'shimmer 1.5s infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(24px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
    },
  },
  plugins: [],
}
