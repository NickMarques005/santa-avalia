import type { ButtonScheme } from "@/shared/types/components/toggle.types";
import type {
  AdminEventCardActionHandler,
  AdminEventCardEvent,
  AdminEventCardMode,
} from "../../adminEventCard.types";

export interface AdminEventCardDropdownProps {
  event: AdminEventCardEvent;
  mode: AdminEventCardMode;
  onAction?: AdminEventCardActionHandler;
  buttonScheme?: ButtonScheme;
  iconSize?: number;
}
