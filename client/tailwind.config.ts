import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        "custom-complex":
          "0px 76px 21px 0px rgba(0, 0, 0, 0.00), 0px 48px 19px 0px rgba(0, 0, 0, 0.01), 0px 27px 16px 0px rgba(0, 0, 0, 0.05), 0px 12px 12px 0px rgba(0, 0, 0, 0.09), 0px 3px 7px 0px rgba(0, 0, 0, 0.10)",
        "custom-infinite": "10px 10000px 0px 10000px rgba(245, 245, 245, 1)",
      },
      fontFamily: {
        inter: "Inter",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      scrollbarHide: {
        "scrollbar-hide": {
          "-ms-overflow-style": "none",
          "scrollbar-width": "none",
          "&::-webkit-scrollbar": {
            display: "none",
          },
        },
      },
      screens: {
        xxs: { max: "360px" }, // Custom breakpoint for screens less than 350px
        xs: { max: "370px" }, // Custom breakpoint for screens less than 370px
        sm: { max: "380px" }, // Custom breakpoint for screens less than 380px
      },
    },
  },
  plugins: [],
};

export default config;
