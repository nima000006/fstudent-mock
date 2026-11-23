import { Config } from "tailwindcss";
import { tailwindColors } from "./src/tailwind/config/tailwindColors";

const tailwindConfig: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],

  theme: {
    colors: tailwindColors,
    container: {
      center: true,

      // padding: "1.5rem",
    },
    extend: {
      backgroundImage: {
        landing: "url('/images/landingBg.webp')",
      },
      screens: {
        xs: "320px",
        sm: "390px",
        ls: "480px",
        md: "768px",
        lg: "976px",
        xl: "1280px",
        "2xl": "1440px",
        "3xl": "1920px",
      },
    },
  },
  plugins: [],
};
export default tailwindConfig;
