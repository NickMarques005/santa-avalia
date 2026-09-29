import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useSorter } from "@/shared/hooks/controls/useSorter";
import { DisciplineTypeFilterValue } from "../constants/disciplineTypeFilter.options";
import { DisciplineLinkageFilterValue } from "../constants/disciplineLinkageFilter.options";
import { DisciplineSortValue } from "../constants/disciplineSorter.options";
import { DisciplineAcademicResponsibleFilterValue } from "../constants/disciplineAcademicResponsibleFilter.options";

// Filtro/sort de verdade acontece no backend (useListEventDisciplines) — este
// hook só possui o estado dos controles do EventDisciplineControls.
export function useEventDisciplineControls() {
  const searchControls = useSearchInput({ debounceMs: 300 });

  const typeFilterControls = useFilter<DisciplineTypeFilterValue>({
    allowUndefined: false,
    initialValue: "all",
  });

  const linkageFilterControls = useFilter<DisciplineLinkageFilterValue>({
    allowUndefined: false,
    initialValue: "all",
  });

  // Não aparece no toolbar (sem dropdown próprio) — ativado só pelo botão
  // "Ver todos" de DisciplineWithoutResponsibleSectionCard, mostrado como
  // BasePillCard removível em EventDisciplineControls.
  const academicResponsibleFilterControls =
    useFilter<DisciplineAcademicResponsibleFilterValue>({
      allowUndefined: false,
      initialValue: "all",
    });

  const sorterControls = useSorter<DisciplineSortValue>({
    allowUndefined: false,
    initialValue: "nameAsc",
  });

  const isFilterActive =
    !!searchControls.debouncedSearch ||
    typeFilterControls.selected !== "all" ||
    linkageFilterControls.selected !== "all" ||
    academicResponsibleFilterControls.selected !== "all";

  return {
    searchControls,
    typeFilterControls,
    linkageFilterControls,
    academicResponsibleFilterControls,
    sorterControls,
    isFilterActive,
  };
}
