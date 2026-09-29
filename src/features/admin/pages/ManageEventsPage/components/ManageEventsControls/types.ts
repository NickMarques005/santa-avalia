import type { RenderViewType } from "@/shared/types/controls/view.types";
import type { ToggleOption } from "@/shared/types/components/toggle.types";
import type { CategoryItem } from "@/shared/types/controls/category.types";
import type { AdminEventLifecycleFilter } from "@/features/admin/types/adminEvent.types";
import type { AdminEventStatusFilterValue } from "../../hooks/useAdminEventFilters";

export interface ManageEventsControlsProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  className?: string;

  lifecycleFilter: AdminEventLifecycleFilter;
  onLifecycleChange: (value: AdminEventLifecycleFilter) => void;
  lifecycleCategories: CategoryItem<AdminEventLifecycleFilter>[];

  statusFilter: AdminEventStatusFilterValue;
  onStatusChange: (value: AdminEventStatusFilterValue) => void;
  statusCategories: CategoryItem<AdminEventStatusFilterValue>[];

  viewMode: RenderViewType;
  onViewModeChange: (value: RenderViewType) => void;
  viewToggleOptions: ToggleOption<RenderViewType>[];

  // Seleção
  selectionMode?: boolean;
  selectionCount?: number;
  onEnterSelectionMode?: () => void;
  onExitSelectionMode?: () => void;
  onBulkArchive?: () => void;
  onBulkUnarchive?: () => void;
  onBulkTrash?: () => void;
}
