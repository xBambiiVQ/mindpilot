import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#090B17", panel: "#111528", violet: "#8B7CFF" }, boxShadow: { glow: "0 0 50px rgba(139,124,255,.18)" } } },
  plugins: []
};
export default config;