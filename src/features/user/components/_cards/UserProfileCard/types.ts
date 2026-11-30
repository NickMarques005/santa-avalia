import { AppUser } from "@/shared/types/user/user.types";

export type UserProfileCardProps = {
  user: AppUser;
  variant?: "list" | "grid";
  isEventOrganizer?: boolean;
  to?: string;
  onView?: (id: string, username: string) => void;
  onAddToEvent?: (user: AppUser) => void;
};
