/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        menh: {
          thuy: '#0064C8',
          tho: '#A06428',
          moc: '#228B22',
          kim: '#FFD700',
          hoa: '#DC1414',
        },
        cathung: {
          daicat: '#008000',
          cat: '#90EE90',
          binhhoa: '#FF8C00',
          hung: '#DC1414',
        }
      }
    },
  },
  plugins: [],
}
