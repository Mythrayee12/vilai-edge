/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        agrid: {
          forest: '#103D20',
          deep: '#0D3523',
          leaf: '#2E8B32',
          vibrant: '#22C55E',
          fresh: '#4CAF50',
          lime: '#8BC34A',
          sage: '#E8F5E9',
          warm: '#F8FAF7',
          white: '#FFFFFF',
          text: '#172B1E',
          secondary: '#556B5A',
          border: '#CFE6D4',
          'border-strong': '#9FD1A7',
        },
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'Lora', 'Georgia', 'serif'],
        sans: ['"DM Sans"', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 2px 6px rgba(16, 61, 32, 0.06)',
        'elevated': '0 10px 30px -4px rgba(16, 61, 32, 0.12)',
        'vibrant': '0 0 20px rgba(46, 139, 50, 0.18)',
      }
    },
  },
  plugins: [],
}
