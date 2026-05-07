import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { visualizer } from "rollup-plugin-visualizer";
import tsconfigPaths from "vite-tsconfig-paths";
import path from "path";
import fs from "fs";

const HOST = "app.santa-avalia-test.com";
const PORT = 443;

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [],
      },
    }),
    tsconfigPaths(),
    visualizer({
      open: true,
      gzipSize: true,
      brotliSize: true,
      filename: "dist/stats.html",
    }),
  ],

  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },

  server: {
    https: {
      key: fs.readFileSync(
        path.resolve(
          __dirname,
          "../../certs/app.santa-avalia-test.com-key.pem",
        ),
      ),
      cert: fs.readFileSync(
        path.resolve(
          __dirname,
          "../../certs/app.santa-avalia-test.com-cert.pem",
        ),
      ),
    },
    host: HOST,
    port: PORT,
    hmr: {
      protocol: "wss",
      host: HOST,
      port: PORT,
    },
  },

  resolve: {
    alias: {
      "@shared-styles": path.resolve(__dirname, "./src/shared/styles"),
      "@shared": path.resolve(__dirname, "./src/shared"),
    },
  },

  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          @use "@shared-styles/config/style-global-config" as *;
        `,
        includePaths: [
          path.resolve(__dirname, "./src/shared/styles"),
          path.resolve(__dirname, "./src/shared"),
        ],
      },
    },
  },

  build: {
    // Avisa se algum chunk ultrapassar 400KB após separações
    chunkSizeWarningLimit: 400,

    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // ─── React core ──────────────────────────────────────────────────────
          // Carregado em toda página, separado para cache de longo prazo
          if (
            id.includes("node_modules/react/") ||
            id.includes("node_modules/react-dom/") ||
            id.includes("node_modules/react-router-dom/") ||
            id.includes("node_modules/react-router/")
          ) {
            return "vendor-react";
          }

          // ─── MUI — o maior bloco do projeto ──────────────────────────────────
          // @mui/material carrega @emotion automaticamente como peer dep.
          // Separar em sub-chunks permite que rotas que não usam DataGrid
          // não baixem o chunk desnecessariamente (funciona com lazy loading).
          if (
            id.includes("node_modules/@mui/x-data-grid/") ||
            id.includes("node_modules/@mui/x-date-pickers/")
          ) {
            return "vendor-mui-x"; // pacotes X separados — são os mais pesados
          }

          if (
            id.includes("node_modules/@mui/material/") ||
            id.includes("node_modules/@mui/system/") ||
            id.includes("node_modules/@mui/base/") ||
            id.includes("node_modules/@mui/utils/") ||
            id.includes("node_modules/@mui/icons-material/") ||
            id.includes("node_modules/@emotion/react/") ||
            id.includes("node_modules/@emotion/styled/") ||
            id.includes("node_modules/@emotion/cache/") ||
            id.includes("node_modules/@emotion/serialize/") ||
            id.includes("node_modules/@emotion/utils/")
          ) {
            return "vendor-mui-core";
          }

          // ─── Firebase ────────────────────────────────────────────────────────
          // SDK pesado e raramente muda — cache de longo prazo
          if (
            id.includes("node_modules/firebase/") ||
            id.includes("node_modules/@firebase/")
          ) {
            return "vendor-firebase";
          }

          // ─── FullCalendar ─────────────────────────────────────────────────────
          // 4 pacotes juntos formam um bloco grande — isolados para lazy loading
          if (
            id.includes("node_modules/@fullcalendar/react/") ||
            id.includes("node_modules/@fullcalendar/core/") ||
            id.includes("node_modules/@fullcalendar/daygrid/") ||
            id.includes("node_modules/@fullcalendar/timegrid/") ||
            id.includes("node_modules/@fullcalendar/interaction/")
          ) {
            return "vendor-fullcalendar";
          }

          // ─── Mapas ────────────────────────────────────────────────────────────
          if (
            id.includes("node_modules/leaflet/") ||
            id.includes("node_modules/react-leaflet/")
          ) {
            return "vendor-maps";
          }

          // ─── Gráficos ─────────────────────────────────────────────────────────
          if (id.includes("node_modules/recharts/")) {
            return "vendor-charts";
          }

          // ─── Framer Motion ───────────────────────────────────────────────────
          if (id.includes("node_modules/framer-motion/")) {
            return "vendor-motion";
          }

          // ─── Partículas ───────────────────────────────────────────────────────
          // tsparticles + @tsparticles/react juntos — usados na mesma tela
          if (
            id.includes("node_modules/tsparticles/") ||
            id.includes("node_modules/@tsparticles/")
          ) {
            return "vendor-particles";
          }

          // ─── Lottie ───────────────────────────────────────────────────────────
          if (id.includes("node_modules/lottie-react/")) {
            return "vendor-lottie";
          }

          // ─── Markdown pipeline ────────────────────────────────────────────────
          if (
            id.includes("node_modules/react-markdown/") ||
            id.includes("node_modules/rehype-") ||
            id.includes("node_modules/remark-") ||
            id.includes("node_modules/unified/") ||
            id.includes("node_modules/mdast") ||
            id.includes("node_modules/hast") ||
            id.includes("node_modules/micromark")
          ) {
            return "vendor-markdown";
          }

          // ─── DnD Kit ──────────────────────────────────────────────────────────
          if (id.includes("node_modules/@dnd-kit/")) {
            return "vendor-dnd";
          }

          // ─── Virtualização ────────────────────────────────────────────────────
          // Manter apenas @tanstack/react-virtual no longo prazo.
          // Por ora, agrupa todas as libs de lista para isolar o peso.
          if (
            id.includes("node_modules/react-virtualized/") ||
            id.includes("node_modules/react-virtuoso/") ||
            id.includes("node_modules/react-window/") ||
            id.includes("node_modules/@tanstack/react-virtual/")
          ) {
            return "vendor-virtual";
          }

          // ─── Carrossel ────────────────────────────────────────────────────────
          if (
            id.includes("node_modules/swiper/") ||
            id.includes("node_modules/keen-slider/")
          ) {
            return "vendor-carousel";
          }

          // ─── Resize / drag helpers ────────────────────────────────────────────
          if (
            id.includes("node_modules/react-rnd/") ||
            id.includes("node_modules/react-resizable/") ||
            id.includes("node_modules/re-resizable/")
          ) {
            return "vendor-resize";
          }

          // ─── Formulários ──────────────────────────────────────────────────────
          if (
            id.includes("node_modules/react-hook-form/") ||
            id.includes("node_modules/zod/") ||
            id.includes("node_modules/@hookform/")
          ) {
            return "vendor-forms";
          }

          // ─── TanStack Query ───────────────────────────────────────────────────
          if (id.includes("node_modules/@tanstack/react-query/")) {
            return "vendor-query";
          }

          // ─── Floating UI ──────────────────────────────────────────────────────
          if (id.includes("node_modules/@floating-ui/")) {
            return "vendor-floating";
          }

          // ─── Zustand ──────────────────────────────────────────────────────────
          if (id.includes("node_modules/zustand/")) {
            return "vendor-zustand";
          }

          // ─── React Icons ──────────────────────────────────────────────────────
          // NÃO pré-bundlar — só importar o sub-pacote específico no código
          if (id.includes("node_modules/react-icons/")) {
            return "vendor-icons";
          }

          // ─── Cloudinary ───────────────────────────────────────────────────────
          if (
            id.includes("node_modules/@cloudinary/react/") ||
            id.includes("node_modules/@cloudinary/url-gen/")
          ) {
            return "vendor-cloudinary";
          }

          // ─── Signature Canvas ─────────────────────────────────────────────────
          if (id.includes("node_modules/react-signature-canvas/")) {
            return "vendor-signature";
          }

          // ─── Utilitários leves ────────────────────────────────────────────────
          if (
            id.includes("node_modules/clsx/") ||
            id.includes("node_modules/uuid/") ||
            id.includes("node_modules/axios/") ||
            id.includes("node_modules/date-fns/") ||
            id.includes("node_modules/react-hot-toast/") ||
            id.includes("node_modules/react-spinners/") ||
            id.includes("node_modules/react-wavify/")
          ) {
            return "vendor-utils";
          }

          // ─── Sidebar ──────────────────────────────────────────────────────────
          if (id.includes("node_modules/react-pro-sidebar/")) {
            return "vendor-sidebar";
          }
        },
      },
    },

    minify: "terser",
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ["console.warn", "console.error"],
      },
    },
  },

  // Pré-bundling em dev — acelera HMR e evita descoberta tardia de deps
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-router-dom",
      "react-hook-form",
      "zod",
      "axios",
      "clsx",
      "zustand",
      "date-fns",
      "@tanstack/react-query",
      "@floating-ui/react",
    ],
    exclude: [
      "react-icons",         // evita pré-bundle do pacote inteiro — importar só o sub-pacote
      "react-virtualized",   // pesado demais para pré-bundle, lazy no código
    ],
  },

  esbuild: {
    logOverride: { "this-is-undefined-in-esm": "silent" },
  },
});