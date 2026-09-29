import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useSorter } from "@/shared/hooks/controls/useSorter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import { ResourceTypeFilterValue } from "../constants/resourceTypeFilter.options";

// Canônico igual ao aceito por GET events/:eventId/resources (?sort=) — ver
// RESOURCE_OVERVIEW_ENDPOINTS.LIST. "type" (agrupar por tipo) saiu daqui:
// não existe como conceito server-side, e a busca agora é paginada de
// verdade (não dá mais pra reordenar em memória sobre o array inteiro).
export type ResourcesTableSortValue = "recent" | "nameAsc" | "nameDesc";
export type ResourcesTableViewType = "list" | "grid";
// Não é um filtro real no backend (ver attentionItems em
// useGetResourceOverviewSummary) — mesmo padrão de EventFormAttentionFilterValue
// (useEventFormControls) / EventProjectAttentionFilterValue.
export type ResourcesAttentionFilterValue = "all" | "attention";

// Só o ESTADO dos controles da toolbar (busca/tipo/ordenação/visualização) —
// busca/filtro/ordenação de fato acontecem via useListEventResources (query
// params), mesmo padrão de useEventProjectControls (Fase C de Projetos).
export function useResourcesTableControls() {
  const searchControls = useSearchInput({ debounceMs: 300 });

  const typeFilterControls = useFilter<ResourceTypeFilterValue>({
    allowUndefined: false,
    initialValue: "all",
  });

  const sorterControls = useSorter<ResourcesTableSortValue>({
    allowUndefined: false,
    initialValue: "recent",
    // "recent" não está no GLOBAL_SORTER_MAP (só "dateDesc") — sem
    // allowedValues explícito, useSorter valida contra o mapa global e
    // rejeita a seleção, travando sempre em "recent" (mesmo problema já
    // documentado em useEventProjectControls.ts).
    allowedValues: ["recent", "nameAsc", "nameDesc"],
  });

  const viewToggleControls = useViewToggle<ResourcesTableViewType>({
    initialValue: "list",
  });

  // Não aparece no toolbar (sem dropdown próprio) — ativado só pelo botão
  // "Ver todos" de ResourceAttentionSectionCard, mostrado como BasePillCard
  // removível em EventResourceControls (mesmo padrão de
  // attentionFilterControls em useEventFormControls/useEventProjectControls).
  const attentionFilterControls = useFilter<ResourcesAttentionFilterValue>({
    allowUndefined: false,
    initialValue: "all",
  });

  const isFilterActive =
    !!searchControls.debouncedSearch ||
    typeFilterControls.selected !== "all" ||
    attentionFilterControls.selected !== "all";

  return {
    searchControls,
    typeFilterControls,
    sorterControls,
    viewToggleControls,
    attentionFilterControls,
    isFilterActive,
  };
}

export default useResourcesTableControls;
