import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import type {
  CurrentEventPrimaryAction,
  CurrentEventSecondaryAction,
} from "../../hooks/useCurrentEventViewActions";

export type CurrentEventActionSectionProps = {
  isLoading: boolean;
  primaryAction: CurrentEventPrimaryAction;
  secondaryActions: ActionDropdownOption<CurrentEventSecondaryAction>[];
  onSecondaryAction: (action: CurrentEventSecondaryAction) => void;
};
