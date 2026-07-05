import { RenderViewType } from "@/shared/types/controls/view.types";
import type { AppEventItem } from "@/shared/types/features/event/event.item.types";

export interface AvailableEventsViewRendererProps {
  viewMode: RenderViewType;
  pageEvents: AppEventItem[];
  isLoading?: boolean;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}
