/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#ebf0fa',
        muted: '#8a96b2',
        hairline: 'rgba(148, 179, 255, 0.14)',
        base: '#121826',
        mantle: '#0b101b',
        crust: '#060911',
        surface: '#1d263b',
        accent: '#367bf0',
        signal: '#22d3ee',
      },
      fontFamily: {
        sans: ['"Figtree Variable"', 'Cantarell', 'Ubuntu', 'sans-serif'],
        mono: ['"Fira Code Variable"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        window: '0 0 0 1px rgba(85, 150, 255, 0.18), 0 24px 56px -12px rgba(0, 0, 0, 0.78)',
        dock: '0 0 0 1px rgba(85, 150, 255, 0.16), 0 14px 36px -8px rgba(0, 0, 0, 0.75)',
        icon: '0 6px 16px -4px rgba(0, 0, 0, 0.55)',
      },
    },
  },
  plugins: [],
}
