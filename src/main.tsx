import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client';
import "@/shared/lib/validation/zodErrorMap";    // Registra o error map do Zod em pt-BR antes de qualquer schema rodar
import "@/shared/styles/index.ts";              // Estilos globais do app
import "keen-slider/keen-slider.min.css";
import App from './app/App.tsx';
import { QueryClientProvider } from '@tanstack/react-query';
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { ptBR } from 'date-fns/locale';
import { queryClient } from '@/resources/api/queryClient';

createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ptBR}>
      <App />
    </LocalizationProvider>
  </QueryClientProvider >
)
