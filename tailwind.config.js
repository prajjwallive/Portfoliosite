/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#cdd6f4',
        muted: '#9399b2',
        hairline: 'rgba(205, 214, 244, 0.10)',
        base: '#1e1e2e',
        mantle: '#181825',
        crust: '#11111b',
        surface: '#313244',
        accent: '#89b4fa',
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
