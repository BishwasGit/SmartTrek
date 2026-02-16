/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Modern, Playful Palette
        brand: {
          50: '#f0f9ff',  // Lightest Blue
          100: '#e0f2fe',
          500: '#0ea5e9', // Primary Blue (Sky)
          600: '#0284c7', // Hover Blue
          900: '#0c4a6e', // Deep Blue
        },
        accent: {
          400: '#a78bfa', // Soft Purple
          500: '#8b5cf6', // Vivid Purple (Buttons/Highlights)
        },
        surface: {
          50: '#f8fafc',  // Off-white background
          100: '#f1f5f9', // Card background
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Clean, Modern
        display: ['Outfit', 'sans-serif'], // Playful, Rounded for Headers
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem', // Softer definitions
        '3xl': '2rem',   // Very playful/rounded
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)', // Elegant float
        'glow': '0 0 15px rgba(14, 165, 233, 0.3)', // Cyber/Modern glow
      }
    },
  },
  plugins: [],
}
