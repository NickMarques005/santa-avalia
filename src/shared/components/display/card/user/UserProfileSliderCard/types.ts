import { AppUser } from "@/shared/types/user/user.types";

export interface UserProfileSliderCardProps {
  user: AppUser;
  onView?: (id: string, username: string) => void;
  onAddToEvent?: (id: string) => void;
  isEventOrganizer?: boolean;
}