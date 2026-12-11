/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        molca: {
          dark: '#0d2f49',
          blue: '#3b6db4',
          primary: '#3b6db4',
          secondary: '#0d2f49',
          accent: '#7aa6e6',
          night: '#0f172a',
          light: '#f8fafc',
          whatsapp: '#25d366',
          whatsappDark: '#1ebd5a',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Montserrat', 'Inter', 'sans-serif'],
      },
      animation: {
        'scroll-line': 'scrollLine 2s ease-in-out infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'arrow-nudge': 'arrowNudge 1.4s ease-in-out infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'border-spin': 'borderSpin 4s linear infinite',
      },
      keyframes: {
        borderSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        arrowNudge: {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(8px)' },
        },
        scrollLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(200%)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
