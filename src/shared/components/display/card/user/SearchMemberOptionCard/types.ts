import { AppUser } from "@/shared/types/user/user.types";

export interface SearchMemberOptionCardProps {
  user: AppUser;
  onAdd?: (user: AppUser) => void;
  excluded?: boolean;
}
