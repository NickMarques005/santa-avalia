import { AppUser } from "@/features/user/types/user.types";

export interface SearchMemberOptionCardProps {
  user: AppUser;
  onAdd?: (user: AppUser) => void;
  excluded?: boolean;
}
