import { QueryClient } from "@tanstack/react-query";

// Instância compartilhada — usada pelo Provider em `main.tsx` e por código
// fora da árvore React (ex: Zustand actions) que precisa invalidar cache
// depois de uma escrita imperativa.
export const queryClient = new QueryClient();
