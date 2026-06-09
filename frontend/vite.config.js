import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
    proxy: {
      "/guardrails": {
        target: "http://localhost:3001",
        timeout: 120000,
      },
      "/api": {
        target: "http://localhost:3001",
        timeout: 120000,
      },
    },
  },
});
