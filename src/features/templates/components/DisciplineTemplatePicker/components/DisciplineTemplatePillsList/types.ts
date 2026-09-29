import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";

export interface DisciplineTemplatePillsListProps {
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
  emptyComponent?: React.ReactNode;
}
