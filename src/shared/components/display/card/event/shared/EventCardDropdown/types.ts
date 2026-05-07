import { AcademicEvent } from "@/shared/types/features/event/event.types";
import { UserData } from "@/shared/types/user/user.types";
import { IconType } from "react-icons";

export type EventMenuAction =
  | "view"
  | "manage_resources"
  | "manage_members"
  | "conversations"
  | "settings";

export type EventCardDropdownProps = {
  event: Partial<AcademicEvent> & { organizerIds?: string[] };
  currentUser?: UserData | null;
  onAction?: (
    action: EventMenuAction,
    ctx: { event: Partial<AcademicEvent> },
  ) => void;
};

export interface EventCardDropdownMenuOption {
  key: EventMenuAction;
  label: string;
  icon: IconType;
  requiresOrganizer?: boolean;
  requiresManagementRole?: boolean;
}
