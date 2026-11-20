import { useInitialLoading } from "@/shared/hooks/loading/useInitialLoading";
import {
  useGetPresentationResults,
  useListMyPresentationEvaluations,
  useListOpenPresentationForms,
  useListPresentationProjectProgress,
} from "@/features/presentations/services/presentation.api";
import type { Presentation } from "@/features/presentations/types/presentation.types";

// Tamanhos de página das seções: a 1ª página aqui e a da seção têm de bater para cair na mesma query (mesma chave).
export const MY_EVALUATIONS_PAGE_SIZE = 8;
export const OPEN_FORMS_PAGE_SIZE = 8;
export const PROJECT_PROGRESS_PAGE_SIZE = 8;
export const RESULTS_TOP_SIZE = 6;

interface Params {
  presentation: Presentation;
  canManage: boolean;
  isParticipant: boolean;
  isLoadingProjects: boolean;
}

// Busca a 1ª página de cada seção visível (o React Query deduplica com a da própria seção) e diz se alguma
// ainda não chegou — a aba Geral fica no skeleton até lá, em vez de montar seção por seção.
export const usePresentationGeneralInitialLoading = ({ presentation, canManage, isParticipant, isLoadingProjects }: Params) => {
  const { id, status } = presentation;
  const started = status !== "draft";
  const isLive = status === "in_progress";
  // Id indefinido desliga a query (enabled = !!presentationId).
  const idIf = (condition: boolean) => (condition ? id : undefined);

  const mine = useListMyPresentationEvaluations(idIf(started), {
    page: 1,
    filter: "all",
    limit: MY_EVALUATIONS_PAGE_SIZE,
    live: isLive,
  });
  const open = useListOpenPresentationForms(idIf(isLive && isParticipant), {
    page: 1,
    limit: OPEN_FORMS_PAGE_SIZE,
    live: true,
  });
  const progress = useListPresentationProjectProgress(idIf(started && canManage), {
    page: 1,
    sort: "order",
    limit: PROJECT_PROGRESS_PAGE_SIZE,
    live: isLive,
  });
  const results = useGetPresentationResults(id, {
    enabled: started && (canManage || status === "finished"),
    live: canManage && isLive,
    page: 1,
    limit: RESULTS_TOP_SIZE,
    scope: "all",
  });

  return useInitialLoading({ isLoading: isLoadingProjects }, mine, open, progress, results);
};
