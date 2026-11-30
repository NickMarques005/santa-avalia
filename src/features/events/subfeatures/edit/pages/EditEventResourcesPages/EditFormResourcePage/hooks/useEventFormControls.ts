import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useSorter } from "@/shared/hooks/controls/useSorter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import {
  EventFormAttentionFilterValue,
  EventFormSortValue,
  EventFormStatusFilterValue,
  EventFormViewType,
} from "../types.ts/event-form.types";

// Só o estado dos controles de UI; busca, filtro e ordenação acontecem no backend via useListEventForms
// (query params). `projectOptions` só tem "Todos os projetos": o filtro de projeto ainda não tem fonte de opções.
export function useEventFormControls() {
  const searchControls = useSearchInput({ debounceMs: 300 });

  const statusFilterControls = useFilter<EventFormStatusFilterValue>({
    allowUndefined: false,
    initialValue: "all",
  });

  const projectFilterControls = useFilter<string>({
    allowUndefined: false,
    initialValue: "all",
  });

  const sorterControls = useSorter<EventFormSortValue>({
    allowUndefined: false,
    initialValue: "recent",
    // "recent"/"mostFields" não existem em GLOBAL_SORTER_MAP — sem
    // allowedValues, useSorter valida contra o mapa global e rejeita esses
    // valores no dropdown (mesmo bug documentado em useEventProjectControls).
    allowedValues: ["recent", "nameAsc", "nameDesc", "mostFields"],
  });

  const viewToggleControls = useViewToggle<EventFormViewType>({
    initialValue: "grid",
  });

  // Não aparece no toolbar (sem dropdown próprio) — ativado só pelo botão
  // "Ver todos"/"Ver mais N" de ResourceAttentionSectionCard, mostrado como
  // BasePillCard removível em EventFormControls (mesmo padrão de
  // academicResponsibleFilterControls em Disciplinas).
  const attentionFilterControls = useFilter<EventFormAttentionFilterValue>({
    allowUndefined: false,
    initialValue: "all",
  });

  const projectOptions = [{ label: "Todos os projetos", value: "all" }];

  const isFilterActive =
    !!searchControls.debouncedSearch ||
    statusFilterControls.selected !== "all" ||
    projectFilterControls.selected !== "all" ||
    attentionFilterControls.selected !== "all";

  return {
    searchControls,
    statusFilterControls,
    projectFilterControls,
    projectOptions,
    sorterControls,
    viewToggleControls,
    attentionFilterControls,
    isFilterActive,
  };
}
