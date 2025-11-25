/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#121212',
        'bg-secondary': '#1E1E1E',
        'bg-tertiary': '#2A2A2A',
        'bg-hover': '#333333',
        'text-primary': '#FFFFFF',
        'text-secondary': '#B0B0B0',
        'text-muted': '#666666',
        'border': '#2A2A2A',
        'border-light': '#3A3A3A',
        'accent-blue': '#3B82F6',
        'accent-blue-hover': '#2563EB',
        'canvas-bg': '#0A0A0A',
      },
    },
  },
  plugins: [],
}
