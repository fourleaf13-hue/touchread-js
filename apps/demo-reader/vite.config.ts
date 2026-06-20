import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@touchread/core": path.resolve(__dirname, "../../packages/core/src/index.ts"),
      "@touchread/react-reader": path.resolve(__dirname, "../../packages/react-reader/src/index.ts")
    }
  }
});
