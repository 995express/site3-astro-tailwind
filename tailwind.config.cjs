/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
  ],
  theme: {
    extend: {
      colors: {
        cosmic: {
          900: '#0f0b2a',
          800: '#1a163d',
          700: '#2d235a',
        },
        cyan: {
          400: '#22d3ee',
          500: '#06b6d4',
        },
        gold: {
          400: '#fbbf24',
          500: '#d39c49',
        },
        cream: {
          50: '#fbf6ea',
          100: '#f3e8d2',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
