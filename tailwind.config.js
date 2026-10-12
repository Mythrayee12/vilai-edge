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
          forest: '#103D20',
          dark: '#14532D',
          leaf: '#2E8B32',
          fresh: '#4CAF50',
          lime: '#8BC34A',
          mint: '#F0F7EE',
          pale: '#F6FAF4',
        },
        charcoal: {
          900: '#111827',
          800: '#1F2937',
          700: '#374151',
          600: '#4B5563',
          500: '#6B7280',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 2px 10px rgba(16, 61, 32, 0.05)',
        'card': '0 4px 20px rgba(16, 61, 32, 0.08)',
        'elevated': '0 10px 30px rgba(16, 61, 32, 0.12)',
        'glow': '0 0 25px rgba(76, 175, 80, 0.25)',
      }
    },
  },
  plugins: [],
}
