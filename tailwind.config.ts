import type { Config } from "tailwindcss";
export default {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { maxWidth: { container: "1280px" } } },
  plugins: [],
} satisfies Config;
