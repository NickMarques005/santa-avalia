import { AppUser } from "@/features/user/types/user.types";

export interface SearchMemberOptionProps {
  user: AppUser;
  onAdd?: (user: AppUser) => void;
  excluded?: boolean;
}