/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: '#8B1D1D',     // Primary Dark
        cream: '#FFFDD0',      // Soft Cream (Light)
        gold: '#F4C430',       // Gold Glow (Accent)
        'gold-hover': '#D4A410',
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'serif'], // Classy feel
        sans: ['var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};