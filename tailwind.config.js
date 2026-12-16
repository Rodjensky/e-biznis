/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-poppins)', 'Poppins', 'system-ui', 'sans-serif'],
        poppins: ['var(--font-poppins)', 'Poppins', 'system-ui', 'sans-serif'],
      },
      colors: {
        haiti: {
          blue: '#00209F',
          red: '#D21034',
        },
        rkhub: {
          50: '#f0f4ff',
          100: '#e0eaff',
          200: '#c7d7fe',
          300: '#a4bcfd',
          400: '#7a96f8',
          500: '#00209F', // Primary Haitian Blue
          600: '#001a80',
          700: '#001466',
          800: '#000e4d',
          900: '#000933',
        },
        navy: {
          850: '#111b33',
          900: '#0b132b',
          950: '#060b18',
        }
      },
      boxShadow: {
        'glow': '0 0 20px -5px rgba(0, 32, 159, 0.25)',
        'glow-red': '0 0 20px -5px rgba(210, 16, 52, 0.25)',
        'card': '0 2px 10px -2px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.03)',
      }
    },
  },
  plugins: [],
};
