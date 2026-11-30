import { ButtonScheme } from "@/shared/types/components/toggle.types";
import type { ControlSize } from "@/shared/types/ui/control.types";
import type { MyEventItem } from "@/features/events/types/event.item.types";
import type { UserData } from "@/features/user/types/user.types";

export type MyEventMenuAction =
  | "view"
  | "manage_resources"
  | "manage_members"
  | "settings"
  | "unarchive";

export type MyEventCardDropdownProps = {
  event: MyEventItem;
  currentUser?: UserData | null;
  onAction?: (action: MyEventMenuAction, ctx: { event: MyEventItem }) => void;
  buttonScheme?: ButtonScheme;
  buttonSize?: ControlSize;
  iconSize?: number;
};
