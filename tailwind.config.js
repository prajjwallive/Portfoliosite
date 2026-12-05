/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#e6e9f2',
        muted: '#8b93a7',
        hairline: 'rgba(230, 233, 242, 0.10)',
        base: '#1a1d27',
        mantle: '#12141c',
        crust: '#0a0c12',
        surface: '#262a38',
        accent: '#4d8cf5',
      },
      fontFamily: {
        sans: ['"Figtree Variable"', 'Cantarell', 'Ubuntu', 'sans-serif'],
        mono: ['"Fira Code Variable"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        window: '0 0 0 1px rgba(17,17,27,0.9), 0 16px 40px -8px rgba(0, 0, 0, 0.6)',
        dock: '0 0 0 1px rgba(17,17,27,0.9), 0 12px 30px -8px rgba(0, 0, 0, 0.6)',
        icon: 'none',
      },
    },
  },
  plugins: [],
}
