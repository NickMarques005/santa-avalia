import { Discipline } from "@/shared/types/features/discipline/discipline.types";

export interface TemplateSectionProps {
  templates: Discipline[];
  existingNames?: string[];
  onAddTemplates: (templates: Discipline[]) => void;
  initialLoading?: boolean;
  reloadLoading?: boolean;
  paginatedLoading?: boolean;
  loadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
}