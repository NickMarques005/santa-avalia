import { useCallback, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import {
  LIVE_EVALUATION_SCOPE_VALUES,
  LIVE_EVALUATION_STATUS_FILTER_VALUES,
} from "@/features/events/constants/liveEvaluationControls.options";
import type {
  LiveEvaluationStatusFilter,
  LiveEvaluationsQuery,
  LiveEvaluationsScope,
} from "@/features/events/types/event.live.evaluation.types";

// Atalhos vindos de outras telas: ?sessionId= pré-seleciona o filtro de sessão; ?projectId= e ?evaluationId= filtram a
// lista a um projeto/uma avaliação (a URL é a fonte de verdade — não há dropdown pra eles, só o chip com "x" na barra).
export function useLiveEvaluationControls() {
  const [searchParams, setSearchParams] = useSearchParams();
  const sessionParam = searchParams.get("sessionId");
  const projectId = searchParams.get("projectId") || undefined;
  const evaluationId = searchParams.get("evaluationId") || undefined;

  const scopeControls = useFilter<LiveEvaluationsScope>({
    allowUndefined: false,
    initialValue: "all",
    allowedValues: LIVE_EVALUATION_SCOPE_VALUES,
  });

  const statusFilterControls = useFilter<LiveEvaluationStatusFilter>({
    allowUndefined: false,
    initialValue: "all",
    allowedValues: LIVE_EVALUATION_STATUS_FILTER_VALUES,
  });

  const disciplineFilterControls = useFilter<string>({ allowUndefined: true });
  const sessionFilterControls = useFilter<string>({ allowUndefined: true, initialValue: sessionParam });
  // A página já montada pode receber outro ?sessionId= (o initialValue só vale no 1º render).
  const { setSelected: selectSession } = sessionFilterControls;
  useEffect(() => {
    if (sessionParam) selectSession(sessionParam);
  }, [sessionParam, selectSession]);

  const searchControls = useSearchInput({ debounceMs: 400 });

  const isFilterActive =
    statusFilterControls.selected !== "all" ||
    !!disciplineFilterControls.selected ||
    !!sessionFilterControls.selected ||
    !!projectId ||
    !!evaluationId ||
    !!searchControls.debouncedSearch.trim();

  // reset/onChange/clearSearch são estáveis (useCallback nos hooks-base)
  const { reset: resetStatus } = statusFilterControls;
  const { reset: resetDiscipline } = disciplineFilterControls;
  const { reset: resetSession } = sessionFilterControls;
  const { clearSearch } = searchControls;
  const { onChange: changeScope } = scopeControls;

  const clearUrlFilter = useCallback(
    (name: "projectId" | "evaluationId") => {
    setSearchParams(
      (prev) => {
        prev.delete(name);
        return prev;
      },
      { replace: true },
    );
    },
    [setSearchParams],
  );

  const resetFilters = useCallback(() => {
    resetStatus();
    resetDiscipline();
    resetSession();
    clearSearch();
    // sessionId também sai da URL: senão um reload reaplicaria o filtro que o usuário acabou de limpar
    setSearchParams(
      (prev) => {
        prev.delete("sessionId");
        prev.delete("projectId");
        prev.delete("evaluationId");
        return prev;
      },
      { replace: true },
    );
  }, [resetStatus, resetDiscipline, resetSession, clearSearch, setSearchParams]);

  // As opções de disciplina/sessão saem do escopo (Minhas/Todas): ao trocar de escopo, um filtro selecionado pode
  // nem existir mais na lista — descarta pra não deixar o usuário preso numa listagem vazia sem entender o motivo.
  const onScopeChange = useCallback(
    (scope: LiveEvaluationsScope | undefined) => {
      changeScope(scope);
      resetDiscipline();
      resetSession();
    },
    [changeScope, resetDiscipline, resetSession],
  );

  // params prontos pra passar ao service de listagem paginada
  const queryParams: LiveEvaluationsQuery = {
    scope: scopeControls.selected,
    search: searchControls.debouncedSearch.trim() || undefined,
    status: statusFilterControls.selected === "all" ? undefined : statusFilterControls.selected,
    disciplineId: disciplineFilterControls.selected,
    sessionId: sessionFilterControls.selected,
    projectId,
    evaluationId,
  };

  return {
    scopeControls: { ...scopeControls, onChange: onScopeChange },
    statusFilterControls,
    disciplineFilterControls,
    sessionFilterControls,
    searchControls,
    projectId,
    evaluationId,
    clearUrlFilter,
    isFilterActive,
    resetFilters,
    queryParams,
  };
}
