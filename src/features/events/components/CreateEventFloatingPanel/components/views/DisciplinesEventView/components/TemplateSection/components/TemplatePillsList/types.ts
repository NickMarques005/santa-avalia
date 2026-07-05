import { TemplateDiscipline } from "@/shared/types/features/template/template-discipline.types";

export interface TemplatePillsListProps {
  templates: TemplateDiscipline[];
  selectionMode?: boolean;
  selectedMap?: Record<string, boolean>;
  disabledMap?: Record<string, boolean>;
  onToggleSelect?: (id: string) => void;
  className?: string;
  initialLoading?: boolean;
  reloadLoading?: boolean;
  paginatedLoading?: boolean;
  loadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
}