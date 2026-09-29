import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";

export type FormLinksViewType = "grid" | "list";
export type FormLinksMissingEvaluatorsFilterValue = "all" | "missing-evaluators";
export type FormLinksAccessModeFilterValue = "restricted" | "open";

// Mesmo espírito de useEventProjectControls: só o ESTADO dos controles de
// UI — busca/filtro de fato acontece via useListEventFormAssignments (query
// params), a listagem é server-side de verdade. Filtro de projeto é
// single-select (ComboBox com allowMultiple={false}) porque o backend só
// aceita 1 projectId por vez (GET .../form-assignments?projectId=).
export function useFormLinksControls() {
  const searchControls = useSearchInput({ debounceMs: 300 });

  const projectFilterControls = useFilter<string>({
    allowUndefined: true,
  });

  // Sem endpoint dedicado (mesmo caso de missingEvaluatorsFilterControls) —
  // filtro client-side sobre o recorte largo quando ativo, ver
  // EditProjectFormLinksPage.
  const accessModeFilterControls = useFilter<FormLinksAccessModeFilterValue>({
    allowUndefined: true,
  });

  const viewToggleControls = useViewToggle<FormLinksViewType>({
    initialValue: "grid",
  });

  // Não aparece num dropdown próprio — ativado só pelo "Ver mais N" de
  // MissingEvaluatorsSectionCard, mostrado como BasePillCard removível em
  // FormLinksControls (mesmo padrão de attentionFilterControls em
  // useEventProjectControls). Filtro client-side sobre um recorte mais
  // largo (sem endpoint dedicado), não um filtro real de backend.
  const missingEvaluatorsFilterControls =
    useFilter<FormLinksMissingEvaluatorsFilterValue>({
      allowUndefined: false,
      initialValue: "all",
    });

  const isFilterActive =
    !!searchControls.debouncedSearch ||
    !!projectFilterControls.selected ||
    !!accessModeFilterControls.selected ||
    missingEvaluatorsFilterControls.selected !== "all";

  return {
    searchControls,
    projectFilterControls,
    accessModeFilterControls,
    viewToggleControls,
    missingEvaluatorsFilterControls,
    isFilterActive,
  };
}

export default useFormLinksControls;
