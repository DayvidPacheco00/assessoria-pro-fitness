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
          primary: '#E61919',
          'primary-hover': '#c41414',
          secondary: '#101214',
          tertiary: '#212529',
          dark: '#000000',
          muted: '#8F8FA8',
          light: '#F2F4F5',
          'light-alt': '#EAEAEA',
          grey: '#565656',
          'grey-mid': '#6E6E6E',
          'grey-soft': '#BEBEBE',
          white: '#FFFFFF',
        },
      },
    },
  },
  plugins: [],
}
