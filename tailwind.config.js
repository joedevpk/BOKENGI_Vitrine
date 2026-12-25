/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {50:'#FFF7ED',100:'#FFEDD5',200:'#FED7AA',300:'#FDBA74',400:'#FB923C',500:'#F97316',600:'#EA580C',700:'#C2410C',800:'#9A3412',900:'#7C2D12',950:'#431407'},
        ink: {
          DEFAULT: '#171717',
          soft: '#262626',
          lighter: '#404040',
        },
        surface: {
          light: '#F5F5F4',
          border: '#E7E5E4',
        },
        success: '#1F8A5B',
        warning: '#C77B1A',
        error: '#C23B3B',
      },
      fontFamily: {
        display: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(23, 23, 23, 0.04), 0 8px 24px -8px rgba(23, 23, 23, 0.08)',
        cardHover:
          '0 2px 4px rgba(23, 23, 23, 0.06), 0 20px 44px -12px rgba(234, 88, 12, 0.18)',
        heroGlow: '0 40px 90px -30px rgba(234, 88, 12, 0.35)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
