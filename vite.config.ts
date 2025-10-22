import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import path from "path";
import fs from "fs";

const HOST = "app.santa-avalia-test.com";
const PORT = 443;

// https://vite.dev/config/
export default defineConfig({
  server: {
    https: {
      key: fs.readFileSync(path.resolve(__dirname, "../../certs/app.santa-avalia-test.com-key.pem")),
      cert: fs.readFileSync(path.resolve(__dirname, "../../certs/app.santa-avalia-test.com.pem")),
    },
    host: HOST,
    port: PORT,
    hmr: {
      protocol: "wss",
      host: HOST,
      port: PORT,
    },
  },
  plugins: [
    react({
      babel: {
        plugins: [
          [
            "babel-plugin-styled-components",
            {
              displayName: true,
              fileName: true,
              minify: false,
              pure: true,
            },
          ],
        ],
      },
    }),
    tsconfigPaths(),
  ],
  resolve: {
    alias: {
      "@shared-styles": path.resolve(__dirname, "./src/shared/styles"),
      "@shared": path.resolve(__dirname, "./src/shared"),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Importa automaticamente os arquivos base em todos os módulos SCSS
        additionalData: `
          @use "@shared-styles/config/style-global-config" as *;
        `,
        // Adiciona caminhos de importação para o Sass
        includePaths: [
          path.resolve(__dirname, "./src/shared/styles"),
          path.resolve(__dirname, "./src/shared"),
        ],
      },
    },
  },
});
