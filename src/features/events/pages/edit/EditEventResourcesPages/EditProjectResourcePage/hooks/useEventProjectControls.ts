import { useMemo } from "react";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useSorter } from "@/shared/hooks/controls/useSorter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import { useListEventDisciplines } from "@/features/disciplines/services/useListEventDisciplines.api";
import { ProjectPublishFilterValue } from "../constants/projectPublishFilter.options";
import { ProjectScheduleFilterValue } from "../constants/projectScheduleFilter.options";

export type ProjectSortValue = "recent" | "nameAsc" | "grade";
export type ProjectViewType = "grid" | "list";
export type ProjectAttentionFilterValue = "all" | "attention";

// Diferente da Fase A (Disciplinas, client-side por decisão de escopo), a
// listagem de Projetos é server-side de verdade (Fase C) — este hook só
// gerencia o ESTADO dos controles de UI; busca/filtro/ordenação de fato
// acontecem via useListEventProjects (query params), não aqui.
// disciplineOptions, diferente de projectOptions em Forms (Fase B, sem
// fonte real ainda), já tem fonte real desde a Fase A — busca a lista
// completa de disciplinas do evento pra popular o dropdown.
export function useEventProjectControls(eventId: string | null) {
  const searchControls = useSearchInput({ debounceMs: 300 });

  const publishFilterControls = useFilter<ProjectPublishFilterValue>({
    allowUndefined: false,
    initialValue: "all",
  });

  const scheduleFilterControls = useFilter<ProjectScheduleFilterValue>({
    allowUndefined: false,
    initialValue: "all",
  });

  const disciplineFilterControls = useFilter<string>({
    allowUndefined: false,
    initialValue: "all",
  });

  const sorterControls = useSorter<ProjectSortValue>({
    allowUndefined: false,
    initialValue: "recent",
    // "recent"/"nameAsc"/"grade" não existem em GLOBAL_SORTER_MAP — sem
    // allowedValues, useSorter valida contra o mapa global e rejeita todo
    // valor selecionado no dropdown (ficava travado em "recent"). "nameAsc"
    // (não "name_asc") pra bater com mapProjectSortToDatabase no backend
    // (ver src/domains/projects/repositories/project.repository.ts) — "grade"
    // ainda não tem case lá (cai no sort default), depende da Tarefa 4
    // (Avaliações/avgGrade), ver progress/RDN-3C.
    allowedValues: ["recent", "nameAsc", "grade"],
  });

  const viewToggleControls = useViewToggle<ProjectViewType>({
    initialValue: "grid",
  });

  // Não aparece no toolbar (sem dropdown próprio) — ativado só pelo botão
  // "Ver todos"/"Ver mais N" de ResourceAttentionSectionCard, mostrado como
  // BasePillCard removível em EventProjectControls (mesmo padrão de
  // academicResponsibleFilterControls em Disciplinas).
  const attentionFilterControls = useFilter<ProjectAttentionFilterValue>({
    allowUndefined: false,
    initialValue: "all",
  });

  const disciplinesQuery = useListEventDisciplines({ eventId, limit: 200 });

  const disciplineOptions = useMemo(() => {
    const items = disciplinesQuery.data?.data ?? [];
    return [
      { label: "Todas as disciplinas", value: "all" },
      ...items.map((d) => ({ label: d.name, value: d.id })),
    ];
  }, [disciplinesQuery.data]);

  const isFilterActive =
    !!searchControls.debouncedSearch ||
    publishFilterControls.selected !== "all" ||
    scheduleFilterControls.selected !== "all" ||
    disciplineFilterControls.selected !== "all" ||
    attentionFilterControls.selected !== "all";

  return {
    searchControls,
    publishFilterControls,
    scheduleFilterControls,
    disciplineFilterControls,
    disciplineOptions,
    sorterControls,
    viewToggleControls,
    attentionFilterControls,
    isFilterActive,
  };
}
