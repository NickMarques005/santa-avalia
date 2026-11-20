import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useSorter } from "@/shared/hooks/controls/useSorter";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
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

export function useLiveEventProjectControls() {
  // `?sessionId=` (vindo do "Ver projetos" do calendário): abre em "Todos" já filtrado pela sessão — os projetos
  // da sessão nem sempre são do usuário. Só vale na entrada; depois o filtro é estado local como os demais.
  const [searchParams] = useSearchParams();
  const initialSessionId = searchParams.get("sessionId");

  const scopeControls = useFilter<LiveProjectScope>({
    allowUndefined: false,
    initialValue: initialSessionId ? "all" : "mine",
    allowedValues: LIVE_PROJECT_SCOPE_VALUES,
  });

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
  const sessionFilterControls = useFilter<string>({ allowUndefined: true, initialValue: initialSessionId });

  const searchControls = useSearchInput({ debounceMs: 400 });

  const isFilterActive =
    stateFilterControls.selected !== "all" ||
    !!disciplineFilterControls.selected ||
    !!sessionFilterControls.selected ||
    !!searchControls.debouncedSearch.trim();

  // reset/onChange/clearSearch são estáveis (useCallback nos hooks-base)
  const { reset: resetState } = stateFilterControls;
  const { reset: resetDiscipline } = disciplineFilterControls;
  const { reset: resetSession } = sessionFilterControls;
  const { clearSearch } = searchControls;
  const { onChange: changeScope } = scopeControls;

  const resetFilters = useCallback(() => {
    resetState();
    resetDiscipline();
    resetSession();
    clearSearch();
  }, [resetState, resetDiscipline, resetSession, clearSearch]);

  // As opções de disciplina/sessão saem do escopo (Meus/Todos): ao trocar de
  // escopo, um filtro selecionado pode nem existir mais na lista — descarta
  // pra não deixar o usuário preso numa listagem vazia sem entender o motivo.
  const onScopeChange = useCallback(
    (scope: LiveProjectScope | undefined) => {
      changeScope(scope);
      resetDiscipline();
      resetSession();
    },
    [changeScope, resetDiscipline, resetSession]
  );

  // params prontos pra passar ao service de listagem paginada
  const queryParams: LiveEventProjectsQuery = {
    scope: scopeControls.selected,
    sort: sorterControls.selected,
    search: searchControls.debouncedSearch.trim() || undefined,
    disciplineId: disciplineFilterControls.selected,
    sessionId: sessionFilterControls.selected,
    state: stateFilterControls.selected === "all" ? undefined : stateFilterControls.selected,
  };

  return {
    scopeControls: { ...scopeControls, onChange: onScopeChange },
    sorterControls,
    stateFilterControls,
    disciplineFilterControls,
    sessionFilterControls,
    searchControls,
    isFilterActive,
    resetFilters,
    queryParams,
  };
}
