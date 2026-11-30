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
        palette: {
          navy: '#0B2A3D',
          blue: '#104E6F',
          mint: '#1EFEA0',
          cyan: '#4DB6D6',
          soft: '#A9E4F7',
          light: '#E6F6FF',
        },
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

