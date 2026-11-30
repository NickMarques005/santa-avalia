import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { visualizer } from "rollup-plugin-visualizer";
import tsconfigPaths from "vite-tsconfig-paths";
import path from "path";
import fs from "fs";

const HOST = "app.santa-avalia-test.com";
const PORT = 443;

// Certificados do HTTPS local (fora do repo). Só existem na máquina de dev; no build de deploy ficam de fora.
const devHttps = (host: string) => {
  const file = (kind: string) => path.resolve(__dirname, `../../certs/${host}-${kind}.pem`);
  return fs.existsSync(file("key")) ? { key: fs.readFileSync(file("key")), cert: fs.readFileSync(file("cert")) } : undefined;
};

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
    https: devHttps("app.santa-avalia-test.com"),
    host: HOST,
    port: PORT,
    // Transforma o grafo estático do entry ao subir o servidor, antes do primeiro acesso.
    warmup: {
      clientFiles: ["./src/main.tsx"],
    },
    hmr: {
      protocol: "wss",
      host: HOST,
      port: PORT,
    },
  },

  resolve: {
    alias: {
      // Necessário para o SCSS additionalData resolver @shared-styles
      // (o preprocessador não passa pelo tsconfigPaths)
      "@shared-styles": path.resolve(__dirname, "./src/shared/styles"),
      "@shared": path.resolve(__dirname, "./src/shared"),
    },
  },

  css: {
    preprocessorOptions: {
      scss: {
        // Compilador persistente do sass-embedded (Dart nativo, fora da thread do Vite): ~6x mais rápido
        // que o `sass` JS nos ~1.700 .scss que recebem o additionalData abaixo.
        api: "modern-compiler",
        additionalData: `
          @use "@shared-styles/config/style-global-config" as *;
        `,
      },
    },
  },

  build: {
    // Avisa se algum chunk ultrapassar 400KB após separações
    chunkSizeWarningLimit: 400,

    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // Helper de interop CJS do Rollup: sem regra, cai num chunk qualquer (ex.: vendor-charts) e o
          // vendor-react passa a importar de lá, fechando um ciclo que avalia libs antes do React existir.
          if (id.includes("commonjsHelpers")) {
            return "vendor-react";
          }

          // React core
          if (
            id.includes("node_modules/react/") ||
            id.includes("node_modules/react-dom/") ||
            id.includes("node_modules/react-router-dom/") ||
            id.includes("node_modules/react-router/")
          ) {
            return "vendor-react";
          }

          // MUI X — data grid e date pickers em chunks separados: o LocalizationProvider dos pickers
          // fica no main.tsx (boot) e, juntos, arrastavam o data grid inteiro para a primeira tela.
          if (id.includes("node_modules/@mui/x-data-grid/")) {
            return "vendor-mui-x-grid";
          }
          if (id.includes("node_modules/@mui/x-date-pickers/")) {
            return "vendor-mui-x-pickers";
          }

          // lodash — chunk próprio: o recharts também usa módulos internos dele e, sem isso, o Rollup os
          // colocava em vendor-charts, que virava dependência do boot (o store do builder usa lodash/get).
          if (id.includes("node_modules/lodash/")) {
            return "vendor-lodash";
          }

          // MUI Core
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

          // Firebase — SDK pesado, raramente muda
          if (
            id.includes("node_modules/firebase/") ||
            id.includes("node_modules/@firebase/")
          ) {
            return "vendor-firebase";
          }

          // FullCalendar
          if (
            id.includes("node_modules/@fullcalendar/react/") ||
            id.includes("node_modules/@fullcalendar/core/") ||
            id.includes("node_modules/@fullcalendar/daygrid/") ||
            id.includes("node_modules/@fullcalendar/timegrid/") ||
            id.includes("node_modules/@fullcalendar/interaction/")
          ) {
            return "vendor-fullcalendar";
          }

          // Mapas
          if (
            id.includes("node_modules/leaflet/") ||
            id.includes("node_modules/react-leaflet/")
          ) {
            return "vendor-maps";
          }

          // Timeline de sessões (Evento em Andamento)
          if (
            id.includes("node_modules/vis-timeline/") ||
            id.includes("node_modules/vis-data/") ||
            id.includes("node_modules/vis-util/") ||
            id.includes("node_modules/component-emitter/") ||
            id.includes("node_modules/keycharm/") ||
            id.includes("node_modules/moment/") ||
            id.includes("node_modules/@egjs/hammerjs/")
          ) {
            return "vendor-timeline";
          }

          // Gráficos
          if (id.includes("node_modules/recharts/")) {
            return "vendor-charts";
          }

          // Framer Motion
          if (id.includes("node_modules/framer-motion/")) {
            return "vendor-motion";
          }

          // GSAP: só a ilustração do Google Forms usa, entra junto do chunk lazy dela
          if (id.includes("node_modules/gsap/") || id.includes("node_modules/@gsap/")) {
            return "vendor-gsap";
          }

          // Partículas
          if (
            id.includes("node_modules/tsparticles/") ||
            id.includes("node_modules/@tsparticles/")
          ) {
            return "vendor-particles";
          }

          // Lottie
          if (id.includes("node_modules/lottie-react/")) {
            return "vendor-lottie";
          }

          // Markdown pipeline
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

          // DnD Kit
          if (id.includes("node_modules/@dnd-kit/")) {
            return "vendor-dnd";
          }

          // Virtualização
          if (
            id.includes("node_modules/react-virtualized/") ||
            id.includes("node_modules/react-virtuoso/") ||
            id.includes("node_modules/react-window/") ||
            id.includes("node_modules/@tanstack/react-virtual/")
          ) {
            return "vendor-virtual";
          }

          // Carrossel
          if (
            id.includes("node_modules/swiper/") ||
            id.includes("node_modules/keen-slider/")
          ) {
            return "vendor-carousel";
          }

          // Resize / drag helpers
          if (
            id.includes("node_modules/react-rnd/") ||
            id.includes("node_modules/react-resizable/") ||
            id.includes("node_modules/re-resizable/")
          ) {
            return "vendor-resize";
          }

          // Formulários
          if (
            id.includes("node_modules/react-hook-form/") ||
            id.includes("node_modules/zod/") ||
            id.includes("node_modules/@hookform/")
          ) {
            return "vendor-forms";
          }

          // TanStack Query
          if (id.includes("node_modules/@tanstack/react-query/")) {
            return "vendor-query";
          }

          // Floating UI
          if (id.includes("node_modules/@floating-ui/")) {
            return "vendor-floating";
          }

          // Zustand
          if (id.includes("node_modules/zustand/")) {
            return "vendor-zustand";
          }

          // React Icons — importar só o sub-pacote específico no código
          if (id.includes("node_modules/react-icons/")) {
            return "vendor-icons";
          }

          // Cloudinary
          if (
            id.includes("node_modules/@cloudinary/react/") ||
            id.includes("node_modules/@cloudinary/url-gen/")
          ) {
            return "vendor-cloudinary";
          }

          // Signature Canvas
          if (id.includes("node_modules/react-signature-canvas/")) {
            return "vendor-signature";
          }

          // Captura de snapshot do Form Builder (html2canvas-pro) — só usada
          // nos caminhos de publish/autosave do builder, nunca no bundle
          // principal.
          if (id.includes("node_modules/html2canvas-pro/")) {
            return "vendor-snapshot";
          }
          // Utilitários leves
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

          // Sidebar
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
      "react-icons", // evita pré-bundle do pacote inteiro — importar só o sub-pacote
      "react-virtualized", // pesado demais para pré-bundle, lazy no código
    ],
  },

  esbuild: {
    logOverride: { "this-is-undefined-in-esm": "silent" },
  },
});
