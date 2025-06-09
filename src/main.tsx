import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client';
import "@/styles";
import "keen-slider/keen-slider.min.css";
import App from './App.tsx';
import { ThemeProvider } from 'styled-components';
import { theme } from './styles/styled/theme.ts';
import { GlobalStyle } from '@/styles/globalStyle.ts';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <App />
    </ThemeProvider>
  </StrictMode>,
)
