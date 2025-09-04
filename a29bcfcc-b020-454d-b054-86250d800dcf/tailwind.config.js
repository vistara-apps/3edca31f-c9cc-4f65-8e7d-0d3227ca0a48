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
        bg: 'hsl(230, 10%, 98%)',
        text: 'hsl(230, 15%, 20%)',
        accent: 'hsl(170, 60%, 45%)',
        primary: 'hsl(240, 80%, 50%)',
        surface: 'hsl(230, 10%, 100%)',
        purple: {
          50: 'hsl(270, 100%, 98%)',
          100: 'hsl(269, 100%, 95%)',
          200: 'hsl(269, 100%, 92%)',
          300: 'hsl(269, 100%, 86%)',
          400: 'hsl(270, 95%, 75%)',
          500: 'hsl(270, 91%, 65%)',
          600: 'hsl(271, 81%, 56%)',
          700: 'hsl(272, 72%, 47%)',
          800: 'hsl(273, 67%, 39%)',
          900: 'hsl(274, 66%, 32%)',
          950: 'hsl(276, 89%, 21%)',
        },
      },
      borderRadius: {
        lg: '12px',
        md: '8px',
        sm: '4px',
      },
      spacing: {
        lg: '16px',
        md: '8px',
        sm: '4px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(230, 15%, 20%, 0.08)',
        glow: '0 0 20px rgba(139, 92, 246, 0.3)',
        'inner-glow': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.1)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'purple-gradient': 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 50%, #F97316 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-subtle': 'bounce 2s infinite',
      },
    },
  },
  plugins: [],
}
