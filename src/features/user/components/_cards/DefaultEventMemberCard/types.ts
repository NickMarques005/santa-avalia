import { AppUser } from "@/features/user/types/user.types";

export interface DefaultEventMemberCardProps {
  user: AppUser;
  isOrganizer?: boolean;
  onViewProfile?: (userId: string) => void;
  showRole?: boolean;
  className?: string;
}