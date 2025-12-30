import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'heart-red': '#EF2B29',
        'cream-white': '#FCEFDF',
        'sky-blue': '#5BB1D3',
        'ocean-blue': '#2670A4',
        'rose-pink': '#FAA9B2',
        'dark-rose': '#EF6B7C',
        'golden-yellow': '#FFA24E',
      },
      fontFamily: {
        cabinet: ['Cabinet Grotesk', 'sans-serif'],
        aileron: ['Aileron', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
export default config;
