import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import svgr from "vite-plugin-svgr";

export default defineConfig(({ command }) => ({
  base: command === "build" ? "/movie-react-api/" : "/",
  plugins: [react(), svgr()],
}));

// changes made ?//
