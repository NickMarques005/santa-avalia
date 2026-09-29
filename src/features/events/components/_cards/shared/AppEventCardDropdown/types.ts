import { DropdownSize } from "@/shared/types/components/dropdown.types";
import { ButtonScheme, ButtonVariant } from "@/shared/types/components/toggle.types";
import { AppEventItem } from "@/features/events/types/event.item.types";
import { UserData } from "@/features/user/types/user.types";
import { IconType } from "react-icons";
import { ControlSize } from "@/shared/types/ui/control.types";

export type EventMenuAction =
  | "view"
  | "collaborate"
  | "join"
  | "request_participation"
  | "edit"
  | "manage_resources"
  | "manage_members"
  | "settings"
  | "unarchive";

export type AppEventCardDropdownProps = {
  event: AppEventItem;
  currentUser?: UserData | null;
  isGlobalAdmin?: boolean;
  onAction?: (action: EventMenuAction, ctx: { event: AppEventItem }) => void;
  buttonScheme?: ButtonScheme;
  icon?: IconType;
  size?: DropdownSize;
  buttonSize?: ControlSize;
  buttonVariant?: ButtonVariant;
  iconSize?: number;
  buttonClassName?: string;
};

export interface AppEventCardDropdownMenuOption {
  key: EventMenuAction;
  label: string;
  description?: string;
  icon: IconType;
  variant?: "default" | "danger" | "success" | "warning";
  hasBottomDivider?: boolean;
  isVisible: (ctx: EventDropdownPermissionContext) => boolean;
}

export interface EventDropdownPermissionContext {
  isMember: boolean;
  isOrganizer: boolean;
  canEditEvent: boolean;
  canManageMembers: boolean;
  canManageSettings: boolean;
  canAccessAnyManagement: boolean;
  canDirectJoin: boolean;
  canRequestParticipation: boolean;
}