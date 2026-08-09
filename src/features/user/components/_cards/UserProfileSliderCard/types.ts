import { AppUser } from "@/features/user/types/user.types";

export interface UserProfileSliderCardProps {
  user: AppUser;
  onView?: (id: string, username: string) => void;
  onAddToEvent?: (id: string) => void;
  isEventOrganizer?: boolean;
}