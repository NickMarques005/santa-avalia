import type { EventViewData } from "@/features/events/types/event.view.types";
import type {
  CurrentEventPrimaryAction,
  CurrentEventSecondaryAction,
} from "../../hooks/useCurrentEventViewActions";

export type CurrentEventViewHeaderProps = {
  eventView: EventViewData | null;
  isLoading: boolean;
  primaryAction: CurrentEventPrimaryAction;
  onSecondaryAction: (action: CurrentEventSecondaryAction) => void;
  isSaved: boolean;
};
