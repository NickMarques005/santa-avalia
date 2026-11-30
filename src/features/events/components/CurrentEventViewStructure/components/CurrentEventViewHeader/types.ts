import type { EventViewData } from "@/features/events/types/event.view.types";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import type {
  CurrentEventPrimaryAction,
  CurrentEventSecondaryAction,
} from "../../hooks/useCurrentEventViewActions";

export type CurrentEventViewHeaderProps = {
  eventView: EventViewData | null;
  isLoading: boolean;
  primaryAction: CurrentEventPrimaryAction;
  secondaryActions: ActionDropdownOption<CurrentEventSecondaryAction>[];
  onSecondaryAction: (action: CurrentEventSecondaryAction) => void;
  isSaved: boolean;
};
