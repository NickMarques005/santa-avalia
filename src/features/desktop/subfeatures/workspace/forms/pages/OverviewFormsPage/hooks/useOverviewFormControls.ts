// useOverviewFormControls.ts
import useFilter from "@/shared/hooks/controls/useFilter";
import useSorter from "@/shared/hooks/controls/useSorter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import {
  FORM_SORT_VALUES,
  FORM_TYPE_FILTER_VALUES,
  FormOverviewSortValue,
  FormTypeFilterValue,
} from "@/features/form/constants/formOverview.constants";
import type { MyFormScope } from "@/features/form/types/form.item.types";

interface UseOverviewFormControlsOptions {
  initialTypeFilter?: FormTypeFilterValue;
  initialSort?: FormOverviewSortValue;
  initialView?: RenderViewType;
  storageKeyPrefix?: string | null;
}

// Toggle de tipo na UI usa o vocabulário de FormType (single/event, já
// existente em OverviewFormTypeToggle/formTypeFilterOptions) — o serviço usa
// "individual"/"project" (MyFormScope, RDN-3G). Mapeado aqui, não espalhado.
function mapTypeFilterToScope(typeFilter: FormTypeFilterValue): MyFormScope {
  if (typeFilter === "single") return "individual";
  if (typeFilter === "event") return "project";
  return "all";
}

// Não filtra/ordena mais client-side — só compõe o estado de UI dos
// controles e devolve os query params que useMyFormsService precisa (busca/
// filtro/ordenação viram parâmetros de servidor, RDN-3G)
export function useOverviewFormControls(options: UseOverviewFormControlsOptions = {}) {
  const {
    initialTypeFilter = "all",
    initialSort = "recent",
    initialView = "grid",
    storageKeyPrefix = "forms-overview",
  } = options;

  const typeFilterHook = useFilter<FormTypeFilterValue>({
    initialValue: initialTypeFilter,
    allowedValues: FORM_TYPE_FILTER_VALUES,
    storageKey: storageKeyPrefix ? `${storageKeyPrefix}:type` : null,
    allowUndefined: false,
  });

  const sorterHook = useSorter<FormOverviewSortValue>({
    initialValue: initialSort,
    allowedValues: FORM_SORT_VALUES,
    storageKey: storageKeyPrefix ? `${storageKeyPrefix}:sort` : null,
    allowUndefined: false,
  });

  const viewToggle = useViewToggle<RenderViewType>({
    initialValue: initialView,
  });

  const typeFilter = typeFilterHook.selected ?? "all";
  const sortOrder = sorterHook.selected ?? "recent";

  return {
    typeFilterControls: typeFilterHook,
    sorterControls: sorterHook,
    viewToggleControls: viewToggle,
    typeFilter,
    sortOrder,
    scope: mapTypeFilterToScope(typeFilter),
  };
}
