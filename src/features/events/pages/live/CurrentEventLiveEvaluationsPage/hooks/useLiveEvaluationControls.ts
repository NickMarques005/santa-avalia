import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useSearchParamList } from "@/shared/hooks/params/useSearchParam";
import { LIVE_EVALUATION_STATUS_FILTER_VALUES } from "@/features/events/constants/liveEvaluationControls.options";
import type {
  LiveEvaluationStatusFilter,
  LiveEvaluationsQuery,
} from "@/features/events/types/event.live.evaluation.types";

// Sessão e projeto moram na URL (`?sessionId=a&sessionId=b`, `?projectId=`): os atalhos de outras telas chegam por
// ela, o painel Filtros escreve nela e um reload mantém o recorte. `?evaluationId=` (link de atividade) idem, único.
export function useLiveEvaluationControls() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sessionIds, setSessionIds] = useSearchParamList("sessionId");
  const [projectIds, setProjectIds] = useSearchParamList("projectId");
  const evaluationId = searchParams.get("evaluationId") || undefined;

  const statusFilterControls = useFilter<LiveEvaluationStatusFilter>({
    allowUndefined: false,
    initialValue: "all",
    allowedValues: LIVE_EVALUATION_STATUS_FILTER_VALUES,
  });

  const disciplineFilterControls = useFilter<string>({ allowUndefined: true });
  const searchControls = useSearchInput({ debounceMs: 400 });

  // O que não veio da URL: decide se o fallback fala "…ou aos outros filtros".
  const hasOtherFilters =
    statusFilterControls.selected !== "all" ||
    !!disciplineFilterControls.selected ||
    !!searchControls.debouncedSearch.trim();
  const isFilterActive = hasOtherFilters || sessionIds.length > 0 || projectIds.length > 0 || !!evaluationId;

  // reset/clearSearch são estáveis (useCallback nos hooks-base)
  const { reset: resetStatus } = statusFilterControls;
  const { reset: resetDiscipline } = disciplineFilterControls;
  const { clearSearch } = searchControls;

  const clearEvaluationId = useCallback(() => {
    setSearchParams(
      (prev) => {
        prev.delete("evaluationId");
        return prev;
      },
      { replace: true },
    );
  }, [setSearchParams]);

  const removeTarget = useCallback(
    (kind: "session" | "project", id: string) => {
      if (kind === "session") setSessionIds(sessionIds.filter((value) => value !== id));
      else setProjectIds(projectIds.filter((value) => value !== id));
    },
    [sessionIds, projectIds, setSessionIds, setProjectIds],
  );

  const resetFilters = useCallback(() => {
    resetStatus();
    resetDiscipline();
    clearSearch();
    // Tudo que mora na URL sai numa navegação só (senão um reload reaplicaria o filtro recém-limpo).
    setSearchParams(
      (prev) => {
        prev.delete("sessionId");
        prev.delete("projectId");
        prev.delete("evaluationId");
        return prev;
      },
      { replace: true },
    );
  }, [resetStatus, resetDiscipline, clearSearch, setSearchParams]);

  // O painel escolhe uma sessão por vez (trocar substitui); várias só chegam por link.
  const sessionSheetControls = {
    selected: sessionIds.length === 1 ? sessionIds[0] : undefined,
    onChange: (value: string | undefined) => setSessionIds(value ? [value] : []),
  };

  // params prontos pra passar ao service de listagem paginada
  const queryParams: LiveEvaluationsQuery = {
    search: searchControls.debouncedSearch.trim() || undefined,
    status: statusFilterControls.selected === "all" ? undefined : statusFilterControls.selected,
    disciplineId: disciplineFilterControls.selected,
    sessionIds,
    projectIds,
    evaluationId,
  };

  return {
    statusFilterControls,
    disciplineFilterControls,
    sessionSheetControls,
    searchControls,
    sessionIds,
    projectIds,
    evaluationId,
    removeTarget,
    clearEvaluationId,
    hasOtherFilters,
    isFilterActive,
    resetFilters,
    queryParams,
  };
}
