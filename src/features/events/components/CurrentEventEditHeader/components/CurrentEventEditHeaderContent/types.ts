import { CurrentEventEditData } from "@/features/events/types/event.edit.types";

export interface CurrentEventEditHeaderContentProps {
  isLoading?: boolean;
  notFound?: boolean;
  currentEvent?: CurrentEventEditData | null;
  backTo?: string;
  onVisualize?: () => void;
  onEdit?: () => void;
  onShare?: () => void;
  onMoreAction?: (value: string) => void;
}