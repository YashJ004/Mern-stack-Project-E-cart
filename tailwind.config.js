/** @type {import('tailwindcss').Config} */
export default {
 content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./componets/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6366f1",
        secondary: "#8b5cf6",
        accent: "#ec4899",
        dark: "#1e1b4b",
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(to right, #6366f1, #8b5cf6)',
        'gradient-secondary': 'linear-gradient(to right, #8b5cf6, #ec4899)',
        'gradient-dark': 'linear-gradient(to right, #1e1b4b, #312e81)',
        'gradient-modern': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      },
    },
  },
  plugins: [],
}

