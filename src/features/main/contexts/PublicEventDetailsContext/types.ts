import type { PublicEventDetails } from "@/features/events/types/event.public.types";

export interface PublicEventDetailsContextValue {
  /** Slug lido da URL (pode ser um slug antigo por instantes, até o `canonicalSlug` trocar a URL). */
  slug: string | null;

  /** Dados completos do evento — null enquanto carregando ou em erro */
  eventDetails: PublicEventDetails | null;

  /** Carregamento inicial (inclui aguardar a sessão global — a resposta varia com ela) */
  isLoading: boolean;

  /** Erro do fetch (sem dados em cache) */
  error: Error | null;

  /** 404 genérico: inexistente, rascunho, privado, escondido ou slug inválido (indistinguíveis de propósito) */
  notFound: boolean;

  /** Há um refetch em andamento (botão "Tentar novamente") */
  isRefetching: boolean;

  /** Força novo fetch do evento */
  refetch: () => void;
}

export type PublicEventDetailsProviderProps = {
  children: React.ReactNode;
};
