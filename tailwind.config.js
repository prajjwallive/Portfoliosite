/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#f3f4f6',
        muted: '#9a9fa8',
        hairline: 'rgba(255, 255, 255, 0.085)',
        base: '#1f2024',
        mantle: '#17181c',
        crust: '#111215',
        surface: '#2a2c32',
        accent: '#3b82f6',
        signal: '#93c5fd',
      },
      fontFamily: {
        sans: ['"Figtree Variable"', 'Cantarell', 'Ubuntu', 'sans-serif'],
        mono: ['"Fira Code Variable"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        window: '0 0 0 1px rgba(255, 255, 255, 0.08), 0 28px 64px -12px rgba(0, 0, 0, 0.72), 0 10px 24px -8px rgba(0, 0, 0, 0.48)',
        dock: '0 0 0 1px rgba(255, 255, 255, 0.11), 0 18px 40px -10px rgba(0, 0, 0, 0.65)',
        icon: '0 6px 16px -4px rgba(0, 0, 0, 0.55)',
      },
    },
  },
  plugins: [],
}
