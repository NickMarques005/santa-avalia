import type {
  CurrentEventPrimaryAction,
  CurrentEventSecondaryAction,
} from "../../hooks/useCurrentEventViewActions";

export type CurrentEventActionSectionProps = {
  isLoading: boolean;
  primaryAction: CurrentEventPrimaryAction;
  onSecondaryAction: (action: CurrentEventSecondaryAction) => void;
  isSaved: boolean;
};
