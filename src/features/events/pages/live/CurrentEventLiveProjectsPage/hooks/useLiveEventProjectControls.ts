import { useCallback, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useSorter } from "@/shared/hooks/controls/useSorter";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useSearchParamList } from "@/shared/hooks/params/useSearchParam";
import {
  LIVE_PROJECT_SCOPE_VALUES,
  LIVE_PROJECT_SORT_VALUES,
  LIVE_PROJECT_STATE_FILTER_VALUES,
} from "@/features/events/constants/liveProjectControls.options";
import type {
  LiveEventProjectsQuery,
  LiveProjectScope,
  LiveProjectSortType,
  LiveProjectStateFilter,
} from "@/features/events/types/event.live.project.types";

// Sessão e projeto moram na URL (`?sessionId=`, `?projectId=`, repetíveis): `sessionId` traz os projetos da sessão,
// `projectId` o projeto em si. Chegando por link, a aba abre em "Todos" — o recorte nem sempre é do usuário.
export function useLiveEventProjectControls() {
  const [sessionIds, setSessionIds] = useSearchParamList("sessionId");
  const [projectIds, setProjectIds] = useSearchParamList("projectId");
  const [, setSearchParams] = useSearchParams();
  const hasUrlTargets = sessionIds.length > 0 || projectIds.length > 0;

  const scopeControls = useFilter<LiveProjectScope>({
    allowUndefined: false,
    initialValue: hasUrlTargets ? "all" : "mine",
    allowedValues: LIVE_PROJECT_SCOPE_VALUES,
  });

  // A página já montada pode receber um link novo (o initialValue só vale no 1º render).
  const { onChange: changeScope } = scopeControls;
  useEffect(() => {
    if (hasUrlTargets) changeScope("all");
  }, [hasUrlTargets, changeScope]);

  const sorterControls = useSorter<LiveProjectSortType>({
    allowUndefined: false,
    initialValue: "nameAsc",
    allowedValues: LIVE_PROJECT_SORT_VALUES,
  });

  const stateFilterControls = useFilter<LiveProjectStateFilter>({
    allowUndefined: false,
    initialValue: "all",
    allowedValues: LIVE_PROJECT_STATE_FILTER_VALUES,
  });

  const disciplineFilterControls = useFilter<string>({ allowUndefined: true });
  const searchControls = useSearchInput({ debounceMs: 400 });

  // O que não veio da URL: decide se o fallback fala "…ou aos outros filtros".
  const hasOtherFilters =
    stateFilterControls.selected !== "all" ||
    !!disciplineFilterControls.selected ||
    !!searchControls.debouncedSearch.trim();
  const isFilterActive = hasOtherFilters || hasUrlTargets;

  // reset/clearSearch são estáveis (useCallback nos hooks-base)
  const { reset: resetState } = stateFilterControls;
  const { reset: resetDiscipline } = disciplineFilterControls;
  const { clearSearch } = searchControls;

  const removeTarget = useCallback(
    (kind: "session" | "project", id: string) => {
      if (kind === "session") setSessionIds(sessionIds.filter((value) => value !== id));
      else setProjectIds(projectIds.filter((value) => value !== id));
    },
    [sessionIds, projectIds, setSessionIds, setProjectIds],
  );

  const resetFilters = useCallback(() => {
    resetState();
    resetDiscipline();
    clearSearch();
    setSearchParams(
      (prev) => {
        prev.delete("sessionId");
        prev.delete("projectId");
        return prev;
      },
      { replace: true },
    );
  }, [resetState, resetDiscipline, clearSearch, setSearchParams]);

  // As opções de disciplina saem do escopo (Meus/Todos): ao trocar, a escolhida pode nem existir mais na lista —
  // descarta pra não prender o usuário numa listagem vazia. Sessão/projeto ficam: têm nome próprio no pill.
  const onScopeChange = useCallback(
    (scope: LiveProjectScope | undefined) => {
      changeScope(scope);
      resetDiscipline();
    },
    [changeScope, resetDiscipline],
  );

  // O painel escolhe uma sessão por vez (trocar substitui); várias só chegam por link.
  const sessionSheetControls = {
    selected: sessionIds.length === 1 ? sessionIds[0] : undefined,
    onChange: (value: string | undefined) => setSessionIds(value ? [value] : []),
  };

  // params prontos pra passar ao service de listagem paginada
  const queryParams: LiveEventProjectsQuery = {
    scope: scopeControls.selected,
    sort: sorterControls.selected,
    search: searchControls.debouncedSearch.trim() || undefined,
    disciplineId: disciplineFilterControls.selected,
    sessionIds,
    projectIds,
    state: stateFilterControls.selected === "all" ? undefined : stateFilterControls.selected,
  };

  return {
    scopeControls: { ...scopeControls, onChange: onScopeChange },
    sorterControls,
    stateFilterControls,
    disciplineFilterControls,
    sessionSheetControls,
    searchControls,
    sessionIds,
    projectIds,
    removeTarget,
    hasOtherFilters,
    isFilterActive,
    resetFilters,
    queryParams,
  };
}
