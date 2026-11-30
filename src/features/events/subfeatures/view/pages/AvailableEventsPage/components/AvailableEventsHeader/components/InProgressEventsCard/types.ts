import type { InProgressEventsHighlight } from "../../../../types/availableEventsHighlights.types";

export interface InProgressEventsCardProps {
  data: InProgressEventsHighlight | null;
  isLoading?: boolean;
  isActive?: boolean;
  onClick?: () => void;
}
