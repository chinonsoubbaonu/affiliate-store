import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#161A1D",
        paper: "#FBF9F6",
        panel: "#F1EDE6",
        line: "#E4DED2",
        signal: "#E63946",
        signalDark: "#C22030",
        trust: "#1F6F63",
        tag: "#F2B134"
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"]
      },
      borderRadius: {
        card: "10px"
      }
    }
  },
  plugins: []
};

export default config;
