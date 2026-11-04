import type { PublicProjectDetails } from "@/features/projects/types/project.public.types";

export interface PublicProjectDetailsContextValue {
  /** Slug lido da URL (pode ser um slug antigo por instantes, até o `canonicalSlug` trocar a URL). */
  slug: string | null;

  /** Dados completos do projeto — null enquanto carregando ou em erro */
  projectDetails: PublicProjectDetails | null;

  /** Carregamento inicial (inclui aguardar a sessão global — a resposta varia com ela) */
  isLoading: boolean;

  /** Erro do fetch (sem dados em cache) */
  error: Error | null;

  /** 404 genérico: inexistente, não publicado, evento escondido ou slug inválido (indistinguíveis de propósito) */
  notFound: boolean;

  /** Há um refetch em andamento (botão "Tentar novamente") */
  isRefetching: boolean;

  /** Força novo fetch do projeto */
  refetch: () => void;
}

export type PublicProjectDetailsProviderProps = {
  children: React.ReactNode;
};
