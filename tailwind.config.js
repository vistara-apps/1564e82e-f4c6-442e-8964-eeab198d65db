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
        primary: 'hsl(210, 98%, 50%)',
        accent: 'hsl(320, 90%, 55%)',
        surface: 'hsl(220, 10%, 100%)',
        bg: 'hsl(220, 10%, 95%)',
        golden: {
          50: '#fefdf8',
          100: '#fef7e0',
          200: '#fdecc4',
          300: '#fbdb9a',
          400: '#f8c464',
          500: '#f5a623',
          600: '#e6941a',
          700: '#c17817',
          800: '#9c5f19',
          900: '#7f4f18'
        }
      },
      borderRadius: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px'
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px'
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 98%, 50%, 0.08)'
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'pulse-golden': 'pulse-golden 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(245, 166, 35, 0.5)' },
          '100%': { boxShadow: '0 0 40px rgba(245, 166, 35, 0.8)' }
        },
        'pulse-golden': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' }
        }
      }
    },
  },
  plugins: [],
}
