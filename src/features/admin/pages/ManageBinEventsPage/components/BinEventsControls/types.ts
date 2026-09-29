import type { RenderViewType } from "@/shared/types/controls/view.types";
import type { ToggleOption } from "@/shared/types/components/toggle.types";

export interface BinEventsControlsProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  className?: string;

  viewMode: RenderViewType;
  onViewModeChange: (value: RenderViewType) => void;
  viewToggleOptions: ToggleOption<RenderViewType>[];

  onRestoreAll?: () => void;
  onEmptyBin?: () => void;
  isRestoreAllLoading?: boolean;
  isEmptyBinLoading?: boolean;

  selectionMode?: boolean;
  selectionCount?: number;
  onEnterSelectionMode?: () => void;
  onExitSelectionMode?: () => void;
  onBulkRestore?: () => void;
  onBulkDelete?: () => void;
}
