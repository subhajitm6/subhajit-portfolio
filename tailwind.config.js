/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Orbitron', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
      },
      colors: {
        theme: {
          1: 'rgb(var(--theme-c1-rgb) / <alpha-value>)',
          2: 'rgb(var(--theme-c2-rgb) / <alpha-value>)',
          3: 'rgb(var(--theme-c3-rgb) / <alpha-value>)',
          4: 'rgb(var(--theme-c4-rgb) / <alpha-value>)',
          5: 'rgb(var(--theme-c5-rgb) / <alpha-value>)',
          6: 'rgb(var(--theme-c6-rgb) / <alpha-value>)',
          'on-accent': 'rgb(var(--theme-on-accent-rgb) / <alpha-value>)',
        },
        signature: 'rgb(var(--signature-accent-rgb) / <alpha-value>)',
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}
