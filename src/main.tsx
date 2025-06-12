import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client';
import "@/shared/styles/index.ts";
import "keen-slider/keen-slider.min.css";
import App from './app/App.tsx';
import { ThemeProvider } from 'styled-components';
import { theme } from './shared/styles/styled/theme.ts';
import { GlobalStyle } from '@/shared/styles/globalStyle.ts';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <App />
    </ThemeProvider>
  </StrictMode>,
)
