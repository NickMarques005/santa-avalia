import { EditFormTemplateItem } from "@/features/templates/types/template-form.types";

export interface BuilderFormTemplateGridProps {
  formTemplates: EditFormTemplateItem[];
  initialLoading: boolean;
  onUseTemplate: (item: EditFormTemplateItem) => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  onLoadMore?: () => void;
  emptyComponent?: React.ReactNode;
}