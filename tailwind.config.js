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
          blue: '#0229d5',
          dark: '#1b1e24',
          muted: '#5b626f',
          subtle: '#8f96a3',
          border: '#e5e7eb',
          light: '#f8f9fa',
          surface: '#ffffff',
          charcoal: '#111317',
        },
      },
      fontFamily: {
        beausite: ['"Beausite Classic"', 'Arial', 'sans-serif'],
        sans: ['"Beausite Classic"', 'Arial', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        'h1': '-2px',
        'h2': '-1.6px',
        'h3': '-1.44px',
        'h4': '-1.44px',
      },
      boxShadow: {
        'bs-sm': 'rgba(0, 0, 0, 0.2) 2px 2px 3px 0px',
        'bs-md': 'rgba(2, 41, 213, 0.08) 0px 8px 24px 0px',
        'bs-lg': 'rgba(27, 30, 36, 0.08) 0px 16px 32px 0px',
        'blue-glow': '0 0 25px rgba(2, 41, 213, 0.25)',
      },
      borderRadius: {
        'card': '8px',
        'button': '8px',
      },
    },
  },
  plugins: [],
}
