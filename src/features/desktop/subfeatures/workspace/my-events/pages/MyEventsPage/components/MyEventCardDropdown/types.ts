import { AcademicEvent } from "@/shared/types/features/event/event.types";
import { UserData } from "@/shared/types/user/user.types";

export type MyEventMenuAction =
  | "view"
  | "manage_resources"
  | "manage_members"
  | "conversations"
  | "settings";

export type MyEventCardDropdownProps = {
  event: Partial<AcademicEvent> & { organizerIds?: string[] };
  currentUser?: UserData | null;
  onAction?: (
    action: MyEventMenuAction,
    ctx: { event: Partial<AcademicEvent> },
  ) => void;
  theme?: "dark" | "light"
};
