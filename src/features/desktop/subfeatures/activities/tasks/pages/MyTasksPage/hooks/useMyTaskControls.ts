import useFilter from "@/shared/hooks/controls/useFilter";
import useSorter from "@/shared/hooks/controls/useSorter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import type { ManualTaskStatus } from "@/features/tasks/types/task.types";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import { MyTaskSortOrder } from "@/features/tasks/types/task-controls.types";

const STATUS_VALUES: ManualTaskStatus[] = ["todo", "in_progress", "blocked", "done", "cancelled"];
const SORT_VALUES: MyTaskSortOrder[] = ["urgent", "dueSoon", "recent", "oldest"];

interface UseMyTaskControlsOptions {
  initialStatus?: ManualTaskStatus | "all";
  initialSort?: MyTaskSortOrder;
  initialView?: RenderViewType;
  storageKeyPrefix?: string | null;
}

// Só o estado de filtro/ordenação/view — a busca em si (GET /tasks/mine)
// já filtra/ordena no backend (ver useMyTaskBehavior), então não há mais
// nenhuma filtragem client-side aqui.
export function useMyTaskControls({
  initialStatus = "all",
  initialSort = "urgent",
  initialView = "list",
  storageKeyPrefix = "my-tasks",
}: UseMyTaskControlsOptions = {}) {
  const statusFilterHook = useFilter<ManualTaskStatus | "all">({
    initialValue: initialStatus,
    allowedValues: [...STATUS_VALUES, "all"],
    storageKey: storageKeyPrefix ? `${storageKeyPrefix}:status` : null,
    allowUndefined: false,
  });

  const sorterHook = useSorter<MyTaskSortOrder>({
    initialValue: initialSort,
    allowedValues: SORT_VALUES,
    storageKey: storageKeyPrefix ? `${storageKeyPrefix}:sort` : null,
    allowUndefined: false,
  });

  const viewToggle = useViewToggle<RenderViewType>({ initialValue: initialView });

  return {
    statusFilter: statusFilterHook.selected,
    setStatusFilter: statusFilterHook.onChange,
    sortOrder: sorterHook.selected,
    setSortOrder: sorterHook.onChange,
    view: viewToggle.selected ?? "list",
    setView: viewToggle.onChange,
  };
}
