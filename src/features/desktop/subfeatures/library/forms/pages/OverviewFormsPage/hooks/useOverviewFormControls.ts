// useOverviewFormControls.ts
import { useParams, useSearchParams } from "react-router-dom";
import useSorter from "@/shared/hooks/controls/useSorter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import { useTabRouteNavigation } from "@/shared/hooks/navigation/tabs/useTabRouteNavigation";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import {
  FORM_SORT_VALUES,
  FORM_STATUS_FILTER_VALUES,
  FORMS_TAB_SCOPE,
  FORMS_TAB_SLUG,
  FORMS_TAB_TYPES,
  FormOverviewSortValue,
  FormStatusFilterValue,
  FormsTabType,
} from "@/features/form/constants/formOverview.constants";

const formsTabMapping = Object.fromEntries(
  FORMS_TAB_TYPES.map((tab) => [tab, `${CompleteDesktopPaths.LIBRARY_FORMS}/${FORMS_TAB_SLUG[tab]}`]),
) as Record<FormsTabType, string>;

interface UseOverviewFormControlsOptions {
  initialSort?: FormOverviewSortValue;
  initialView?: RenderViewType;
  storageKeyPrefix?: string | null;
}

// Não filtra/ordena mais client-side — só compõe o estado de UI dos
// controles e devolve os query params que useMyFormsService precisa (busca/
// ordenação viram parâmetros de servidor, RDN-3G). A aba (público/meus/
// projetos) vem da rota, não de um filtro — `tab` é undefined em URL inválida.
export function useOverviewFormControls(options: UseOverviewFormControlsOptions = {}) {
  const {
    initialSort = "recent",
    initialView = "grid",
    storageKeyPrefix = "forms-overview",
  } = options;

  const { tab: tabParam } = useParams<{ tab: string }>();
  const { navigateTo } = useTabRouteNavigation<FormsTabType>(formsTabMapping);
  const tab = FORMS_TAB_TYPES.find((t) => FORMS_TAB_SLUG[t] === tabParam);

  const [searchParams, setSearchParams] = useSearchParams();
  const statusParam = searchParams.get("status");
  // Público só tem publicados — o filtro de status não existe lá, mesmo que venha na URL.
  const status: FormStatusFilterValue =
    tab === "public" ? "all" : (FORM_STATUS_FILTER_VALUES.find((v) => v === statusParam) ?? "all");
  const setStatus = (value: FormStatusFilterValue) =>
    setSearchParams(value === "all" ? {} : { status: value }, { replace: true });

  const sorterHook = useSorter<FormOverviewSortValue>({
    initialValue: initialSort,
    allowedValues: FORM_SORT_VALUES,
    storageKey: storageKeyPrefix ? `${storageKeyPrefix}:sort` : null,
    allowUndefined: false,
  });

  const viewToggle = useViewToggle<RenderViewType>({
    initialValue: initialView,
  });

  const sortOrder = sorterHook.selected ?? "recent";

  return {
    sorterControls: sorterHook,
    viewToggleControls: viewToggle,
    tab,
    navigateToTab: navigateTo,
    status,
    setStatus,
    sortOrder,
    scope: FORMS_TAB_SCOPE[tab ?? "mine"],
  };
}
