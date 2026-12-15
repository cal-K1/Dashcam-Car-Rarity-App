/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0f2d4a',       // Deep navy blue
          primary: '#1e3a6e',    // Navy blue
          secondary: '#c9a95c',  // Gold/bronze accent
          accent: '#d4af37',     // Premium gold
          light: '#f8f9fa',      // Light gray background
        },
      },
      fontFamily: {
        primary: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}