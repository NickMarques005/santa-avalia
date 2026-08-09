import { AppUser } from "@/features/user/types/user.types";

export interface ViewedProfileHeaderProps {
  user: AppUser;
  evaluationsCount?: number;
  eventsCount?: number;
  reportsCount?: number;
  projectsCount?: number;
  onInvite?: (userId: string) => void;
  onContact?: (email?: string) => void;
  className?: string;
  isAuthenticated?: boolean;
}