import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        gardin: {
          black: "#0b0b0c",
          panel: "#141416",
          border: "#26262a",
          gold: "#e8a628",
          goldLight: "#f4c14f",
          white: "#f5f5f5",
          muted: "#9a9a9f",
        },
      },
      fontFamily: { sans: ["Inter", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
