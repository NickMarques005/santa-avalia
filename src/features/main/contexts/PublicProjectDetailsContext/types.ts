import { PublicProjectDetails } from "@/shared/types/features/project/public-project.types";

export interface PublicProjectDetailsContextValue {
  /** Id do projeto lido da URL */
  projectId: string | null;

  /** Dados completos do projeto — null enquanto carregando ou em erro */
  projectDetails: PublicProjectDetails | null;

  /** Carregamento inicial */
  isLoading: boolean;

  /** Erro ocorrido durante o fetch */
  error: Error | null;

  /** Força novo fetch do projeto */
  refetch: () => Promise<void>;
}

export type PublicProjectDetailsProviderProps = {
  children: React.ReactNode;
};
