/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{html,js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {},
  },
  plugins: [require('daisyui'), require('@tailwindcss/typography')],
  daisyui: {
    themes: [
      {
        ozow: {
          ...require("daisyui/src/theming/themes")["[data-theme=corporate]"],
          primary: "#00A859",
          "primary-content": "#ffffff",
          secondary: "#006B3C",
          accent: "#00C389",
          neutral: "#1f2937",
          "base-100": "#ffffff",
          "base-200": "#f3f4f6",
          "base-300": "#e5e7eb",
          info: "#3abff8",
          success: "#36d399",
          warning: "#fbbd23",
          error: "#f87272",
        },
      },
      {
        corporate: {
          ...require('daisyui/src/theming/themes')['[data-theme=corporate]'],
        },
      },
      'emerald',
      'business',
      'light',
      'dark',
    ],
  },
};
