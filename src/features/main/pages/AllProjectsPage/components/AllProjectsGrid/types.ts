import type { PublicProjectItem } from "@/features/projects/types/project.public.types";

export interface AllProjectsGridProps {
  projects: PublicProjectItem[];
  /** 1ª carga (sem dados ainda) — mostra o skeleton. */
  isLoading?: boolean;
  /** Trocando filtro/página com a lista anterior na tela — indicador discreto, sem voltar ao skeleton. */
  isFetching?: boolean;
  isError?: boolean;
  error?: unknown;
  onRetry?: () => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isSearchActive?: boolean;
}
