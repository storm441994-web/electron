/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
        tajawal: ['Tajawal', 'sans-serif'],
        arabic: ['Cairo', 'Tajawal', 'Amiri', 'system-ui', 'sans-serif'],
        serif: ['"Times New Roman"', 'Georgia', 'Merriweather', 'Garamond', 'serif'],
      },
    },
  },
  plugins: [],
}
