/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220, 80%, 50%)',
        accent: 'hsl(160, 70%, 45%)',
        background: 'hsl(220, 30%, 98%)',
        surface: 'hsl(220, 30%, 100%)',
        dark: {
          50: 'hsl(220, 30%, 95%)',
          100: 'hsl(220, 30%, 90%)',
          200: 'hsl(220, 30%, 85%)',
          300: 'hsl(220, 30%, 80%)',
          400: 'hsl(220, 30%, 70%)',
          500: 'hsl(220, 30%, 60%)',
          600: 'hsl(220, 30%, 50%)',
          700: 'hsl(220, 30%, 40%)',
          800: 'hsl(220, 30%, 30%)',
          900: 'hsl(220, 30%, 15%)',
          950: 'hsl(220, 30%, 8%)',
        },
        purple: {
          400: '#a855f7',
          500: '#9333ea',
          600: '#7c3aed',
          700: '#6d28d9',
        }
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
      },
      spacing: {
        sm: '4px',
        md: '8px',
        lg: '16px',
      },
      boxShadow: {
        card: '0 2px 10px hsla(220, 30%, 15%, 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-in-out',
        'slide-up': 'slideUp 200ms ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}
