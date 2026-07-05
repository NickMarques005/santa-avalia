import { EventLifecycleFilterValue } from "@/shared/types/controls/filter.types";
import type { AvailableEventsHeaderHighlights } from "../../types/availableEventsHighlights.types";

export interface AvailableEventsHeaderProps {
  title?: string;
  subtitle?: string;
  highlights: AvailableEventsHeaderHighlights | null;
  statusFilter:  EventLifecycleFilterValue | undefined;
  onStatusFilterChange: (value: EventLifecycleFilterValue | undefined) => void;
  isLoading?: boolean;
}
