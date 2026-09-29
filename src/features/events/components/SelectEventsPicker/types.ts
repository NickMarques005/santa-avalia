import { EventCompactItem } from "@/features/events/types/event-compact-item.types";

export interface SelectEventsPickerProps {
  events: EventCompactItem[];
  search: string;
  onSearchChange: (value: string) => void;
  selectedIds: Record<string, boolean>;
  onToggleSelect: (id: string) => void;
  isLoading?: boolean;
  isFetchingNextPage?: boolean;
  fetchNextPage?: () => void;
  hasNextPage?: boolean;
  title?: string;
  description?: string;
  className?: string;
}
