import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        potato: {
          50: '#fdf8f3',
          100: '#f9ede0',
          200: '#f3dbc0',
          300: '#e9bf93',
          400: '#dea267',
          500: '#d18945',
          600: '#c37339',
          700: '#a25a31',
          800: '#824a2e',
          900: '#6a3e28',
          950: '#392014',
        },
      },
    },
  },
  plugins: [],
};

export default config;
