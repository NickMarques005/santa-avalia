import { ButtonScheme, ButtonSize } from "@/shared/types/components/toggle.types";
import type { MyEventItem } from "@/shared/types/features/event/event.item.types";
import type { UserData } from "@/shared/types/user/user.types";

export type MyEventMenuAction =
  | "view"
  | "manage_resources"
  | "manage_members"
  | "conversations"
  | "settings";

export type MyEventCardDropdownProps = {
  event: MyEventItem;
  currentUser?: UserData | null;
  onAction?: (action: MyEventMenuAction, ctx: { event: MyEventItem }) => void;
  buttonScheme?: ButtonScheme;
  buttonSize?: ButtonSize;
  iconSize?: number;
};
