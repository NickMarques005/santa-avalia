import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [
          [
            'babel-plugin-styled-components',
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
    tsconfigPaths()
  ],
  resolve: {
    alias: {
      '@shared-styles': path.resolve(__dirname, './src/shared/styles'),
      '@shared': path.resolve(__dirname, './src/shared'),
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Importa automaticamente os arquivos base em todos os módulos SCSS
        additionalData: `
          @use "@shared-styles/utils/breakpoints" as *;
          @use "@shared-styles/utils/mixins" as *;
          @use "@shared-styles/utils/media-queries" as *;
          @use "@shared-styles/config/theme" as *;
        `,
        // Adiciona caminhos de importação para o Sass
        includePaths: [
          path.resolve(__dirname, './src/shared/styles'),
          path.resolve(__dirname, './src/shared'),
        ]
      }
    }
  }
});