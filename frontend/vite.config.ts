import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  const rootEnv = loadEnv(mode, projectRoot, "");
  const backendPort = process.env.BACKEND_PORT ?? process.env.PORT ?? rootEnv.PORT ?? "3000";

  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        "/api": `http://localhost:${backendPort}`,
      },
    },
  };
});
