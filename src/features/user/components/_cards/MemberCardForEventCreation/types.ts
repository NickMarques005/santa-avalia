import { AppUser } from "@/features/user/types/user.types";

export type MemberCardAction =
  | "assign-organizer"
  | "unassign-organizer"
  | "remove";

export interface MemberCardForEventCreationProps {
  user: AppUser;
  removable?: boolean;
  onRemove?: (id: string) => void;
  onAssignAsOrganizer?: (id: string) => void;
  onUnassignAsOrganizer?: (id: string) => void;
  showRole?: boolean;
  isOrganizer?: boolean;
  className?: string;
  allowAssign?: boolean;
  allowUnassign?: boolean;
  currentUserId?: string;
  organizerCount?: number;
  style?: React.CSSProperties;
}