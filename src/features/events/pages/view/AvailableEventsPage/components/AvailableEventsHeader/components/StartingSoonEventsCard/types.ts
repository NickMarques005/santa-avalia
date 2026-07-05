import type { StartingSoonEventsHighlight } from "../../../../types/availableEventsHighlights.types";

export interface StartingSoonEventsCardProps {
  data: StartingSoonEventsHighlight | null;
  isLoading?: boolean;
  isActive?: boolean;
  onClick?: () => void;
}
