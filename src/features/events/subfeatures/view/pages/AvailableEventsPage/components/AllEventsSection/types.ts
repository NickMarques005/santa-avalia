import type { GlobalPeriodFilterValue } from "@/shared/constants/controls/filter/filterMap";
import type { ToggleOption } from "@/shared/types/components/toggle.types";
import type { EventLifecycleFilterValue } from "@/shared/types/controls/filter.types";
import type { RenderViewType } from "@/shared/types/controls/view.types";

export interface AllEventsSectionProps {
  resultCount: number;
  searchQuery: string;
  isLoading?: boolean;
  viewMode: RenderViewType;
  onViewModeChange: (value: RenderViewType) => void;
  viewToggleOptions: ToggleOption<RenderViewType>[];
  statusFilter: EventLifecycleFilterValue | undefined;
  onClearStatusFilter: () => void;
  periodFilter: GlobalPeriodFilterValue | undefined;
  onClearPeriodFilter: () => void;
  updatedFilter: GlobalPeriodFilterValue | undefined;
  onClearUpdatedFilter: () => void;
  children: React.ReactNode;
}
