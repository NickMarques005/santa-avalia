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

// Diferente da Fase A (Disciplinas, client-side por decisão de escopo), a
// listagem de Forms é server-side de verdade — este hook só gerencia o
// ESTADO dos controles de UI; busca/filtro/ordenação de fato acontecem via
// useListEventForms (query params), não aqui. `projectOptions` fica vazio
// até Projetos/FormAssignment (Fase C) popularem projectId/projectName nos
// itens reais — o filtro de projeto continua existente na UI, mas sem
// opções úteis por enquanto.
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
