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
          forest: '#17452B',
          deep: '#0D3523',
          leaf: '#438B4C',
          sage: '#E8EFE4',
          warm: '#F8F7F1',
          white: '#FFFFFF',
          text: '#26342B',
          secondary: '#68746B',
          border: '#DCE5D9',
        },
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'Lora', 'Georgia', 'serif'],
        sans: ['"DM Sans"', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 1px 3px rgba(38, 52, 43, 0.05)',
        'elevated': '0 8px 24px -4px rgba(23, 69, 43, 0.08)',
      }
    },
  },
  plugins: [],
}
