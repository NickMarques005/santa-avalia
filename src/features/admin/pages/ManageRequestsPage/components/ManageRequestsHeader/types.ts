import { IconType } from "react-icons";

export interface ManageRequestsHeaderProps {
  title?: string;
  subtitle?: string;
  icon?: IconType;
  totalInvitations?: number;
  pendingInvitations?: number;
  urgentInvitations?: number;
}