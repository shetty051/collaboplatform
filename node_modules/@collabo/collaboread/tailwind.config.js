/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        burgundy: {
          900: '#4A0E17',
        },
        wine: {
          900: '#3D0C11',
        },
        cream: {
          200: '#F5EFEB',
        },
        obsidian: {
          900: '#0F0F11',
        },
        amber: {
          glow: '#FFAE19',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        card: '1.25rem',
      },
      boxShadow: {
        'card-md': '0 4px 20px -2px rgba(0, 0, 0, 0.1)',
        'dark-card': '0 4px 30px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
}
